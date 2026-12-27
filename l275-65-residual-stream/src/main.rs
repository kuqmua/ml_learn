fn add(state: [f64; 2], update: [f64; 2]) -> [f64; 2] {
    std::array::from_fn(|coordinate| state[coordinate] + update[coordinate])
}
fn block(input: [f64; 2], with_attention: bool) -> [f64; 2] {
    let attention = if with_attention { [input[1] * 0.5, -input[0]] } else { [0.; 2] };
    let intermediate = add(input, attention);
    let feed_forward = [-0.25 * intermediate[0], intermediate[1].max(0.)];
    let output = add(intermediate, feed_forward);
    println!("Поток {input:?} + {attention:?} → {intermediate:?} + {feed_forward:?} → {output:?}");
    output
}
fn main() {
    assert_eq!(block([1., 2.], true), [1.5, 2.]);
    assert_eq!(block([1., 2.], false), [0.75, 4.]);
}
