use anyhow::{Context, Result, bail, ensure};
use serde_json::Value;
use std::{
    collections::BTreeMap,
    env, fs,
    path::Path,
    process::{Command, Stdio},
    time::Duration,
};
use wait_timeout::ChildExt;

#[cfg(feature = "datasets")]
mod datasets;
mod preview;
mod visuals;

type Catalog = BTreeMap<usize, Lesson>;
struct Lesson {
    name: String,
    dependencies: Vec<usize>,
}

fn cargo() -> Command {
    Command::new(env::var_os("CARGO").unwrap_or_else(|| "cargo".into()))
}

fn lesson_number(name: &str) -> Option<usize> {
    let (digits, _) = name.strip_prefix('l')?.split_once('-')?;
    if digits.len() != 3 {
        return None;
    }
    digits.parse().ok()
}

fn catalog() -> Result<Catalog> {
    let output = cargo()
        .args(["metadata", "--locked", "--no-deps", "--format-version", "1"])
        .stderr(Stdio::inherit())
        .output()?;
    ensure!(output.status.success(), "Не удалось прочитать workspace");
    let metadata: Value = serde_json::from_slice(&output.stdout)?;
    let mut lessons = Catalog::new();
    for package in metadata["packages"].as_array().context("Нет packages")? {
        let name = package["name"].as_str().context("Нет имени пакета")?.to_owned();
        let Some(number) = lesson_number(&name) else { continue };
        let dependencies = package["dependencies"]
            .as_array()
            .context("Нет dependencies")?
            .iter()
            .filter_map(|dep| lesson_number(dep["name"].as_str()?))
            .collect();
        ensure!(lessons.insert(number, Lesson { name, dependencies }).is_none(), "Номер {number} повторяется");
    }
    ensure!(
        lessons.len() >= 264 && lessons.keys().copied().eq(1..=lessons.len()),
        "Проверь нумерацию уроков"
    );
    Ok(lessons)
}

fn exercise<'a>(practice: &'a str, name: &str) -> Result<&'a str> {
    let link = format!("]({name}/)");
    practice
        .lines()
        .find(|line| line.starts_with("| [") && line.contains(&link))
        .and_then(|line| line.split(" | ").nth(1))
        .filter(|task| !task.is_empty())
        .with_context(|| format!("Нет задания для {name}"))
}

/// В README уроков и в словаре ссылки между каталогами записаны как `[текст](../путь)`.
fn check_course_links(document: &Path) -> Result<()> {
    let directory = document.parent().context("Нет каталога документа")?;
    let body = fs::read_to_string(document)?;
    for (index, line) in body.lines().enumerate() {
        for target in line.split("](../").skip(1) {
            let (link, _) = target
                .split_once(')')
                .with_context(|| format!("{}:{} — незакрытая ссылка", document.display(), index + 1))?;
            let path = link.split_once('#').map_or(link, |(path, _)| path);
            ensure!(
                directory.join("..").join(path).exists(),
                "{}:{} — нет файла ../{link}",
                document.display(),
                index + 1
            );
        }
    }
    Ok(())
}

