"""Локальный предпросмотр курса для встроенного браузера VS Code."""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
PORT = 8765
ASSETS = {"/docs/visuals/index.html", "/docs/visuals/style.css",
          "/docs/visuals/ui.js", "/docs/attention.md"}
LESSON = re.compile(r"/l[0-9]{3}-[a-z0-9_-]+/(visual\.html|README\.md|src/(main|lib)\.rs)")
TYPES = {".html": "text/html", ".css": "text/css", ".js": "text/javascript"}


class CourseHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get("Host", "").split(":")[0] not in ("127.0.0.1", "localhost"):
            return self.send_error(403)
        path = urlsplit(self.path).path
        if path == "/":
            self.send_response(302)
            self.send_header("Location", "/docs/visuals/index.html")
            self.end_headers()
            return
        if path not in ASSETS and not LESSON.fullmatch(path):
            return self.send_error(404)
        file = ROOT / path[1:]
        if file.resolve() != file or not file.is_file():
            return self.send_error(404)
        data = file.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", TYPES.get(file.suffix, "text/plain") + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        self.wfile.write(data)


if __name__ == "__main__":
    print("ML Learn starting", flush=True)
    with ThreadingHTTPServer(("127.0.0.1", PORT), CourseHandler) as server:
        print(f"ML Learn ready http://127.0.0.1:{PORT}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
