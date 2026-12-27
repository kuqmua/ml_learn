"""Общие шаги для Markdown и HTML."""
from html import escape
from pathlib import Path


def paths(packages, order, metadata):
    ids = {name: number for number, name in packages.items()}
    code = {ids[item["name"]]: sorted({ids[dep["name"]] for dep in item["dependencies"]
                                      if dep["name"] in ids}, key=order.index)
            for item in metadata if item["name"] in ids}
    ideas = {number: [] for number in order}
    source_file = Path(__file__).resolve().parents[1] / "docs/visuals/concepts.txt"
    for line in source_file.read_text(encoding="utf-8").splitlines():
        number, *sources = map(int, line.split())
        if number not in ideas or ideas[number] or not sources or len(set(sources)) != len(sources):
            raise ValueError(f"Проверь concepts.txt, строка {line}")
        ideas[number] = [item for item in sources if item not in code[number]]
    history = {}
    for number in order:
        previous = set()
        for parent in code[number] + ideas[number]:
            if parent not in history:
                raise ValueError(f"Урок {parent} должен идти до {number}")
            previous.update(history[parent])
            previous.add(parent)
        history[number] = sorted(previous, key=order.index)
    return code, ideas, history


TRACES = [
    ("Два одинаковых вектора", {
        1: "a = b = [3, 4]   a·b = 9 + 16 = 25",
        2: "Длина по осям    3 + 4 = 7",
        3: "Длина каждого    √25 = 5",
        4: "Квадрат расстояния 0² + 0² = 0",
        5: "Расстояние       √0 = 0",
        6: "Косинус          25 / (5 × 5) = 1",
        7: "Итог             a·b = 25, cos = 1, d = 0",
    }),
    ("Второй запрос из урока 199", {
        1: "q = [0,1]   k₀ = [1,0]   k₁ = [0,1]",
        168: "q·k₀ = 0    q·k₁ = 1",
        170: "Оценки / √2 → [0, 0.7071]",
        171: "softmax([0, 0.7071]) → [0.3302, 0.6698]",
        172: "Будущий ключ k₂ закрыт → [0.3302, 0.6698, 0]",
        169: "V₀ = [2,0]   V₁ = [0,4]",
        173: "Взвешенная сумма V → [0.6605, 2.6790]",
        186: "Сдвиг [-0.7071, 0] даёт те же веса",
        187: "Полный проход, строка 1 → [0.6605, 2.6790]",
        199: "Кэш [K₀,V₀] + [K₁,V₁] → [0.6605, 2.6790]",
        255: "При окне 3 обе записи ещё видны",
        258: "Это локальная часть памяти каждого слоя",
        264: "В модели локальное окно вмещает 128 позиций",
    }),
]


def dependency_map(number, history, code, ideas, examples):
    rows = []
    for target in [*history[number], number]:
        sources = code[target] + ideas[target]
        if sources:
            terms = " + ".join(f"{source:03}" for source in sources)
            rows.extend([f"{terms}", f"  └─→ {target:03}  {examples[target][0]}"])
    return "\n".join(rows)


MODEL = """ID [7, 9, 2, 1, 3] → два потока на позицию
  ↓
┌ Повторяем для слоёв 0…39
│ 260  Engram на слоях 1 и 14
│ 256  поворот части запроса
│ 255  локальное окно [2, 1, 3] по ID
│ 257  сжатие пар при ×2, выбор при индексации
│ 258  источники KV и адресов по карте слоёв
│ 259  смешивание потоков после внимания
│ 261  общий эксперт и два из трёх по выбору
│ 259  второе смешивание потоков
└ ↓
Логиты [0.5889, -0.5889, 0.2500] → ID 0

Отдельные проверки на других входах
262  девять патчей → одна позиция
263  черновик [3, 4, 5] → [3, 8]"""


def history_html(number, packages, examples, order, graph, render_example):
    code, ideas, history = graph
    previous = history[number]
    html = []
    for label, parents in (("Код из уроков", code[number]), ("Знакомые идеи", ideas[number])):
        if parents:
            links = [f'<a href="../{packages[item]}/visual.html">{item:03} · {escape(examples[item][0])}</a>'
                     for item in parents]
            html.append(f'<p><strong>{label}</strong> · {" · ".join(links)}</p>')
    def add_diagram(title, data):
        html.append(f'<h2>{title}</h2><pre>{escape(data)}</pre>')

    if number == 264:
        add_diagram("Как работает учебный макет на Rust", MODEL)
    for title, steps in TRACES:
        if number not in steps:
            continue
        selected = [f"{source:03}  {value}" for source, value in steps.items()
                    if source in previous or source == number]
        if len(selected) > 1:
            add_diagram(title, "\n".join(selected))
    if len(previous) >= 2:
        title = "Как связаны шаги"
        data = dependency_map(number, history, code, ideas, examples)
        html.append(f"<details><summary>{title}</summary><pre>{escape(data)}</pre></details>")
    if previous:
        caption = f"Повторить предыдущие уроки ({len(previous)})"
        html.append(f'<details class="review"><summary>{caption}</summary>'
                    '<p>Раскрой нужный шаг. В каждом примере свои входные данные.</p>')
        for source in previous:
            parents = sorted(code[source] + ideas[source], key=order.index)
            origin = " + ".join(f"{item:03}" for item in parents)
            origin = f'<p>{origin} → {source:03}</p>' if parents else ""
            html.append(f'<details class="source" name="review"><summary>{source:03} · {escape(examples[source][0])}</summary>'
                        f'{origin}{render_example(examples[source])}'
                        f'<a href="../{packages[source]}/visual.html">Перейти к уроку {source:03} →</a></details>')
        html.append("</details>")
    return '<div class="history">' + "".join(html) + "</div>" if html else ""
