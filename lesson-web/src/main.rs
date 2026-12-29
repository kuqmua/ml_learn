use std::{
    env,
    error::Error,
    fs,
    io::Write,
    path::Path,
    process::{Command, Stdio},
};
use tiny_http::{Header, Method, Response, Server};

const ADDRESS: &str = "127.0.0.1:8765";

fn open_browser(url: String) -> std::io::Result<()> {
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
    Ok(())
}

fn allowed(path: &str) -> bool {
    if matches!(
        path,
        "docs/visuals/index.html"
            | "docs/visuals/lab/index.html"
            | "docs/visuals/lab/library.html"
            | "docs/visuals/rust-sources.js"
            | "docs/visuals/videos.js"
            | "docs/attention.md"
            | "lesson-datasets/examples/iris_classification.rs"
            | "lesson-datasets/examples/sms_spam_classification.rs"
            | "lesson-datasets/examples/wine_quality_regression.rs"
    ) {
        return true;
    }
    if let Some(asset) = path.strip_prefix("docs/visuals/lab/").or_else(|| path.strip_prefix("docs/visuals/components/")) {
        return asset
            .split_once('.')
            .is_some_and(|(name, ext)| !name.is_empty() && name.bytes().all(|c| c.is_ascii_lowercase()) && matches!(ext, "css" | "js"));
    }
    let Some((directory, file)) = path.split_once('/') else { return false };
    matches!(directory.as_bytes(), [b'l', b'0'..=b'9', b'0'..=b'9', b'0'..=b'9', b'-', ..])
        && directory.bytes().all(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'-' | b'_'))
        && (matches!(file, "visual.html" | "README.md")
            || file
                .strip_prefix("src/")
                .and_then(|name| name.strip_suffix(".rs"))
                .is_some_and(|stem| !stem.is_empty() && stem.bytes().all(|byte| byte.is_ascii_alphanumeric() || byte == b'_')))
}

fn main() -> Result<(), Box<dyn Error + Send + Sync>> {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).parent().unwrap().canonicalize()?;
    println!("ML Learn starting");
    let server = Server::http(ADDRESS)?;
    let url = format!("http://{ADDRESS}/");
    println!("ML Learn ready {url}\nОстановить сервер: Ctrl+C");
    // VS Code opens its own integrated browser after the ready message.
    if env::var_os("ML_LEARN_NO_BROWSER").is_none()
        && let Err(error) = open_browser(url)
    {
        eprintln!("Открой http://{ADDRESS}/ в браузере ({error})");
    }
    // The browser can pause a large source bundle while it waits for CSS.
    // Serve those parallel asset requests independently.
    std::thread::scope(|scope| {
        for _ in 0..6 {
            scope.spawn(|| serve(&server, &root));
        }
    });
    Ok(())
}

fn serve(server: &Server, root: &Path) {
    for request in server.incoming_requests() {
        let valid_host = request
            .headers()
            .iter()
            .any(|header| header.field.equiv("Host") && matches!(header.value.as_str(), ADDRESS | "localhost:8765"));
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
}

#[test]
fn preview_routes() {
    assert!(allowed("docs/visuals/videos.js"));
    assert!(allowed("docs/visuals/lab/index.html"));
    assert!(allowed("docs/visuals/components/reader.js"));
    assert!(allowed("docs/visuals/components/style.css"));
    assert!(!allowed("docs/visuals/components/../other.js"));
    assert!(!allowed("docs/visuals/lab/../other.js"));
    assert!(!allowed("docs/visuals/lab/browser.cjs"));
    assert!(allowed("docs/visuals/rust-sources.js"));
    assert!(allowed("l253-example/src/model.rs"));
    assert!(!allowed("l253-example/src/../../other.rs"));
    assert!(allowed("l001-example/visual.html"));
    assert!(!allowed("l001-example/../Cargo.toml"));
    assert!(!allowed(".git/config"));
    assert!(!allowed("other/visual.html"));
}
