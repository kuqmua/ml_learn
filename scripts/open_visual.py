"""Открытие HTML из задачи редактора, в том числе из WSL."""
import os
from pathlib import Path
import shutil
import subprocess
import sys
import webbrowser

ROOT = Path(__file__).resolve().parents[1]


def lesson_page(relative_file):
    directory = relative_file.replace("\\", "/").split("/", 1)[0]
    if directory.startswith("l") and directory[1:4].isdigit() and directory[4:5] == "-":
        page = ROOT / directory / "visual.html"
        if page.is_file():
            return page
    return ROOT / "docs/visuals/index.html"


def open_page(page):
    if not page.is_file():
        sys.exit(f"Нет файла {page}. Выполни python3 scripts/visuals.py")
    print(page.as_uri(), flush=True)
    if os.getenv("WSL_DISTRO_NAME") and not os.getenv("BROWSER") and shutil.which("powershell.exe"):
        windows_path = subprocess.check_output(["wslpath", "-w", str(page)], text=True).strip()
        # Передаём путь как данные через stdin, включая пробелы в имени каталога.
        result = subprocess.run(["powershell.exe", "-NoProfile", "-NonInteractive", "-Command",
                                 "$ErrorActionPreference='Stop'; Start-Process -FilePath ([Console]::ReadLine())"],
                                input=windows_path + "\n", text=True)
        if result.returncode == 0:
            return
    if not webbrowser.open(page.as_uri()):
        sys.exit("Открой файл по указанному адресу в браузере.")


if __name__ == "__main__":
    open_page(lesson_page(sys.argv[1] if len(sys.argv) > 1 else ""))
