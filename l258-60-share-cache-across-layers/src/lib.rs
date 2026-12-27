//! Источники глобальных записей и выбранных позиций. Слои считаются с нуля.
#[derive(Debug, PartialEq, Clone, Copy)]
pub struct Sources {
    pub memory: usize,
    pub indices: usize,
}
pub fn sources(layer: usize, memory_layers: &[usize], index_layers: &[usize]) -> Option<Sources> {
    let latest = |layers: &[usize]| layers.iter().copied().filter(|&source| source <= layer).max();
    let memory = latest(memory_layers)?;
    let indices = latest(index_layers)?;
    assert!(indices >= memory, "для новой памяти нужен новый список индексов");
    Some(Sources { memory, indices })
}
#[test]
fn reindex_changes_only_positions() {
    let source = |layer| sources(layer, &[2, 20], &[2, 20, 24]);
    assert_eq!(source(0), None);
    assert_eq!(source(25), Some(Sources { memory: 20, indices: 24 }));
}
