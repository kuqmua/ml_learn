//! Общая часть двух запросов
fn main() {
    let cached = [1, 2, 3, 4, 5];
    let request = [1, 2, 3, 8, 5];
    let common = cached.iter().zip(request).take_while(|(left, right)| **left == *right).count();
    for block in [1, 2] {
        let reused = common / block * block;
        println!("Блок {block}, общих {common}, из кэша {reused}, вычисляем {:?}", &request[reused..]);
        assert_eq!(reused, if block == 2 { 2 } else { 3 });
    }
}
