//! Порог накопленной вероятности
fn main() {
    for (sorted, expected) in [([0.6, 0.3, 0.1], 2), ([0.85, 0.1, 0.05], 1)] {
        let mut mass = 0.;
        let mut count = 0;
        for probability in sorted {
            mass += probability;
            count += 1;
            if mass >= 0.8 {
                break;
            }
        }
        let (candidate_index, normalized) = l324_71_top_k_sampling::sample(&sorted, count, 0.75);
        println!("Масса {mass}, кандидатов {count}, доли {normalized:?}, выбран {candidate_index}");
        assert_eq!(count, expected);
    }
}
