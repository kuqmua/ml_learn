"""Запуск по номеру и проверка коротких примеров. Только стандартная библиотека."""

import argparse
import json
import os
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
BASIC_LESSONS = range(1, 243)
SHORT_LESSONS = (*BASIC_LESSONS, *range(255, 265))


def cargo(*arguments, **options):
    return subprocess.run(["cargo", *arguments], cwd=ROOT, check=True, **options)


def workspace():
    metadata = cargo("metadata", "--locked", "--no-deps", "--format-version", "1",
                     stdout=subprocess.PIPE)
    return json.loads(metadata.stdout)["packages"]


def catalog(metadata):
    lessons = {}
    for package in metadata:
        name = package["name"]
        match = re.match(r"l(\d{3})-\d{2}-", name)
        if match:
            number = int(match[1])
            if number in lessons:
                sys.exit(f"Номер {number} повторяется в Cargo workspace")
            lessons[number] = name
    return lessons


def exercise(name, practice):
    for line in practice.splitlines():
        if line.startswith("| [") and f"]({name}/)" in line:
            fields = line.split(" | ")
            if len(fields) >= 4 and fields[1].strip():
                return fields[1]
    sys.exit(f"Проверь строку задания {name} в SELF_CHECK.md")


def check_examples(lessons, metadata):
    """cargo test не выполняет main. Запускаем каждый короткий пример отдельно."""
    plan, progress, practice = [
        (ROOT / filename).read_text(encoding="utf-8")
        for filename in ("LEARNING_PLAN.md", "PROGRESS.md", "SELF_CHECK.md")
    ]
    if sorted(lessons) != list(range(1, len(lessons) + 1)) or len(lessons) < 264:
        sys.exit("Проверь последовательность номеров уроков")
    for number, name in lessons.items():
        link = f"]({name}/"
        if name not in plan or sum(link in row for row in progress.splitlines() if row.startswith("- [")) != 1 or link not in practice:
            sys.exit(f"Проверь план, прогресс и самопроверку для {name}")
        if number in BASIC_LESSONS:
            exercise(name, practice)
            if not (ROOT / name / "tests/self_check.rs").is_file():
                sys.exit(f"Отсутствует самопроверка в {name}")

    from visuals import generate
    for asset in ("style.css", "ui.js"):
        if not (ROOT / "docs/visuals" / asset).is_file():
            sys.exit(f"Отсутствует {asset}")
    generate(lessons, metadata, check=True)
    packages = [lessons[number] for number in SHORT_LESSONS]
    selection = [argument for name in packages for argument in ("-p", name)]
    build = cargo("build", "--locked", "--bins", "--message-format=json-render-diagnostics",
                  *selection, stdout=subprocess.PIPE)
    binaries = {}
    for line in build.stdout.splitlines():
        event = json.loads(line)
        if event.get("executable"):
            binaries[event["target"]["name"]] = event["executable"]
    for name in packages:
        result = subprocess.run([binaries[name]], cwd=ROOT, stdout=subprocess.PIPE,
                                stderr=subprocess.PIPE, stdin=subprocess.DEVNULL, timeout=30)
        if result.returncode or not result.stdout.strip():
            sys.stderr.buffer.write(result.stderr)
            sys.exit(f"{name} завершился с ошибкой или без вывода")
    print(f"Проверена навигация для {len(lessons)} уроков, выполнено примеров {len(packages)}.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("number", nargs="?", type=int, help="номер урока, например 199")
    mode.add_argument("--check", action="store_true", help="проверить схемы и запустить 001–242 и 255–264")
    parser.add_argument("--visual", action="store_true", help="открыть локальную схему в браузере")
    parser.add_argument("--quiz", action="store_true", help="ответить на вопрос в терминале")
    parser.add_argument("--release", action="store_true", help="собрать с оптимизацией")
    args = parser.parse_args()
    if args.visual and (args.quiz or args.release or args.check):
        parser.error("--visual используется только с номером урока")
    metadata = workspace()
    lessons = catalog(metadata)
    if args.check:
        if args.release or args.quiz:
            parser.error("--release или --quiz относится к запуску отдельного урока")
        check_examples(lessons, metadata)
        return
    if args.number not in lessons:
        parser.error(f"Выбери урок от 1 до {max(lessons)}")
    name = lessons[args.number]
    visual = ROOT / name / "visual.html"
    if args.visual:
        from open_visual import open_page
        open_page(visual)
        return
    if args.quiz:
        if args.release:
            parser.error("Для --quiz убери --release")
        test = ROOT / name / "tests/self_check.rs"
        if not test.exists() or "quiz::check_choice" not in test.read_text(encoding="utf-8"):
            parser.error(f"Урок {args.number} содержит самостоятельное задание. Открой SELF_CHECK.md и {test.relative_to(ROOT) if test.exists() else name + '/README.md'}")
        cargo("test", "--quiet", "--locked", "-p", name, "--test", "self_check",
              "--", "--ignored", "--nocapture", env={**os.environ, "ML_LEARN_QUIZ": "1"})
        return
    print(f"Схема → {name}/visual.html", flush=True)
    print(f"Код урока → {name}/src/main.rs", flush=True)
    if args.number in BASIC_LESSONS:
        practice = (ROOT / "SELF_CHECK.md").read_text(encoding="utf-8")
        print("Задание →", exercise(name, practice), flush=True)
    else:
        print(f"Условия запуска → {name}/README.md", flush=True)
    flags = ["--release"] if args.release else []
    cargo("run", "--locked", "--quiet", *flags, "-p", name)


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as error:
        sys.exit(error.returncode)
