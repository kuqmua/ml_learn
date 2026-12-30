//! Меняем ответы местами
fn main() {
    let second = ('Б', 8);
    let choose = |pair: [(char, i32); 2]| if pair[0].1 >= pair[1].1 { pair[0].0 } else { pair[1].0 };
    for score in [8, 9, 7] {
        let first = ('А', score);
        let winners = [[first, second], [second, first]].map(choose);
        println!("У А {score}, у Б 8. Победители в порядках АБ и БА: {winners:?}");
        assert_eq!(winners[0] != winners[1], score == second.1);
    }
}
