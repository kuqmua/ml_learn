//! Порог накопленной вероятности
fn main() {
    for (sorted_probabilities, expected) in [([0.6, 0.3, 0.1], 2), ([0.85, 0.1, 0.05], 1)] {
        let mut accumulated_probability = 0.;
        let mut count = 0;
        for probability in sorted_probabilities {
            accumulated_probability += probability;
            count += 1;
            if accumulated_probability >= 0.8 {
                break;
            }
        }
        let (candidate_index, normalized) = l324_71_top_k_sampling::sample(&sorted_probabilities, count, 0.75);
        println!("Масса {accumulated_probability}, кандидатов {count}, доли {normalized:?}, выбран {candidate_index}");
        assert_eq!(count, expected);
    }
}
