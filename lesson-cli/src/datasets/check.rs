//! Маленький воспроизводимый набор для проверки обучения без изменений в исходных данных.
use super::png;
use crate::{cargo, catalog};
use anyhow::{Context, Result, ensure};
use std::{collections::BTreeMap, fs, path::Path, process::Stdio};

fn samples(root: &Path) -> Result<()> {
    for (split, count) in [("train", 7), ("test", 2)] {
        for digit in 0..10 {
            for sample in 0..count {
                let pixels: Vec<_> = (0..784)
                    .map(|index| {
                        let (x, y) = (index % 28, index / 28);
                        if x / 3 == digit % 9 || y / 3 == digit % 9 {
                            (x * 13 + y * 7 + digit * 23 + sample * 11) as u8
                        } else {
                            ((x + y + sample) % 17) as u8
                        }
                    })
                    .collect();
                png(&root.join(format!("datasets/png/mnist/{split}/{digit}/{sample:02}.png")), &pixels)?;
            }
        }
    }
    Ok(())
}

fn verify(number: usize, output: &str, expected: &[f64]) -> Result<()> {
    let metrics: Vec<_> = output
        .lines()
        .filter(|line| line.starts_with("epoch=") || line.starts_with("selected_epoch="))
        .collect();
    ensure!(
        metrics.len() == 4 && metrics[3].starts_with("selected_epoch=2; test=20 ") && output.lines().any(|line| line.starts_with("train=50, validation=20;")),
        "{number}: проверь разбиение и выбор эпохи"
    );
    let values = metrics
        .iter()
        .flat_map(|line| line.split_whitespace())
        .filter_map(|field| field.split_once('='))
        .filter(|(key, _)| matches!(*key, "train_loss" | "validation_loss" | "validation_accuracy" | "loss" | "accuracy"))
        .map(|(_, value)| value.trim_end_matches(';').parse::<f64>())
        .collect::<std::result::Result<Vec<_>, _>>()?;
    ensure!(
        values.len() == expected.len() && values.iter().zip(expected).all(|(value, target)| (value - target).abs() <= 0.0001),
        "{number}: метрики {values:?} отличаются от {expected:?}"
    );
    let rows = output
        .lines()
        .filter(|line| line.starts_with('['))
        .map(serde_json::from_str::<[u32; 10]>)
        .collect::<std::result::Result<Vec<_>, _>>()?;
    let mut confusion = [[0; 10]; 10];
    for (digit, row) in confusion.iter_mut().enumerate() {
        row[digit] = 2;
    }
    if number == 244 {
        confusion[2] = confusion[0];
        confusion[9] = confusion[0];
    }
    if number == 246 {
        confusion[9][0] = 1;
        confusion[9][9] = 1;
    }
    ensure!(rows == confusion, "{number}: матрица ошибок {rows:?}");
    Ok(())
}

pub(super) fn run() -> Result<()> {
    let reference: BTreeMap<usize, Vec<f64>> = serde_json::from_str(include_str!("../../expected.json"))?;
    let packages = catalog()?;
    let temporary = tempfile::tempdir()?;
    let root = temporary.path();
    samples(root)?;
    fs::create_dir_all(root.join("mnist-data/src"))?;
    for path in [
        "mnist-data/Cargo.toml",
        "mnist-data/src/lib.rs",
        "mnist-data/src/numeric_types.rs",
        "Cargo.lock",
    ] {
        fs::copy(path, root.join(path))?;
    }
    let png_dependency = fs::read_to_string("Cargo.toml")?
        .lines()
        .find(|line| line.starts_with("png = "))
        .context("Нет версии png")?
        .to_owned();
    fs::write(
        root.join("Cargo.toml"),
        format!(
            r#"[workspace]
resolver="3"
members=["mnist-data","l24*"]
[workspace.dependencies]
mnist_data={{path="mnist-data"}}
{png_dependency}
[profile.dev]
opt-level=2
"#
        ),
    )?;
    for number in reference.keys() {
        let name = &packages[number].name;
        fs::create_dir_all(root.join(name).join("src"))?;
        fs::copy(Path::new(name).join("Cargo.toml"), root.join(name).join("Cargo.toml"))?;
        let source = fs::read_to_string(Path::new(name).join("src/main.rs"))?;
        let mut edits = [0, 0];
        let mut copy = String::new();
        for line in source.lines() {
            let mut line = line.to_string();
            for (index, key, value) in [(0, "epochs", 2), (0, "epoch_count", 2), (1, "batch_size", 7)] {
                let prefix = format!("let {key}: usize = ");
                if let Some(old) = line.trim().strip_prefix(&prefix).and_then(|value| value.strip_suffix(';')) {
                    old.parse::<usize>()?;
                    line = format!("{prefix}{value};");
                    edits[index] += 1;
                }
            }
            copy.push_str(&line);
            copy.push('\n');
        }
        ensure!(edits == [1, 1], "Проверь параметры {name}");
        fs::write(root.join(name).join("src/main.rs"), copy)?;
    }
    for (number, expected) in reference {
        let output = cargo()
            .current_dir(root)
            .args(["run", "--offline", "--quiet", "-p", &packages[&number].name])
            .stderr(Stdio::inherit())
            .output()?;
        ensure!(output.status.success(), "Ошибка запуска {number}");
        verify(number, std::str::from_utf8(&output.stdout)?, &expected)?;
        println!("{number}: метрики и матрица ошибок совпадают");
    }
    Ok(())
}
