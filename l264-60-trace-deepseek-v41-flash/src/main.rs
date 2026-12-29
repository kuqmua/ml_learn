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
    #[serde(rename = "dim")]
    dimension: usize,
    #[serde(rename = "vocab_size")]
    vocabulary_size: usize,
    #[serde(rename = "n_layers")]
    layer_count: usize,
    #[serde(rename = "n_heads")]
    head_count: usize,
    #[serde(rename = "head_dim")]
    head_dimension: usize,
    #[serde(rename = "rope_head_dim")]
    rotary_dimension: usize,
    #[serde(rename = "n_routed_experts")]
    routed_expert_count: usize,
    #[serde(rename = "n_shared_experts")]
    shared_expert_count: usize,
    #[serde(rename = "n_activated_experts")]
    active_expert_count: usize,
    window_size: usize,
    #[serde(rename = "kv_source_layers")]
    key_value_source_layers: Vec<usize>,
    index_source_layers: Vec<usize>,
    compress_ratios: Vec<usize>,
    #[serde(rename = "index_topk")]
    selection_count: usize,
    #[serde(rename = "hc_mult")]
    stream_count: usize,
    engram_layer_ids: Vec<usize>,
    #[serde(rename = "n_mtp_layers")]
    prediction_layer_count: usize,
    dspark_target_layer_ids: Vec<usize>,
}

fn configuration() -> Architecture {
    serde_json::from_str(include_str!("../architecture.json")).expect("проверь поля architecture.json")
}

fn describe(model: &Architecture) {
    println!(
        "DeepSeek-V4.1-Flash-1214. ID → {} признаков → {} потока → {} слоёв",
        model.dimension, model.stream_count, model.layer_count
    );
    println!(
        "{} запросов по {} координат, из них {} вращаются. Окно {}, глобальный top-k до {}.",
        model.head_count, model.head_dimension, model.rotary_dimension, model.window_size, model.selection_count
    );
    println!(
        "MoE выбирает {} из {} экспертов, общих {}.",
        model.active_expert_count, model.routed_expert_count, model.shared_expert_count
    );
    for layer in 0..model.layer_count {
        let stack = if layer < 20 { "энкодер" } else { "декодер" };
        let origin = sources(layer, &model.key_value_source_layers, &model.index_source_layers);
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
        model.vocabulary_size, model.dspark_target_layer_ids, model.prediction_layer_count
    );
}

// Учебная замена матриц, нормировок и нескольких голов одним числом на поток.
// Обрабатываем все позиции одного слоя до перехода к следующему.
fn toy_forward(model: &Architecture, tokens: &[usize]) -> Vec<[f64; 3]> {
    let mut states: Vec<_> = tokens.iter().map(|&token| [token as f64 / 10.; 3]).collect();
    let mut global = Vec::new();
    let mut selected = vec![Vec::new(); tokens.len()];
    for layer in 0..model.layer_count {
        let mut inputs = Vec::new();
        for (position, streams) in states.iter_mut().enumerate() {
            if model.engram_layer_ids.contains(&layer) {
                let extra = recall(&tokens[..=position], streams[0], false);
                for value in streams.iter_mut() {
                    *value += extra;
                }
            }
            inputs.push((streams.iter().sum::<f64>() / 3.).tanh());
        }
        // На границе 20 глобальные KV получаются из выхода энкодера.
        // Последующие слои декодера могут менять выбор адресов, сохраняя эту память.
        let ratio = model.compress_ratios[layer];
        if model.key_value_source_layers.contains(&layer) {
            global = if ratio == 2 {
                let pairs: Vec<_> = inputs.iter().map(|&value| (value, value)).collect();
                pool_pairs(&pairs)
            } else {
                inputs.clone()
            };
        }
        for (position, streams) in states.iter_mut().enumerate() {
            let query_vector = rotate_tail([0., 0., inputs[position], 0.], position as f64 * 0.1);
            if model.index_source_layers.contains(&layer) {
                // Глобальная память собрана для всего текста. Читаем только законченные группы прошлого и настоящего.
                let visible_count = (position + 1) / ratio;
                let position_scores: Vec<_> = global[..visible_count].iter().map(|entry| query_vector[2] * entry).collect();
                selected[position] = select_positions(&position_scores, 1);
            }
            // Вместо обученного sparse attention берём простое среднее окна и одной выбранной записи.
            let local = &inputs[visible_window(position, 3)];
            let retrieved: f64 = selected[position].iter().map(|&index| global[index]).sum();
            let context = (local.iter().sum::<f64>() + retrieved) / (local.len() + selected[position].len()) as f64;
            let mixing = [[0.5, 0.25, 0.25], [0.25, 0.5, 0.25], [0.25, 0.25, 0.5]];
            *streams = mix_streams(*streams, mixing, context * 0.01, [1., 0.5, 0.25]);
            let combined_hidden_state = (streams.iter().sum::<f64>() / 3.).tanh();
            let experts = route(&[combined_hidden_state, -combined_hidden_state, 0.], &[0.; 3], 2);
            let outputs = [combined_hidden_state, -combined_hidden_state, combined_hidden_state * 0.5];
            let shared = combined_hidden_state * 0.1;
            let update = shared + experts.iter().map(|&(index, weight)| outputs[index] * weight).sum::<f64>();
            *streams = mix_streams(*streams, mixing, update * 0.01, [0.5, 1., 0.25]);
        }
    }
    states
        .iter()
        .map(|streams| {
            let combined_hidden_state = streams.iter().sum::<f64>() / 3.;
            [combined_hidden_state, -combined_hidden_state, 0.25]
        })
        .collect()
}

fn main() {
    let model = configuration();
    describe(&model);
    let input_tokens = [7, 9, 2, 1, 3];
    let logits = toy_forward(&model, &input_tokens);
    let last = logits.last().unwrap();
    let chosen = last.iter().enumerate().max_by(|left, right| left.1.total_cmp(right.1)).unwrap().0;
    println!("Численный макет с условными весами. ID {input_tokens:?} → три логита {last:.4?} → ID {chosen}");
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
    assert_eq!(model.layer_count, 40);
    assert_eq!(model.compress_ratios.len(), model.layer_count + model.prediction_layer_count);
    assert_eq!(model.key_value_source_layers, [2, 8, 14, 20]);
    assert_eq!(model.index_source_layers, [2, 8, 14, 20, 24, 28, 32, 36]);
    assert_eq!(model.engram_layer_ids, [1, 14]);
    for (layer, &actual) in model.compress_ratios.iter().take(model.layer_count).enumerate() {
        let ratio = match layer {
            0..=1 => 0,
            2..=19 => 2,
            _ => 1,
        };
        assert_eq!(actual, ratio);
    }
}
