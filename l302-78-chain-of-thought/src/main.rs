//! Явные промежуточные шаги
fn main() {
    for terms in [[2, 3, 4], [2, 0, 4], [2, 5, 4]] {
        let direct = terms.iter().sum::<i32>();
        let mut total = terms[0];
        let mut steps = Vec::new();
        for term in &terms[1..] {
            steps.push(format!("{total} + {term} = {}", total + term));
            total += term;
        }
        println!("Коротко {direct}. С шагами {steps:?} → {total}");
        assert_eq!(total, direct);
        assert_eq!(steps.len(), 2);
    }
}
