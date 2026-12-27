use anyhow::{Context, Result, bail, ensure};
use serde::Deserialize;
use sha2::{Digest, Sha256};
use std::{
    collections::{BTreeMap, BTreeSet},
    fs,
    io::{Cursor, Read, Write},
    path::Path,
    time::Duration,
};
use tempfile::NamedTempFile;

mod check;

#[derive(Deserialize)]
struct Source {
    url: String,
    sha256: String,
    member: String,
    output: String,
    count: usize,
}

fn write_file(path: &Path, data: &[u8]) -> Result<()> {
    let dir = path.parent().context("Нет каталога данных")?;
    fs::create_dir_all(dir)?;
    let mut temp = NamedTempFile::new_in(dir)?;
    temp.write_all(data)?;
    temp.persist(path)?;
    Ok(())
}

fn archive(path: &Path, url: &str, checksum: &str) -> Result<Vec<u8>> {
    let cached = path.exists();
    let data = if cached {
        fs::read(path)?
    } else {
        let request = ureq::get(url)
            .header("User-Agent", "ml-learn-dataset-helper/1.0")
            .config()
            .timeout_global(Some(Duration::from_secs(60)))
            .build();
        request
            .call()
            .with_context(|| format!("Загрузка {url}"))?
            .body_mut()
            .with_config()
            .limit(32 * 1024 * 1024)
            .read_to_vec()?
    };
    ensure!(format!("{:x}", Sha256::digest(&data)) == checksum, "Неверная SHA-256 для {}", path.display());
    if !cached {
        write_file(path, &data)?;
    }
    Ok(data)
}

const WINE: &str =
    "fixed acidity;volatile acidity;citric acid;residual sugar;chlorides;free sulfur dioxide;total sulfur dioxide;density;pH;sulphates;alcohol;quality";

fn normalize(name: &str, source: &str) -> Result<(String, usize)> {
    let (delimiter, mut output) = match name {
        "iris" => (b',', "sepal_length,sepal_width,petal_length,petal_width,species\n".to_string()),
        "wine_quality_red" => (b';', WINE.to_lowercase().replace(' ', "_").replace(';', ",") + "\n"),
        "sms_spam" => (b'\t', "is_spam\tmessage\n".to_string()),
        _ => bail!("Неизвестный набор {name}"),
    };
    let mut input = csv::ReaderBuilder::new().delimiter(delimiter).has_headers(false).from_reader(source.as_bytes());
    let mut rows = input.records();
    if name == "wine_quality_red" {
        let header = rows.next().context("Нет заголовка")??;
        ensure!(header.iter().eq(WINE.split(';')), "Неожиданный заголовок {name}");
    }
    let mut count = 0;
    for row in rows {
        let row = row?;
        if name == "sms_spam" {
            ensure!(
                row.len() == 2 && matches!(&row[0], "ham" | "spam") && !row[1].is_empty(),
                "Неверная запись SMS {}",
                count + 1
            );
            output.push_str(if &row[0] == "spam" { "1\t" } else { "0\t" });
            output.push_str(&row[1].replace(['\r', '\n', '\t'], " "));
        } else {
            let last = if name == "iris" { 4 } else { 11 };
            ensure!(row.len() == last + 1, "Неверное число полей {name}");
            for field in row.iter().take(last) {
                let value = field.parse::<f64>()?;
                ensure!(value.is_finite(), "Неконечное число в {name}");
                output.push_str(&format!("{value:?},"));
            }
            if name == "iris" {
                let label = row[last].strip_prefix("Iris-").context("Нет метки Iris")?;
                ensure!(matches!(label, "setosa" | "versicolor" | "virginica"), "Неизвестный сорт {label}");
                output.push_str(label);
            } else {
                output.push_str(&row[last].parse::<i32>()?.to_string());
            }
        }
        output.push('\n');
        count += 1;
    }
    Ok((output, count))
}

fn uci(name: &str, spec: &Source) -> Result<()> {
    let data = archive(&Path::new("datasets/raw").join(format!("{name}.zip")), &spec.url, &spec.sha256)?;
    let mut zip = zip::ZipArchive::new(Cursor::new(data))?;
    let mut source = String::new();
    zip.by_name(&spec.member)?.read_to_string(&mut source)?;
    let (output, count) = normalize(name, &source)?;
    ensure!(count == spec.count, "{name}: ожидалось {} записей, получено {count}", spec.count);
    write_file(&Path::new("datasets/processed").join(&spec.output), output.as_bytes())?;
    println!("{name}: {count}");
    Ok(())
}

