//! Меняем ответы местами
fn main() {
    let first = ('А', 7);
    let second = ('Б', 7);
    let choose = |pair: [(char, i32); 2]| if pair[0].1 >= pair[1].1 { pair[0].0 } else { pair[1].0 };
    let winners = [[first, second], [second, first]].map(choose);
    println!("Победители {winners:?}");
    assert_ne!(winners[0], winners[1]);
    assert_eq!(choose([first, ('Б', 8)]), choose([('Б', 8), first]));
}
