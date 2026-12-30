// Урок 161. Биграммная модель предсказывает слово по одному предыдущему слову.
// <s> задаёт начальный контекст. </s> — возможный ответ, завершающий фразу.
use std::collections::{BTreeMap, BTreeSet};

#[derive(Default)]
struct BigramModel<'text> {
    vocabulary: BTreeSet<&'text str>,
    counts: BTreeMap<&'text str, BTreeMap<&'text str, usize>>,
}

impl<'text> BigramModel<'text> {
    fn train(sentences: &[&'text str]) -> Self {
        let mut model = Self::default();
        for sentence in sentences {
            let mut previous = "<s>";
            for word in sentence.split_whitespace().chain(["</s>"]) {
                model.vocabulary.insert(word);
                let continuations = model.counts.entry(previous).or_default();
                *continuations.entry(word).or_default() += 1;
                previous = word;
            }
        }
        model
    }

    fn probability(&self, previous: &str, word: &str) -> f64 {
        // Сглаживание добавляет один условный пример каждому слову словаря.
        // Вне словаря у этой модели нет отдельного токена <unk>.
        if !self.vocabulary.contains(word) {
            return 0.0;
        }
        let continuations = self.counts.get(previous);
        let pair_count = continuations.and_then(|counts| counts.get(word)).copied().unwrap_or(0);
        let total: usize = continuations.map(|counts| counts.values().sum()).unwrap_or(0);
        (pair_count + 1) as f64 / (total + self.vocabulary.len()) as f64
    }

    fn perplexity(&self, sentences: &[&str]) -> Option<f64> {
        let mut loss_sum = 0.0;
        let mut token_count = 0;
        for sentence in sentences {
            let mut previous = "<s>";
            for word in sentence.split_whitespace().chain(["</s>"]) {
                let probability = self.probability(previous, word);
                if probability == 0.0 {
                    return None;
                }
                loss_sum -= probability.ln();
                token_count += 1;
                previous = word;
            }
        }
        (token_count > 0).then(|| (loss_sum / token_count as f64).exp())
    }

    fn generate(&self, limit: usize) -> Vec<&'text str> {
        let mut words = Vec::new();
        let mut previous = "<s>";
        for _ in 0..limit {
            // Жадный выбор. При равенстве берём последнее слово в порядке BTreeSet.
            let best = self
                .vocabulary
                .iter()
                .copied()
                .max_by(|left, right| self.probability(previous, left).total_cmp(&self.probability(previous, right)));
            match best {
                None | Some("</s>") => break,
                Some(word) => {
                    words.push(word);
                    previous = word;
                }
            }
        }
        words
    }
}

fn main() {
    let training = ["кот спит", "кот ест", "пёс спит"];
    let validation = ["пёс ест"];
    let model = BigramModel::train(&training);
    println!("Возможные продолжения {:?}", model.vocabulary);
    for word in &model.vocabulary {
        println!("После «пёс»: {word} → {:.4}", model.probability("пёс", word));
    }
    for (previous, word) in [("<s>", "пёс"), ("пёс", "ест"), ("ест", "</s>")] {
        let probability = model.probability(previous, word);
        println!(
            "Проверочная фраза: {previous} → {word}, вероятность {probability:.4}, потеря {:.4}",
            -probability.ln()
        );
    }
    println!(
        "Пара «пёс ест» не встречалась, после сглаживания P(ест | пёс) = {:.4}",
        model.probability("пёс", "ест")
    );
    for (split, sentences) in [("train", &training[..]), ("validation", &validation[..])] {
        match model.perplexity(sentences) {
            Some(perplexity) => println!("Perplexity на {split} = {perplexity:.3}"),
            None => println!("В {split} нет предложений или встретилось слово вне словаря. Конечную perplexity получить нельзя."),
        }
    }
    println!("Жадная генерация → {}", model.generate(5).join(" "));
}

#[test]
fn smoothing_preserves_total_probability_without_learning_from_validation() {
    let model = BigramModel::train(&["кот спит", "кот ест", "пёс спит"]);
    assert_eq!(model.probability("пёс", "ест"), 1.0 / 6.0);
    for previous in ["<s>", "пёс", "кот", "новый контекст"] {
        let sum: f64 = model.vocabulary.iter().map(|word| model.probability(previous, word)).sum();
        assert!((sum - 1.0).abs() < 1e-12);
    }
    assert_eq!(model.perplexity(&["кот играет"]), None);
    assert_eq!(model.perplexity(&[]), None);
    assert_eq!(model.generate(5), ["кот", "спит"]);
}
