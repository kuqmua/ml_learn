//! Для автора урока. Получаем независимый эталон официальными утилитами SentencePiece.
use std::{
    env, fs,
    io::{self, Write},
    path::Path,
    process::{Command, Stdio},
};

fn convert(tool: &str, flag: &str, lines: &str) -> io::Result<String> {
    let mut child = Command::new(tool)
        .args(["--model=toy.model", flag])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .spawn()?;
    child.stdin.take().unwrap().write_all(lines.as_bytes())?;
    let result = child.wait_with_output()?;
    if !result.status.success() {
        return Err(io::Error::other(tool.to_owned()));
    }
    String::from_utf8(result.stdout).map_err(io::Error::other)
}

fn main() -> io::Result<()> {
    let data = Path::new(env!("CARGO_MANIFEST_DIR")).join("data");
    let destination = env::args_os().nth(1).map_or_else(|| data.clone(), Into::into);
    fs::create_dir_all(&destination)?;
    env::set_current_dir(destination)?;
    let status = Command::new("spm_train")
        .arg(format!("--input={}", data.join("corpus.txt").display()))
        .args([
            "--model_prefix=toy",
            "--model_type=unigram",
            "--vocab_size=64",
            "--hard_vocab_limit=false",
            "--character_coverage=1.0",
            "--num_threads=1",
            "--shuffle_input_sentence=false",
            "--normalization_rule_name=nmt_nfkc",
        ])
        .status()?;
    if !status.success() {
        return Err(io::Error::other("spm_train"));
    }
    let input = "banana\nПривет мир\n  banana   banana  \nＢＡＮＡＮＡ\n🦀\n\n";
    let token_indices = convert("spm_encode", "--output_format=token_index", input)?;
    let decoded = convert("spm_decode", "--input_format=token_index", &token_indices)?;
    if input.lines().count() != token_indices.lines().count() || input.lines().count() != decoded.lines().count() {
        return Err(io::Error::other("SentencePiece вернул неверное число строк"));
    }
    let mut reference = String::new();
    for ((text, token_indices), decoded) in input.lines().zip(token_indices.lines()).zip(decoded.lines()) {
        reference.push_str(&format!("{text}\t{}\t{decoded}\n", token_indices.replace(' ', ",")));
    }
    fs::write("reference.tsv", reference)
}
