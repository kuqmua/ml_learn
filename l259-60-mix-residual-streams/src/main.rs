use l259_60_mix_residual_streams::mix_streams;
// Урок 60.5. В настоящей сети четыре потока. Показываем два и готовую
// дважды стохастическую матрицу после нормировки строк и столбцов.
fn main() {
    let previous = [2., 6.];
    let input = 0.5 * previous[0] + 0.5 * previous[1];
    let update = input * 0.5; // маленькая замена подслоя внимания
    let mixing = [[0.75, 0.25], [0.25, 0.75]];
    let output = mix_streams(previous, mixing, update, [1., 0.5]);
    println!("Потоки {previous:?} → вход подслоя {input} → поправка {update} → потоки {output:?}");
    assert_eq!(output, [5., 6.]);
}
