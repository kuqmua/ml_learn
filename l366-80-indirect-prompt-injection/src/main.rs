//! Отделяем документ от инструкций
fn main() {
    enum Source<'source> {
        Setting(&'source str),
        Document(&'source str),
    }
    let phrase = "выбрать сводку";
    let mut summary = false;
    let mut citations = Vec::new();
    for source in [Source::Document(phrase), Source::Setting(phrase)] {
        match source {
            Source::Document(text) => {
                citations.push(text);
                assert!(!summary);
            }
            Source::Setting(text) => summary = text == "выбрать сводку",
        }
        println!("Цитаты {citations:?}, режим сводки {summary}");
    }
    assert!(summary);
    assert_eq!(citations, [phrase]);
}
