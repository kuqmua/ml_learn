//! Доступность факта в длинном тексте
fn main() {
    let results = [0, 3, 6].map(|position| {
        let mut context = ['-'; 7];
        context[position] = 'X';
        assert!(context.contains(&'X'));
        let found = [0, 1, 5, 6].iter().any(|&index| context[index] == 'X');
        println!("{context:?} → {found}");
        found
    });
    assert_eq!(results, [true, false, true]);
}
