use anyhow::Result;
use std::{
    env, fs,
    io::Write,
    path::{Path, PathBuf},
    process::{Command, Stdio},
};
use tiny_http::{Header, Method, Response, Server};

fn page(root: &Path, file: &str) -> PathBuf {
    let directory = file.split(['/', '\\']).next().unwrap_or_default();
    if super::lesson_number(directory).is_some() {
        let path = root.join(directory).join("visual.html");
        if path.is_file() {
            return path;
        }
    }
    root.join("docs/visuals/index.html")
}

pub fn open(file: &str) -> Result<()> {
    // YouTube embeds require a real HTTP referrer. Use a private port so
    // opening another lesson does not conflict with an existing preview.
    let server = Server::http("127.0.0.1:0").map_err(anyhow::Error::from_boxed)?;
    let path = page(Path::new(""), file);
    let url = format!("http://{}/{}", server.server_addr(), path.display().to_string().replace('\\', "/"));
    println!("{url}\nОстановить просмотр: Ctrl+C");
    let mut browser = if let Some(program) = env::var_os("BROWSER").filter(|value| !value.is_empty()) {
        Command::new(program).arg(&url).spawn()?
    } else if env::var_os("WSL_DISTRO_NAME").is_some() || cfg!(windows) {
        let mut shell = Command::new("powershell.exe")
            .args([
                "-NoProfile",
                "-NonInteractive",
                "-Command",
                "$ErrorActionPreference='Stop'; Start-Process -FilePath ([Console]::ReadLine())",
            ])
            .stdin(Stdio::piped())
            .spawn()?;
        writeln!(shell.stdin.take().unwrap(), "{url}")?;
        shell
    } else {
        Command::new(if cfg!(target_os = "macos") { "open" } else { "xdg-open" }).arg(&url).spawn()?
    };
    std::thread::spawn(move || {
        if !browser.wait().is_ok_and(|status| status.success()) {
            eprintln!("Открой в браузере: {url}");
        }
    });
    serve_pages(server)
}

fn allowed(path: &str) -> bool {
    if matches!(
        path,
        "docs/visuals/index.html"
            | "docs/visuals/style.css"
            | "docs/visuals/ui.js"
            | "docs/visuals/rust-sources.js"
            | "docs/visuals/videos.js"
            | "docs/attention.md"
            | "lesson-datasets/examples/iris_classification.rs"
            | "lesson-datasets/examples/sms_spam_classification.rs"
            | "lesson-datasets/examples/wine_quality_regression.rs"
    ) {
        return true;
    }
    if let Some(asset) = path.strip_prefix("docs/visuals/lab/") {
        return matches!(asset, "index.html" | "library.html")
            || asset
                .split_once('.')
                .is_some_and(|(name, ext)| !name.is_empty() && name.bytes().all(|c| c.is_ascii_lowercase()) && matches!(ext, "css" | "js"));
    }
    let Some((directory, file)) = path.split_once('/') else { return false };
    super::lesson_number(directory).is_some()
        && directory.bytes().all(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'-' | b'_'))
        && (matches!(file, "visual.html" | "README.md")
            || file
                .strip_prefix("src/")
                .and_then(|name| name.strip_suffix(".rs"))
                .is_some_and(|stem| !stem.is_empty() && stem.bytes().all(|byte| byte.is_ascii_alphanumeric() || byte == b'_')))
}

pub fn serve() -> Result<()> {
    println!("ML Learn starting");
    let server = Server::http("127.0.0.1:8765").map_err(anyhow::Error::from_boxed)?;
    println!("ML Learn ready http://127.0.0.1:8765/");
    serve_pages(server)
}

fn serve_pages(server: Server) -> Result<()> {
    let root = env::current_dir()?.canonicalize()?;
    let address = server.server_addr().to_ip().unwrap();
    let hosts = [address.to_string(), format!("localhost:{}", address.port())];
    for request in server.incoming_requests() {
        let valid_host = request
            .headers()
            .iter()
            .any(|header| header.field.equiv("Host") && hosts.iter().any(|host| host == header.value.as_str()));
        let url = request.url().split('?').next().unwrap_or_default();
        let path = url.strip_prefix('/').unwrap_or_default();
        let file = root.join(path);
        let response = if !valid_host || request.method() != &Method::Get {
            Response::from_string("Forbidden").with_status_code(403)
        } else if url == "/" {
            Response::from_string("")
                .with_status_code(302)
                .with_header(Header::from_bytes("Location", "/docs/visuals/index.html").unwrap())
        } else if allowed(path)
            && file.canonicalize().is_ok_and(|real| real == file)
            && let Ok(data) = fs::read(&file)
        {
            let mime = match file.extension().and_then(|ext| ext.to_str()) {
                Some("html") => "text/html",
                Some("js") => "text/javascript",
                Some("css") => "text/css",
                _ => "text/plain",
            };
            Response::from_data(data)
                .with_header(Header::from_bytes("Content-Type", format!("{mime}; charset=utf-8")).unwrap())
                .with_header(Header::from_bytes("Cache-Control", "no-store").unwrap())
                .with_header(Header::from_bytes("X-Content-Type-Options", "nosniff").unwrap())
        } else {
            Response::from_string("Not found").with_status_code(404)
        };
        if let Err(error) = request.respond(response) {
            eprintln!("{error}");
        }
    }
    Ok(())
}

#[test]
fn preview_routes() {
    assert!(allowed("docs/visuals/videos.js"));
    assert!(allowed("docs/visuals/lab/index.html"));
    assert!(allowed("docs/visuals/lab/reader.js"));
    assert!(!allowed("docs/visuals/lab/../other.js"));
    assert!(!allowed("docs/visuals/lab/browser.cjs"));
    assert!(allowed("docs/visuals/rust-sources.js"));
    assert!(allowed("l253-example/src/model.rs"));
    assert!(!allowed("l253-example/src/../../other.rs"));
    assert!(allowed("l001-example/visual.html"));
    assert!(!allowed("l001-example/../Cargo.toml"));
    assert!(!allowed(".git/config"));
    let root = Path::new("..");
    assert_eq!(page(root, "README.md"), root.join("docs/visuals/index.html"));
}

#[test]
fn editor_routes_both_path_formats_to_the_same_lesson() {
    let root = Path::new("..");
    let directory = "l001-01-multiply-matching-coords-then-add-results";
    for file in [format!("{directory}/src/main.rs"), format!("{directory}\\src\\main.rs")] {
        assert_eq!(page(root, &file), root.join(directory).join("visual.html"));
    }
}
