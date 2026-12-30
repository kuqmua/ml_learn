use l259_60_mix_residual_streams::mix_streams;
// Урок 60.5. В настоящей сети четыре потока. Показываем три и готовую
// дважды стохастическую матрицу после нормировки строк и столбцов.
fn main() {
    let previous = [2., 6., 4.];
    let input = previous.iter().sum::<f64>() / 3.;
    let update = input * 0.5; // маленькая замена подслоя внимания
    let mixing = [[0.5, 0.25, 0.25], [0.25, 0.5, 0.25], [0.25, 0.25, 0.5]];
    let exchanged = mix_streams(previous, mixing, 0., [0.; 3]);
    println!("Только обмен {exchanged:?}, сумма {}", exchanged.iter().sum::<f64>());
    assert_eq!(exchanged.iter().sum::<f64>(), previous.iter().sum::<f64>());
    let output = mix_streams(previous, mixing, update, [1., 0.5, 0.25]);
    println!("Потоки {previous:?} → вход подслоя {input} → поправка {update} → потоки {output:?}");
    assert_eq!(output, [5.5, 5.5, 4.5]);
}
