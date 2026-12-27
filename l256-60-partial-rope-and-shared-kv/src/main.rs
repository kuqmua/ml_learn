use l256_60_partial_rope_and_shared_kv::rotate_tail;
// Урок 60.2. Два запроса читают одну запись. В полной модели вращаются 64 из 512 координат.
fn main() {
    let memory = rotate_tail([2., 3., 1., 0.], std::f64::consts::FRAC_PI_2);
    println!("После поворота последних двух координат {memory:.3?}");
    for query in [[1., 0., 0., 0.], [0., 0., 0., 1.]] {
        let dot: f64 = query.iter().zip(memory).map(|(coordinate, key)| coordinate * key).sum();
        println!("Запрос {query:?}, оценка общей записи {:.3}", dot / (memory.len() as f64).sqrt());
    }
}
