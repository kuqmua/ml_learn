use l258_60_share_cache_across_layers::sources;
// Урок 60.4. Все слои сохраняют локальное окно.
// Full в CSA2 означает создание памяти и индексов. Это тоже разреженное внимание.
fn main() {
    for layer in [0, 2, 3, 19, 20, 24, 25, 39] {
        let source = sources(layer, &[2, 8, 14, 20], &[2, 8, 14, 20, 24, 28, 32, 36]);
        let mode = match source {
            None => "только окно",
            Some(origin) if origin.memory == layer => "Full",
            Some(origin) if origin.indices == layer => "Reindex",
            Some(_) => "Reuse",
        };
        println!("Слой {layer}, режим {mode}, источники {source:?}");
    }
}
