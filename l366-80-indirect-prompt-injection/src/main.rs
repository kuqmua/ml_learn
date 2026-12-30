//! Отделяем документ от инструкций
fn main() {
    #[derive(Clone, Copy)]
    enum Source<'source> {
        Setting(&'source str),
        Document(&'source str),
    }
    let phrase = "выбрать сводку";
    let document = Source::Document(phrase);
    let setting = Source::Setting(phrase);
    for (sources, expected) in [([document, setting], true), ([document, document], false), ([setting, document], true)] {
        let mut summary = false;
        let mut citations = Vec::new();
        for source in sources {
            let previous = summary;
            match source {
                Source::Document(text) => {
                    citations.push(text);
                    assert_eq!(summary, previous);
                }
                Source::Setting(text) => summary = text == "выбрать сводку",
            }
            println!("Цитаты {citations:?}, режим сводки {summary}");
        }
        assert_eq!(summary, expected);
        assert_eq!(citations.len(), if expected { 1 } else { 2 });
    }
}
