//! Совмещаем обмен и вычисления
fn main() {
    let compute_end = 5;
    let transfer = 3;
    let ends = [0, 2, 5].map(|ready| {
        let end = std::cmp::max(compute_end, ready + transfer);
        println!("Старт {ready}, конец {end}, экономия {}", compute_end + transfer - end);
        end
    });
    assert_eq!(ends, [5, 5, 8]);
}