fn png(path: &Path, pixels: &[u8]) -> Result<()> {
    let mut data = Vec::new();
    let mut encoder = png::Encoder::new(&mut data, 28, 28);
    encoder.set_color(png::ColorType::Grayscale);
    encoder.set_depth(png::BitDepth::Eight);
    encoder.set_compression(png::Compression::Fast);
    encoder.write_header()?.write_image_data(pixels)?;
    if !fs::read(path).is_ok_and(|old| old == data) {
        write_file(path, &data)?;
    }
    Ok(())
}

fn mnist(root: &Path) -> Result<()> {
    let files: BTreeMap<String, (String, u32, u32)> = serde_json::from_str(include_str!("../files.json"))?;
    let processed = root.join("processed/mnist");
    for (name, (hash, magic, count)) in files {
        let url = format!("https://storage.googleapis.com/cvdf-datasets/mnist/{name}.gz");
        let bytes = archive(&root.join(format!("raw/mnist/{name}.gz")), &url, &hash)?;
        let mut data = Vec::new();
        flate2::read::GzDecoder::new(&bytes[..]).read_to_end(&mut data)?;
        ensure!(data.starts_with(&[magic.to_be_bytes(), count.to_be_bytes()].concat()), "Заголовок IDX {name}");
        if magic == 2051 {
            ensure!(
                data.len() == 16 + count as usize * 784 && data[8..16] == [0, 0, 0, 28, 0, 0, 0, 28],
                "Размер изображений {name}"
            );
        } else {
            ensure!(data.len() == 8 + count as usize && data[8..].iter().all(|label| *label < 10), "Метки {name}");
        }
        write_file(&processed.join(name), &data)?;
    }
    for (prefix, split) in [("train", "train"), ("t10k", "test")] {
        let images = fs::read(processed.join(format!("{prefix}-images-idx3-ubyte")))?;
        let labels = fs::read(processed.join(format!("{prefix}-labels-idx1-ubyte")))?;
        let dir = root.join("png/mnist").join(split);
        for (index, (label, pixels)) in labels[8..].iter().zip(images[16..].as_chunks::<784>().0).enumerate() {
            png(&dir.join(format!("{label}/{index:05}.png")), pixels)?;
        }
        println!("{split}: {} PNG", labels.len() - 8);
    }
    Ok(())
}

pub fn prepare(names: &[&str]) -> Result<()> {
    let sources: BTreeMap<String, Source> = serde_json::from_str(include_str!("../datasets.json"))?;
    ensure!(
        !names.is_empty(),
        "cargo datasets all | iris | wine_quality_red | sms_spam | mnist | check-mnist"
    );
    let mut selected = BTreeSet::new();
    for &name in names {
        match name {
            "all" => selected.extend(sources.keys().map(String::as_str)),
            "mnist" | "check-mnist" => {
                selected.insert(name);
            }
            _ if sources.contains_key(name) => {
                selected.insert(name);
            }
            _ => bail!("Неизвестный набор {name}"),
        }
    }
    for name in selected {
        match name {
            "mnist" => mnist(Path::new("datasets"))?,
            "check-mnist" => check::run()?,
            _ => uci(name, &sources[name])?,
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn normalize_records() {
        assert_eq!(
            normalize("iris", "5.0,2.1,3.0,4.2,Iris-setosa\n").unwrap().0.lines().last(),
            Some("5.0,2.1,3.0,4.2,setosa")
        );
        assert_eq!(normalize("sms_spam", "spam\t\"a\tb\"\n").unwrap().0, "is_spam\tmessage\n1\ta b\n");
        assert!(normalize("wine_quality_red", "bad;header").is_err());
    }
}

#[test]
#[ignore = "Проверка всех 70 000 изображений на локальных архивах MNIST"]
fn export_mnist_offline() -> Result<()> {
    let root = tempfile::tempdir()?;
    let raw = Path::new(env!("CARGO_MANIFEST_DIR")).join("../datasets/raw/mnist");
    let copy = root.path().join("raw/mnist");
    fs::create_dir_all(&copy)?;
    for name in serde_json::from_str::<BTreeMap<String, serde_json::Value>>(include_str!("../files.json"))?.keys() {
        let archive = format!("{name}.gz");
        fs::copy(raw.join(&archive), copy.join(archive))?;
    }
    mnist(root.path())?;
    for (split, count) in [("train", 60000), ("test", 10000)] {
        let dir = root.path().join("png/mnist").join(split);
        let mut total = 0;
        for digit in 0..10 {
            total += fs::read_dir(dir.join(digit.to_string()))?.count();
        }
        assert_eq!(total, count);
    }
    Ok(())
}
