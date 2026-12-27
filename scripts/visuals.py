"""Сборка автономных HTML-схем. Формат данных описан в docs/visuals/README.md."""
from html import escape
import json
from pathlib import Path
import re
import sys

from steps import history_html, paths

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "docs/visuals"


def load():
    examples = {}
    chapters = []
    guides = {}
    for line in (ASSETS / "walkthroughs.txt").read_text(encoding="utf-8").splitlines():
        number, start, work, question, answer = line.split("|")
        steps = [start, *work.split("~"), question, answer]
        if int(number) in guides or len(steps) < 5 or any(not item.strip() for item in steps):
            raise ValueError(f"Проверь разбор {number}")
        if "@" not in line or "?" not in question or any(step.count("@") > 1 for step in steps):
            raise ValueError(f"Проверь промежуточные схемы и вопрос {number}")
        guides[int(number)] = steps
    for line in (ASSETS / "examples.txt").read_text(encoding="utf-8").splitlines():
        number, title, first, second, third, note = line.split("|")
        if int(number) in examples:
            raise ValueError(f"Две схемы {number}")
        examples[int(number)] = (title, first, second, third, note, guides[int(number)])
    if examples.keys() != guides.keys():
        raise ValueError("Проверь номера разборов")
    for line in (ASSETS / "order.txt").read_text(encoding="utf-8").splitlines():
        topic, ranges = line.split("|")
        ids = []
        for interval in ranges.split():
            ends = list(map(int, interval.split("-")))
            ids.extend(range(ends[0], ends[-1] + 1))
        chapters.append((topic, ids))
    return examples, chapters


def diagram(index, description):
    caption, data = description.split(":", 1)
    stage = ["Вход", "Преобразование", "Результат"][index]
    parts = [f'<section class="stage"><small>{stage}</small><h2>{escape(caption)}</h2>']
    return parts[0] + grid(data) + '</section>'


def grid(data):
    parts = []
    if data.startswith("#"):
        values = data[1:].split(",")
        maximum = max(map(float, values))
        parts.append('<div class="bars">')
        for label in values:
            height = float(label) / maximum * 100
            parts.append(f'<div><b>{label}</b><i style="height:{height:.3f}%"></i></div>')
    else:
        parts.append('<div class="matrix">')
        rows = [row.split(",") for row in data.split(";")]
        numbers = [abs(float(cell.lstrip("!"))) for row in rows for cell in row
                   if re.fullmatch(r"!?-?\d+(?:\.\d+)?", cell)]
        peak = max(numbers + [0.001])
        for row in rows:
            parts.append('<div class="row">')
            for cell in row:
                label = cell.removeprefix("!")
                if not label:
                    raise ValueError(f"Пустая ячейка {description}")
                kind = 'focus' if cell.startswith('!') else 'cell'
                style = ''
                if kind == 'cell' and re.fullmatch(r"-?\d+(?:\.\d+)?", label):
                    fraction = abs(float(label)) / peak
                    color = '214,97,51' if float(label) < 0 else '34,138,130'
                    style = f' style="background:rgba({color},{0.045 + 0.23 * fraction:.3f})"'
                parts.append(f'<span class="{kind}"{style}>{escape(label)}</span>')
            parts.append('</div>')
    return ''.join(parts) + '</div>'


def render_example(example):
    stages = ''.join(diagram(step, value) for step, value in enumerate(example[1:4]))
    guide = example[5]
    lines = []
    for index, content in enumerate(guide):
        text, _, cells = content.partition("@")
        # До вопроса виден только вход, ответ раскрывает последнюю карточку.
        if index == len(guide) - 1:
            stage, role = 2, "Объяснение"
        elif index == len(guide) - 2:
            stage, role = 1, "Проверь себя"
        else:
            stage, role = 0, "Расчёт" if index else "Вход"
        lines.append(f'<li data-stage="{stage}"><small>{index+1} · {role}</small>'
                     f'<p>{escape(text)}</p>{grid(cells) if cells else ""}</li>')
    return f'''<div class="example">
<div class="tools" hidden>
<button class="back">← Назад</button><button class="step">Дальше →</button>
<button class="all">Все шаги</button><span class="hint" aria-live="polite"></span>
</div>
<div class="walk"><div class="stages">{stages}</div>
<ol class="guide">{''.join(lines)}</ol></div>
<aside>{escape(example[4])}</aside>
</div>'''


def layers(config):
    buttons = []
    for layer in range(config["n_layers"]):
        if layer in (0, 20):
            buttons.append(f'<h3>{"Энкодер" if layer == 0 else "Декодер"}</h3>')
        memory = max((value for value in config["kv_source_layers"] if value <= layer), default=None)
        index = max((value for value in config["index_source_layers"] if value <= layer), default=None)
        mode = "SWA" if memory is None else "Full" if memory == layer else "Reindex" if index == layer else "Reuse"
        info = "Только локальное окно." if memory is None else f"Глобальные KV из слоя {memory}, индексы из слоя {index}."
        if layer in config["engram_layer_ids"]:
            info += " Перед вниманием подключена память Engram."
        buttons.append(f'<button class="{mode}" data-info="Слой {layer}. {info}">{layer}<small>{mode}</small></button>')
    return f'''<section class="experiment"><h2>Карта 40 слоёв</h2>
<p>Выбери слой, чтобы увидеть источники памяти. Локальное окно есть у каждого слоя.</p>
<div class="layers">{''.join(buttons)}</div><output id="detail" aria-live="polite"></output></section>'''


