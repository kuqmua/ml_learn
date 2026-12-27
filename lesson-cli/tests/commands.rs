use std::{fs, process::Command};

fn tool() -> Command {
    Command::new(env!("CARGO_BIN_EXE_lesson-cli"))
}

#[test]
fn course_is_current_and_includes_shared_examples_once() {
    assert!(tool().args(["--generate", "--check"]).status().unwrap().success());
    let pages: Vec<_> = fs::read_dir("..")
        .unwrap()
        .flatten()
        .map(|dir| dir.path().join("visual.html"))
        .filter(|path| path.is_file())
        .collect();
    assert!(pages.len() >= 264);
    let cache = pages
        .iter()
        .find(|p| p.parent().unwrap().file_name().unwrap().to_string_lossy().starts_with("l199-"))
        .unwrap();
    let html = fs::read_to_string(cache).unwrap();
    for number in [1, 173, 187] {
        assert_eq!(html.matches(&format!("<summary>{number:03} · ")).count(), 1);
    }
    assert!(html.contains("cargo lesson 199"));
}

#[test]
fn invalid_options_do_not_start_a_lesson() {
    for args in [vec!["0"], vec!["--check", "--quiz"], vec!["199", "--visual", "--release"]] {
        assert!(!tool().args(args).output().unwrap().status.success());
    }
}
