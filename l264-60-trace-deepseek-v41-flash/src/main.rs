//! Урок 60.10. Расписание настоящих слоёв и отдельно численный макет.
//! Источник параметров и границы приближения описаны в README урока.
use l255_60_prefill_and_decode_window::visible_window;
use l256_60_partial_rope_and_shared_kv::rotate_tail;
use l257_60_compress_and_select_memory::{pool_pairs, select_positions};
use l258_60_share_cache_across_layers::sources;
use l259_60_mix_residual_streams::mix_streams;
use l260_60_recall_ngram_memory::recall;
use l261_60_route_token_to_experts::route;
use l262_60_merge_image_patches::merge_patches;
use l263_60_verify_draft_tokens::verify_draft;

#[derive(serde::Deserialize)]
struct Architecture {
    dim: usize,
    vocab_size: usize,
    n_layers: usize,
    n_heads: usize,
    head_dim: usize,
    rope_head_dim: usize,
    n_routed_experts: usize,
    n_shared_experts: usize,
    n_activated_experts: usize,
    window_size: usize,
    kv_source_layers: Vec<usize>,
    index_source_layers: Vec<usize>,
    compress_ratios: Vec<usize>,
    index_topk: usize,
    hc_mult: usize,
    engram_layer_ids: Vec<usize>,
    n_mtp_layers: usize,
    dspark_target_layer_ids: Vec<usize>,
}

fn configuration() -> Architecture {
    serde_json::from_str(include_str!("../architecture.json")).expect("проверь поля architecture.json")
}

fn describe(model: &Architecture) {
    println!(
        "DeepSeek-V4.1-Flash-1214. ID → {} признаков → {} потока → {} слоёв",
        model.dim, model.hc_mult, model.n_layers
    );
    println!(
        "{} запросов по {} координат, из них {} вращаются. Окно {}, глобальный top-k до {}.",
        model.n_heads, model.head_dim, model.rope_head_dim, model.window_size, model.index_topk
    );
    println!(
        "MoE выбирает {} из {} экспертов, общих {}.",
        model.n_activated_experts, model.n_routed_experts, model.n_shared_experts
    );
    for layer in 0..model.n_layers {
        let stack = if layer < 20 { "энкодер" } else { "декодер" };
        let origin = sources(layer, &model.kv_source_layers, &model.index_source_layers);
        let mode = match origin {
            None => "окно",
            Some(source) if source.memory == layer => "Full",
            Some(source) if source.indices == layer => "Reindex",
            Some(_) => "Reuse",
        };
        let memory = if model.engram_layer_ids.contains(&layer) { " + Engram" } else { "" };
        println!(
            "{layer:02} {stack} {mode:7} KV/индексы {:?}, коэффициент сжатия {}{memory}",
            origin.map(|source| (source.memory, source.indices)),
            model.compress_ratios[layer]
        );
    }
    println!(
        "Сведение потоков → RMSNorm → {} логитов. DSpark читает входы слоёв {:?}, дополнительных блоков {}.",
        model.vocab_size, model.dspark_target_layer_ids, model.n_mtp_layers
    );
}

