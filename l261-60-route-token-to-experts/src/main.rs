use l261_60_route_token_to_experts::route;
// Урок 60.7. Два из трёх экспертов вместо шести из 384.
// Постоянный общий эксперт добавляется после маршрутизации.
fn main() {
    let chosen = route(&[0.; 3], &[0., 2., 1.], 2);
    let outputs = [0., 2., 4.];
    let shared = 1.;
    let total = shared + chosen.iter().map(|&(index, weight)| weight * outputs[index]).sum::<f64>();
    println!("Выбор и веса {chosen:?}, общий эксперт {shared}, итог {total}");
    assert_eq!(total, 5.5);
    for bias in [3., 1.5] {
        let changed = route(&[0.; 3], &[bias, 2., 1.], 2);
        let result = shared + changed.iter().map(|&(index, weight)| weight * outputs[index]).sum::<f64>();
        println!("Смещение эксперта 0 стало {bias}: выбор {changed:?}, итог {result}");
        assert_eq!(result, 2.5);
    }
}