def head(title, prefix):
    return f'''<!doctype html>
<html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} · ML на Rust</title>
<link rel="stylesheet" href="{prefix}style.css"><script defer src="{prefix}ui.js"></script>
<body><main>'''


def render(packages, metadata):
    examples, chapters = load()
    order = [number for _, group in chapters for number in group]
    if sorted(order) != sorted(packages) or set(examples) != set(packages):
        raise ValueError("Номера схем, маршрута и пакетов Cargo должны совпадать без повторов")
    graph = paths(packages, order, metadata)
    config = json.loads((ROOT / packages[264] / "architecture.json").read_text())
    index = [head("Все уроки", ""), f'''<header><strong>ML / RUST</strong><span>{len(order)} урока</span></header>
<h1>От вектора до DeepSeek</h1>
<p>Выбери тему или пройди курс подряд. Номер рядом с названием совпадает с номером пакета Rust.</p>
<label>Поиск по курсу <input type="search" id="search" placeholder="Например, 199 или RoPE"></label>
<p id="noresults" hidden>Ничего не найдено. Попробуй номер урока или другое слово.</p>''']
    outline = ["# Порядок прохождения курса", "",
               "Название ведёт к интерактивной HTML-схеме. [Как открыть её из редактора](README.md). Иди сверху вниз. Номера служат постоянными ID. [Открыть схемы с поиском](docs/visuals/index.html) удобно в локальной копии репозитория.", ""]
    for chapter, (topic, group) in enumerate(chapters, 1):
        index.append(f'<section class="group" id="part{chapter}"><h2>{chapter:02} / {escape(topic)}</h2><div class="links">')
        outline.extend([f'## {chapter:02}. {topic}', ''])
        for number in group:
            title = examples[number][0]
            directory = packages[number]
            position = order.index(number)
            def link(offset):
                if not 0 <= position + offset < len(order):
                    return '<a href="../docs/visuals/index.html">К оглавлению</a>'
                target = order[position + offset]
                direction = "← Назад" if offset < 0 else "Далее →"
                return f'<a href="../{packages[target]}/visual.html">{direction} · {target:03}</a>'

            index.append(f'<a href="../../{directory}/visual.html"><b>{number:03}</b>{escape(title)}</a>')
            outline.append(f'- {number:03} · [{title}]({directory}/visual.html) · [Rust]({directory}/src/main.rs)')
            history = history_html(number, packages, examples, order, graph, render_example)
            extra = ""
            if number in (171, 173, 186, 187, 199):
                extra = '''<section class="experiment"><h2>Как меняется вес второго ключа</h2>
<p>Две оценки до softmax. Первая равна нулю. Значения V равны [2, 0] и [0, 4], как в уроке 199.</p>
<label>Вторая оценка <input id="score" type="range" min="-4" max="4" step="0.001" value="0.707"></label>
<div class="split"><i></i></div><output id="detail"></output></section>'''
            if number in (258, 264):
                extra = layers(config)
            reading = '<a href="README.md">Разбор</a>' if (ROOT / directory / "README.md").exists() else ''
            if 167 <= number <= 178 or 185 <= number <= 201:
                reading = '<a href="../docs/attention.md">Разбор внимания</a>'
            library = '<a href="src/lib.rs">Формула на Rust</a>' if (ROOT / directory / 'src/lib.rs').exists() else ''
            yield ROOT / directory / 'visual.html', head(title, "../docs/visuals/") + f'''
<header><a href="../docs/visuals/index.html#part{chapter}">← Все уроки</a><span>Урок по порядку · {position+1} из {len(order)}</span></header>
<progress max="{len(order)}" value="{position+1}"></progress>
<small>Урок {number:03} / {escape(topic)}</small>
<h1>{escape(title)}</h1>
{render_example(examples[number])}
{extra}
{history}
<footer><code>python3 scripts/lesson.py {number}</code><a href="src/main.rs">Пример на Rust</a>{library}{reading}</footer>
<nav>{link(-1)}{link(1)}</nav></main></body></html>
'''
        index.append('</div></section>')
        outline.append('')
    yield ASSETS / "index.html", '\n'.join(index) + '</main></body></html>\n'
    yield ROOT / "COURSE.md", '\n'.join(outline)


def generate(packages, metadata, check=False):
    for path, content in render(packages, metadata):
        if check:
            if not path.exists() or path.read_text(encoding="utf-8") != content:
                sys.exit(f"Обнови {path.name} командой python3 scripts/visuals.py")
        else:
            path.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    from lesson import catalog, workspace
    metadata = workspace()
    generate(catalog(metadata), metadata, "--check" in sys.argv)
