use l255_60_prefill_and_decode_window::visible_window;
// Урок 60.1. Вместо K/V сохраняем ID, чтобы видеть вытеснение записей.
fn main() {
    let tokens = [10, 11, 12, 13, 14];
    let mut ring = [None; 3];
    for (position, token) in tokens.iter().enumerate() {
        let phase = if position < 4 { "prefill" } else { "decode" };
        let slot = position % ring.len();
        ring[slot] = Some(*token);
        let visible = visible_window(position, ring.len());
        let ordered: Vec<_> = visible.clone().map(|index| ring[index % ring.len()].unwrap()).collect();
        assert_eq!(ordered, tokens[visible]);
        println!("{phase}, позиция {position}, запись в ячейку {slot}, память {ring:?}, видимые ID {ordered:?}");
    }
}