fn check(lessons: &Catalog) -> Result<()> {
    visuals::generate(lessons, true)?;
    check_course_links(Path::new("docs/llm-glossary.md"))?;
    let plan = fs::read_to_string("LEARNING_PLAN.md")?;
    let progress = fs::read_to_string("PROGRESS.md")?;
    let practice = fs::read_to_string("SELF_CHECK.md")?;
    let mut build = cargo();
    build.args(["build", "--locked", "--bins", "--message-format=json-render-diagnostics"]);
    let mut names = Vec::new();
    for (&number, lesson) in lessons {
        let name = &lesson.name;
        let readme = Path::new(name).join("README.md");
        if readme.is_file() {
            check_course_links(&readme)?;
        }
        let link = format!("]({name}/");
        ensure!(
            plan.contains(name) && practice.contains(&link) && progress.lines().filter(|row| row.starts_with("- [") && row.contains(&link)).count() == 1,
            "Проверь навигацию {name}"
        );
        if number <= 242 {
            exercise(&practice, name)?;
            ensure!(Path::new(name).join("tests/self_check.rs").is_file(), "Нет самопроверки {name}");
        }
        if !(243..=254).contains(&number) {
            build.args(["-p", name]);
            names.push(name);
        }
    }
    let output = build.stderr(Stdio::inherit()).output()?;
    ensure!(output.status.success(), "Ошибка сборки примеров");
    let mut binaries = BTreeMap::new();
    for event in serde_json::Deserializer::from_slice(&output.stdout).into_iter::<Value>() {
        let event = event?;
        if let (Some(name), Some(path)) = (event["target"]["name"].as_str(), event["executable"].as_str()) {
            binaries.insert(name.to_owned(), path.to_owned());
        }
    }
    for name in &names {
        let mut child = Command::new(binaries.get(*name).context("Нет исполняемого файла")?)
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::piped())
            .spawn()?;
        // Читаем параллельно, чтобы длинный вывод не заполнил канал до завершения.
        let mut stdout = child.stdout.take().unwrap();
        let stderr = child.stderr.take().unwrap();
        let errors = std::thread::spawn(move || std::io::read_to_string(stderr));
        let reader = std::thread::spawn(move || std::io::read_to_string(&mut stdout));
        let Some(status) = child.wait_timeout(Duration::from_secs(30))? else {
            child.kill()?;
            child.wait()?;
            bail!("{name}: превышено время ожидания");
        };
        let output = reader.join().unwrap()?;
        let diagnostic = errors.join().unwrap()?;
        ensure!(
            status.success() && !output.trim().is_empty(),
            "{name} завершился с ошибкой или без вывода\n{diagnostic}"
        );
    }
    println!("Проверена навигация для {} уроков, выполнено примеров {}.", lessons.len(), names.len());
    Ok(())
}

fn main() -> Result<()> {
    env::set_current_dir(Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap())?;
    let args: Vec<_> = env::args().skip(1).collect();
    let options = args.iter().map(String::as_str).collect::<Vec<_>>();
    match options.as_slice() {
        [] | ["--help" | "-h"] => {
            println!(
                "cargo lesson НОМЕР [--visual | --quiz | --release]\ncargo lesson --check\ncargo lesson --generate [--check]\ncargo lesson --visual | --serve\ncargo datasets all | iris | wine_quality_red | sms_spam | mnist | check-mnist"
            );
            Ok(())
        }
        ["--serve"] => preview::serve(),
        ["--visual"] => preview::open(""),
        ["--file", path] => preview::open(path),
        ["--check"] => check(&catalog()?),
        ["--generate"] => visuals::generate(&catalog()?, false),
        ["--generate", "--check"] => visuals::generate(&catalog()?, true),
        #[cfg(feature = "datasets")]
        ["datasets", names @ ..] => datasets::prepare(names),
        [number] | [number, "--visual" | "--quiz" | "--release"] => {
            let number = number.parse::<usize>().context("Укажи номер, например cargo lesson 1")?;
            let lessons = catalog()?;
            let name = &lessons.get(&number).with_context(|| format!("Выбери урок от 1 до {}", lessons.len()))?.name;
            let mut command = cargo();
            match options.get(1).copied() {
                Some("--visual") => return preview::open(name),
                Some("--quiz") => {
                    let test = Path::new(name).join("tests/self_check.rs");
                    ensure!(
                        test.is_file() && fs::read_to_string(test)?.contains("quiz::check_choice"),
                        "У урока {number} самостоятельное задание в SELF_CHECK.md"
                    );
                    command
                        .args([
                            "test",
                            "--quiet",
                            "--locked",
                            "-p",
                            name,
                            "--test",
                            "self_check",
                            "--",
                            "--ignored",
                            "--nocapture",
                        ])
                        .env("ML_LEARN_QUIZ", "1");
                }
                mode => {
                    println!("Схема → {name}/visual.html\nКод урока → {name}/src/main.rs");
                    if number <= 242 {
                        println!("Задание → {}", exercise(&fs::read_to_string("SELF_CHECK.md")?, name)?);
                    } else {
                        println!("Условия запуска → {name}/README.md");
                    }
                    command.args(["run", "--locked", "--quiet", "-p", name]);
                    if mode == Some("--release") {
                        command.arg("--release");
                    }
                }
            }
            let status = command.status()?;
            if !status.success() {
                std::process::exit(status.code().unwrap_or(1));
            }
            Ok(())
        }
        _ => bail!("Неверная команда. Справка: cargo lesson --help"),
    }
}
