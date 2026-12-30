use crate::Catalog;
use anyhow::{Context, Result, bail, ensure};
use serde_json::Value;
use std::{
    collections::{BTreeMap, BTreeSet},
    fmt::Write,
    fs,
    path::Path,
};

fn escape(text: &str) -> String {
    text.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&#x27;")
}

fn grid(data: &str) -> Result<String> {
    let mut html = String::new();
    if let Some(values) = data.strip_prefix('#') {
        let bars = values.split(',').map(|label| Ok((label, label.parse::<f64>()?))).collect::<Result<Vec<_>>>()?;
        let peak = bars.iter().map(|(_, value)| *value).fold(0., f64::max);
        ensure!(peak > 0. && bars.iter().all(|(_, v)| v.is_finite() && *v >= 0.), "Неверные столбцы {data}");
        html.push_str(r#"<div class="bars">"#);
        for (label, value) in bars {
            write!(html, r#"<div><b>{label}</b><i style="height:{:.3}%"></i></div>"#, value / peak * 100.)?;
        }
    } else {
        // Keep the cells readable without JavaScript. CourseMath upgrades
        // these rows with the same renderer as the interactive workbook.
        html.push_str(r#"<course-math class="matrix" data-grid>"#);
        for row in data.split(';') {
            html.push_str(r#"<div class="row">"#);
            for cell in row.split(',') {
                let label = cell.strip_prefix('!').unwrap_or(cell);
                ensure!(!label.is_empty(), "Пустая ячейка {data}");
                let kind = if label != cell { "focus" } else { "cell" };
                write!(html, r#"<span class="{kind}">{}</span>"#, escape(label))?;
            }
            html.push_str("</div>");
        }
        return Ok(html + "</course-math>");
    }
    Ok(html + "</div>")
}

fn notation_by_lesson(lessons: &Catalog) -> Result<BTreeMap<usize, String>> {
    let mut notes = BTreeMap::<usize, String>::new();
    for (index, line) in fs::read_to_string("docs/visuals/notation.txt")?.lines().enumerate() {
        let fields: Vec<_> = line.split('|').collect();
        let [numbers, term, explanation] = fields.as_slice() else {
            bail!("Проверь строку {} в notation.txt", index + 1);
        };
        for number in numbers.split_whitespace() {
            let id = number.parse::<usize>()?;
            ensure!(lessons.contains_key(&id), "Нет урока {id} из notation.txt");
            let definitions = notes.entry(id).or_default();
            write!(definitions, "<dt>{}</dt><dd>{}</dd>", escape(term), escape(explanation))?;
        }
    }
    Ok(notes)
}

fn example(fields: &[&str], guide: &[&str], reasoning: &[&str], definitions: Option<&String>) -> Result<String> {
    let notation = definitions.map_or_else(String::new, |terms| {
        format!(r#"<details class="notation"><summary>Что значат обозначения?</summary><dl>{terms}</dl></details>"#)
    });
    let mut stages = String::new();
    for (stage, description) in ["Вход", "Преобразование", "Результат"].into_iter().zip(&fields[1..4]) {
        let (caption, data) = description.split_once(':').context("Нет подписи")?;
        write!(
            stages,
            r#"<section class="stage"><small>{stage}</small><h2>{}</h2>{}</section>"#,
            escape(caption),
            grid(data)?
        )?;
    }
    let [start, work, question, answer] = guide else {
        bail!("Неверное число полей разбора")
    };
    let [topic, route, causes] = reasoning else {
        bail!("Нужны введение, план и пояснения")
    };
    let causes: Vec<_> = causes.split('~').collect();
    ensure!(causes.len() == work.split('~').count(), "Нужно пояснение к каждой операции");
    ensure!(
        !topic.trim().is_empty() && !route.trim().is_empty() && causes.iter().all(|text| !text.trim().is_empty()),
        "Пустое пояснение в reasoning.txt"
    );
    ensure!(
        work.contains('~') && question.contains('?') && guide.iter().any(|part| part.contains('@')),
        "Проверь шаги и вопрос"
    );
    let mut lines = String::new();
    let steps = std::iter::once((*start, 0, "Вход"))
        .chain(work.split('~').map(|text| (text, 0, "Расчёт")))
        .chain([(*question, 1, "Проверь себя"), (*answer, 2, "Объяснение")]);
    for (index, (body, stage, role)) in steps.enumerate() {
        let (text, cells) = body.split_once('@').unwrap_or((body, ""));
        ensure!(!text.trim().is_empty() && !cells.contains('@'), "Проверь шаг {body}");
        let chart = if cells.is_empty() { String::new() } else { grid(cells)? };
        let (heading, why) = if index > 0 && index <= causes.len() {
            (
                format!("Шаг {index} · {role}"),
                format!(r#"<p class="step-reason">{}</p>"#, escape(causes[index - 1])),
            )
        } else {
            (role.to_string(), String::new())
        };
        write!(
            lines,
            r#"<li data-stage="{stage}"><small>{heading}</small><p>{}</p>{why}{chart}</li>"#,
            escape(text)
        )?;
    }
    Ok(format!(
        include_str!("../../docs/visuals/components/templates/example.html"),
        topic = escape(topic),
        route = escape(route),
        notation = notation,
        lines = lines,
        stages = stages,
        note = escape(fields[4])
    ))
}

fn layers(config: Value) -> Result<String> {
    let mut buttons = String::new();
    let ids = |key: &str| -> Result<Vec<usize>> { Ok(serde_json::from_value(config[key].clone())?) };
    let memory_layers = ids("kv_source_layers")?;
    let index_layers = ids("index_source_layers")?;
    let engram = ids("engram_layer_ids")?;
    for layer in 0..config["n_layers"].as_u64().context("Нет n_layers")? as usize {
        match layer {
            0 => buttons.push_str("<h3>Энкодер</h3>"),
            20 => buttons.push_str("<h3>Декодер</h3>"),
            _ => {}
        }
        let source = |values: &[usize]| values.iter().copied().filter(|id| *id <= layer).max();
        let (mode, mut info) = if let Some(memory) = source(&memory_layers) {
            let index = source(&index_layers).context("Нет слоя индексов")?;
            let mode = if memory == layer {
                "Full"
            } else if index == layer {
                "Reindex"
            } else {
                "Reuse"
            };
            (mode, format!("Глобальные KV из слоя {memory}, индексы из слоя {index}."))
        } else {
            ("SWA", "Только локальное окно.".to_owned())
        };
        if engram.contains(&layer) {
            info.push_str(" Перед вниманием подключена память Engram.");
        }
        write!(
            buttons,
            r#"<button class="{mode}" data-info="Слой {layer}. {info}">{layer}<small>{mode}</small></button>"#
        )?;
    }
    Ok(format!(include_str!("../../docs/visuals/components/templates/layers.html"), buttons = buttons))
}

#[derive(Default)]
struct Card {
    title: String,
    html: String,
    code: Vec<usize>,
    ideas: Vec<usize>,
    previous: Vec<usize>,
}
type Cards = BTreeMap<usize, Card>;
type Trace = (String, Vec<(usize, String)>);

fn terms(ids: &[usize]) -> String {
    ids.iter().map(|id| format!("{id:03}")).collect::<Vec<_>>().join(" + ")
}

fn history(number: usize, cards: &Cards, lessons: &Catalog, traces: &[Trace]) -> Result<String> {
    let mut html = String::new();
    let card = &cards[&number];
    for (label, parents) in [("Код из уроков", &card.code), ("Знакомые идеи", &card.ideas)] {
        if parents.is_empty() {
            continue;
        }
        let links = parents
            .iter()
            .map(|id| format!(r#"<a href="../{}/visual.html">{id:03} · {}</a>"#, lessons[id].name, cards[id].title))
            .collect::<Vec<_>>();
        write!(html, "<p><strong>{label}</strong> · {}</p>", links.join(" · "))?;
    }
    if number == 264 {
        write!(
            html,
            "<h2>Как работает учебный макет на Rust</h2><pre>{}</pre>",
            escape(include_str!("../templates/model.txt"))
        )?;
    }
    for (title, steps) in traces {
        if !steps.iter().any(|(id, _)| *id == number) {
            continue;
        }
        let selected = steps
            .iter()
            .filter(|(id, _)| *id == number || card.previous.contains(id))
            .map(|(id, value)| format!("{id:03}  {value}"))
            .collect::<Vec<_>>();
        if selected.len() > 1 {
            write!(html, "<h2>{}</h2><pre>{}</pre>", escape(title), escape(&selected.join("\n")))?;
        }
    }
    if card.previous.len() >= 2 {
        let mut rows = Vec::new();
        for id in card.previous.iter().chain([&number]) {
            let source = &cards[id];
            let sources = [source.code.as_slice(), source.ideas.as_slice()].concat();
            if !sources.is_empty() {
                rows.push(format!("{}\n  └─→ {id:03}  {}", terms(&sources), source.title));
            }
        }
        write!(html, "<details><summary>Как связаны шаги</summary><pre>{}</pre></details>", rows.join("\n"))?;
    }
    if !card.previous.is_empty() {
        write!(
            html,
            r#"<details class="review"><summary>Повторить предыдущие уроки ({})</summary><p>Раскрой нужный шаг. В каждом примере свои входные данные.</p>"#,
            card.previous.len()
        )?;
        for id in &card.previous {
            let source = &cards[id];
            let parents: Vec<_> = source
                .previous
                .iter()
                .copied()
                .filter(|key| source.code.contains(key) || source.ideas.contains(key))
                .collect();
            let origin = if parents.is_empty() {
                String::new()
            } else {
                format!("<p>{} → {id:03}</p>", terms(&parents))
            };
            write!(
                html,
                r#"<details class="source" name="review"><summary>{id:03} · {}</summary>{origin}{}<a href="../{}/visual.html">Перейти к уроку {id:03} →</a></details>"#,
                source.title, source.html, lessons[id].name
            )?;
        }
        html.push_str("</details>");
    }
    if html.is_empty() {
        Ok(html)
    } else {
        Ok(format!(r#"<div class="history">{html}</div>"#))
    }
}

fn table(source: &str, fields: usize) -> Result<BTreeMap<usize, Vec<&str>>> {
    let mut rows = BTreeMap::new();
    for line in source.lines() {
        let mut parts = line.split('|');
        let id = parts.next().unwrap().parse()?;
        let row: Vec<_> = parts.collect();
        ensure!(row.len() == fields && rows.insert(id, row).is_none(), "Проверь поля урока {id}");
    }
    Ok(rows)
}

fn cards(lessons: &Catalog, order: &[usize]) -> Result<Cards> {
    let examples = fs::read_to_string("docs/visuals/examples.txt")?;
    let guides = fs::read_to_string("docs/visuals/walkthroughs.txt")?;
    let reasoning = fs::read_to_string("docs/visuals/reasoning.txt")?;
    let reasoning = table(&reasoning, 3)?;
    ensure!(reasoning.keys().eq(lessons.keys()), "Проверь номера уроков в reasoning.txt");
    let examples = table(&examples, 5)?;
    let guides = table(&guides, 4)?;
    ensure!(
        examples.keys().eq(lessons.keys()) && guides.keys().eq(lessons.keys()),
        "Набор схем не соответствует урокам"
    );
    let mut ideas = BTreeMap::new();
    for line in fs::read_to_string("docs/visuals/concepts.txt")?.lines() {
        let numbers = line.split_whitespace().map(str::parse::<usize>).collect::<std::result::Result<Vec<_>, _>>()?;
        let (&id, parents) = numbers.split_first().context("Пустая строка concepts.txt")?;
        ensure!(
            lessons.contains_key(&id)
                && !parents.is_empty()
                && parents.iter().collect::<BTreeSet<_>>().len() == parents.len()
                && ideas.insert(id, parents.to_vec()).is_none(),
            "Проверь concepts.txt: {line}"
        );
    }
    let mut cards = Cards::new();
    let notation = notation_by_lesson(lessons)?;
    for &id in order {
        let mut code = lessons[&id].dependencies.clone();
        code.sort_by_key(|parent| order.iter().position(|key| key == parent));
        code.dedup();
        let mut related = ideas.remove(&id).unwrap_or_default();
        related.retain(|parent| !code.contains(parent));
        let mut previous = BTreeSet::new();
        for parent in code.iter().chain(&related) {
            let card = cards.get(parent).with_context(|| format!("Урок {parent} должен идти до {id}"))?;
            previous.insert(*parent);
            previous.extend(card.previous.iter().copied());
        }
        let fields = &examples[&id];
        cards.insert(
            id,
            Card {
                title: escape(fields[0]),
                html: example(fields, &guides[&id], &reasoning[&id], notation.get(&id)).with_context(|| format!("Урок {id}"))?,
                code,
                ideas: related,
                previous: order.iter().filter(|id| previous.contains(*id)).copied().collect(),
            },
        );
    }
    Ok(cards)
}

fn save(path: &str, body: &str, check: bool) -> Result<()> {
    if fs::read_to_string(path).is_ok_and(|text| text.replace("\r\n", "\n") == body) {
        return Ok(());
    }
    ensure!(!check, "Обнови {path} командой cargo lesson --generate");
    Ok(fs::write(path, body)?)
}

fn head(title: &str, prefix: &str) -> String {
    format!(
        include_str!("../../docs/visuals/components/templates/head.html"),
        title = title,
        prefix = prefix
    )
}

// A local file:// page cannot fetch neighbouring .rs files. Both readers use
// the same snapshot, checked against the workspace by --generate --check.
fn rust_sources(lessons: &Catalog, check: bool) -> Result<()> {
    let mut sources = BTreeMap::new();
    let directories = lessons.values().map(|lesson| format!("{}/src", lesson.name));
    for directory in directories.chain(["lesson-datasets/examples".to_owned()]) {
        let mut files = BTreeMap::new();
        for entry in fs::read_dir(&directory)? {
            let entry = entry?;
            let path = entry.path();
            if entry.file_type()?.is_file() && path.extension().is_some_and(|ext| ext == "rs") {
                let name = entry.file_name().into_string().map_err(|_| anyhow::anyhow!("Проверь имя файла {path:?}"))?;
                files.insert(name, fs::read_to_string(path)?.replace("\r\n", "\n"));
            }
        }
        sources.insert(directory, files);
    }
    let data = serde_json::to_string_pretty(&sources)?;
    save(
        "docs/visuals/rust-sources.js",
        &format!("// cargo lesson --generate\nconst rustSources = {data};\n"),
        check,
    )
}

pub fn generate(lessons: &Catalog, check: bool) -> Result<()> {
    rust_sources(lessons, check)?;
    for asset in ["style.css", "core.js", "math.js", "ui.js"] {
        ensure!(Path::new("docs/visuals/components").join(asset).is_file(), "Нет {asset}");
    }
    let mut chapters = Vec::new();
    let mut order = Vec::new();
    let route = fs::read_to_string("docs/visuals/order.txt")?;
    for line in route.lines() {
        let (topic, ranges) = line.split_once('|').context("Проверь order.txt")?;
        let start = order.len();
        for range in ranges.split_whitespace() {
            let (first, last) = range.split_once('-').unwrap_or((range, range));
            let (first, last) = (first.parse::<usize>()?, last.parse::<usize>()?);
            ensure!(first <= last && last <= lessons.len(), "Неверный диапазон {range}");
            order.extend(first..=last);
        }
        chapters.push((topic, start..order.len()));
    }
    let total = order.len();
    let mut sorted = order.clone();
    sorted.sort_unstable();
    ensure!(sorted.iter().eq(lessons.keys()), "Проверь номера в order.txt");
    let cards = cards(lessons, &order)?;
    let traces: Vec<Trace> = serde_json::from_str(include_str!("../traces.json"))?;
    let layer_map = layers(serde_json::from_slice(&fs::read(Path::new(&lessons[&264].name).join("architecture.json"))?)?)?;
    let mut index = vec![
        head("Все уроки", ""),
        format!(include_str!("../../docs/visuals/components/templates/index.html"), total = total),
    ];
    let mut outline = String::from(
        "# Порядок прохождения курса\n\nНазвание ведёт к интерактивной HTML-схеме. [Как открыть её из редактора](README.md). Иди сверху вниз. Номера служат постоянными ID. [Открыть схемы с поиском](docs/visuals/index.html) удобно в локальной копии репозитория.\n",
    );
    for (offset, (topic, positions)) in chapters.into_iter().enumerate() {
        let chapter = offset + 1;
        writeln!(outline, "\n## {chapter:02}. {topic}\n")?;
        let topic = escape(topic);
        index.push(format!(
            r#"<section class="group" id="part{chapter}"><h2>{chapter:02} / {topic}</h2><div class="links">"#
        ));
        for position in positions {
            let number = order[position];
            let directory = &lessons[&number].name;
            let card = &cards[&number];
            let title = &card.title;
            index.push(format!(r#"<a href="../../{directory}/visual.html"><b>{number:03}</b>{title}</a>"#));
            writeln!(outline, "- {number:03} · [{title}]({directory}/visual.html) · [Rust]({directory}/src/main.rs)")?;
            let link = |offset: isize, direction: &str| {
                if let Some(target) = order.get(position.wrapping_add_signed(offset)) {
                    format!(r#"<a href="../{}/visual.html">{direction} · {target:03}</a>"#, lessons[target].name)
                } else {
                    r#"<a href="../docs/visuals/index.html">К оглавлению</a>"#.to_string()
                }
            };
            let extra = match number {
                171 | 173 | 186 | 187 | 199 => include_str!("../../docs/visuals/components/templates/slider.html"),
                258 | 264 => &layer_map,
                _ => "",
            };
            let reading = if matches!(number,167..=178|185..=201) {
                r#"<a href="../docs/attention.md">Разбор внимания</a>"#
            } else if Path::new(directory).join("README.md").is_file() {
                r#"<a href="README.md">Разбор</a>"#
            } else {
                ""
            };
            let library = if Path::new(directory).join("src/lib.rs").is_file() {
                r#"<a href="src/lib.rs">Формула на Rust</a>"#
            } else {
                ""
            };
            let page = head(title, "../docs/visuals/")
                + &format!(
                    include_str!("../../docs/visuals/components/templates/lesson.html"),
                    chapter = chapter,
                    step = position + 1,
                    total = total,
                    number = number,
                    topic = topic,
                    title = title,
                    example = card.html,
                    extra = extra,
                    history = history(number, &cards, lessons, &traces)?,
                    library = library,
                    reading = reading,
                    back = link(-1, "← Назад"),
                    next = link(1, "Далее →")
                );
            save(&format!("{directory}/visual.html"), &page, check)?;
        }
        index.push("</div></section>".into());
    }
    save("docs/visuals/index.html", &(index.join("\n") + "</main></body></html>\n"), check)?;
    save("COURSE.md", &outline, check)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn answers_follow_questions() -> Result<()> {
        let examples = table(include_str!("../../docs/visuals/examples.txt"), 5)?;
        let guides = table(include_str!("../../docs/visuals/walkthroughs.txt"), 4)?;
        let reasoning = table(include_str!("../../docs/visuals/reasoning.txt"), 3)?;
        for (number, fields) in examples {
            let html = example(&fields, &guides[&number], &reasoning[&number], None)?;
            let (_, rest) = html.split_once("Проверь себя").context("Нет вопроса")?;
            ensure!(rest.contains("Объяснение"), "Нет ответа {number}");
        }
        Ok(())
    }
    #[test]
    fn worked_values() -> Result<()> {
        let examples = table(include_str!("../../docs/visuals/examples.txt"), 5)?;
        let products = [[1, 2, 2], [3, 4, 1], [2, 1, 3]].map(|[a, b, c]| (a * 5 + b * 6 + c * 2).to_string());
        assert_eq!(examples[&10][3].split_once(':').unwrap().1, products.join(";"));
        let weight = 1. / (1. + (-1. / 3_f64.sqrt()).exp());
        let context = format!("{:.4},{:.4},0.5", 2. * (1. - weight), 4. * weight);
        assert_eq!(examples[&199][3].split(';').nth(1), Some(context.as_str()));
        let first = 1. / (1. + (-0.6_f64).exp());
        assert!(examples[&200][3].contains(&format!("{:.4}", first * 0.8 + (1. - first) * 1.6)));
        Ok(())
    }
}