// Учебная замена матриц, нормировок и нескольких голов одним числом на поток.
// Обрабатываем все позиции одного слоя до перехода к следующему.
fn toy_forward(model: &Architecture, tokens: &[usize]) -> Vec<[f64; 3]> {
    let mut states: Vec<_> = tokens.iter().map(|&token| [token as f64 / 10.; 2]).collect();
    let mut global = Vec::new();
    let mut selected = vec![Vec::new(); tokens.len()];
    for layer in 0..model.n_layers {
        let mut inputs = Vec::new();
        for (position, streams) in states.iter_mut().enumerate() {
            if model.engram_layer_ids.contains(&layer) {
                let extra = recall(&tokens[..=position], streams[0], false);
                for value in streams.iter_mut() {
                    *value += extra;
                }
            }
            inputs.push(((streams[0] + streams[1]) * 0.5).tanh());
        }
        // На границе 20 глобальные KV получаются из выхода энкодера.
        // Последующие слои декодера могут менять выбор адресов, сохраняя эту память.
        let ratio = model.compress_ratios[layer];
        if model.kv_source_layers.contains(&layer) {
            global = if ratio == 2 {
                let pairs: Vec<_> = inputs.iter().map(|&value| (value, value)).collect();
                pool_pairs(&pairs)
            } else {
                inputs.clone()
            };
        }
        for (position, streams) in states.iter_mut().enumerate() {
            let query = rotate_tail([0., 0., inputs[position], 0.], position as f64 * 0.1);
            if model.index_source_layers.contains(&layer) {
                // Глобальная память собрана для всего текста. Читаем только законченные группы прошлого и настоящего.
                let visible_count = (position + 1) / ratio;
                let scores: Vec<_> = global[..visible_count].iter().map(|entry| query[2] * entry).collect();
                selected[position] = select_positions(&scores, 1);
            }
            // Вместо обученного sparse attention берём простое среднее окна и одной выбранной записи.
            let local = &inputs[visible_window(position, 3)];
            let retrieved: f64 = selected[position].iter().map(|&index| global[index]).sum();
            let context = (local.iter().sum::<f64>() + retrieved) / (local.len() + selected[position].len()) as f64;
            let mixing = [[0.75, 0.25], [0.25, 0.75]];
            *streams = mix_streams(*streams, mixing, context * 0.01, [1., 0.5]);
            let hidden = ((streams[0] + streams[1]) * 0.5).tanh();
            let experts = route(&[hidden, -hidden, 0.], &[0.; 3], 2);
            let outputs = [hidden, -hidden, hidden * 0.5];
            let shared = hidden * 0.1;
            let update = shared + experts.iter().map(|&(index, weight)| outputs[index] * weight).sum::<f64>();
            *streams = mix_streams(*streams, mixing, update * 0.01, [0.5, 1.]);
        }
    }
    states
        .iter()
        .map(|streams| {
            let hidden = (streams[0] + streams[1]) * 0.5;
            [hidden, -hidden, 0.25]
        })
        .collect()
}

fn main() {
    let model = configuration();
    describe(&model);
    let prefix = [7, 9, 2, 1, 3];
    let logits = toy_forward(&model, &prefix);
    let last = logits.last().unwrap();
    let chosen = last.iter().enumerate().max_by(|left, right| left.1.total_cmp(right.1)).unwrap().0;
    println!("Численный макет с условными весами. ID {prefix:?} → три логита {last:.4?} → ID {chosen}");
    // Отдельные необязательные ветви. Для них используем независимые входы.
    let patches = merge_patches(&[vec![1.; 3], vec![2.; 3], vec![3.; 3]]);
    println!("Пример до проектора изображения {patches:?}");
    println!("Пример проверки черновика {:?}", verify_draft(&[3, 4, 5], &[3, 8, 5, 6]));
}

#[test]
fn every_prefix_matches_full_pass() {
    let model = configuration();
    let tokens = [7, 9, 2, 1, 3, 7, 9];
    let full = toy_forward(&model, &tokens);
    for length in 1..=tokens.len() {
        assert_eq!(toy_forward(&model, &tokens[..length]), full[..length]);
    }
}

#[test]
fn checkpoint_schedule() {
    let model = configuration();
    assert_eq!(model.n_layers, 40);
    assert_eq!(model.compress_ratios.len(), model.n_layers + model.n_mtp_layers);
    assert_eq!(model.kv_source_layers, [2, 8, 14, 20]);
    assert_eq!(model.index_source_layers, [2, 8, 14, 20, 24, 28, 32, 36]);
    assert_eq!(model.engram_layer_ids, [1, 14]);
    for (layer, &actual) in model.compress_ratios.iter().take(model.n_layers).enumerate() {
        let ratio = match layer {
            0..=1 => 0,
            2..=19 => 2,
            _ => 1,
        };
        assert_eq!(actual, ratio);
    }
}
