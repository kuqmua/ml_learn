"""Проверки повторного использования схем. Запуск через python3 scripts/test_visuals.py."""
import math
import unittest
from unittest.mock import patch

from steps import paths, history_html
from visuals import load, render_example
from open_visual import ROOT, lesson_page


class VisualsTest(unittest.TestCase):
    packages = {1: "first", 2: "left", 3: "right", 4: "both"}

    def graph(self, concepts):
        metadata = [
            {"name": name, "dependencies": [{"name": source} for source in sources]}
            for name, sources in (("first", []), ("left", ["first"]),
                                  ("right", []), ("both", ["right", "left"]))
        ]
        with patch("steps.Path.read_text", return_value=concepts):
            return paths(self.packages, [1, 2, 3, 4], metadata)

    def test_shared_step_is_rendered_once_in_course_order(self):
        graph = self.graph("3 1")
        self.assertEqual(graph[2][4], [1, 2, 3])
        examples = {number: (name, f"Начало:{number}", "Удвоение:×2", f"Ответ:{2*number}", "", ["Вход", "Шаг", "Шаг", "Вопрос", "Ответ"])
                    for number, name in self.packages.items()}
        html = history_html(4, self.packages, examples, [1, 2, 3, 4], graph, render_example)
        for source in (1, 2, 3):
            self.assertEqual(html.count(render_example(examples[source])), 1)

    def test_every_example_has_a_question_before_its_answer(self):
        examples, _ = load()
        for number, example in examples.items():
            with self.subTest(lesson=number):
                html = render_example(example)
                self.assertIn('data-stage="1"', html)
                self.assertIn('data-stage="2"', html)
                self.assertLess(html.index("Проверь себя"), html.index("Объяснение"))
                self.assertIn("@", "".join(example[5][:-2]))

    def test_worked_values(self):
        examples, _ = load()
        products = [sum(weight * value for weight, value in zip(row, [5, 6]))
                    for row in ([1, 2], [3, 4])]
        self.assertEqual(examples[10][3].split(":")[1], ";".join(map(str, products)))
        second_weight = 1 / (1 + math.exp(-1 / math.sqrt(2)))
        context = f"{2 * (1 - second_weight):.4f},{4 * second_weight:.4f}"
        self.assertEqual(examples[199][3].count(context), 2)
        first_expert = 1 / (1 + math.exp(-0.6))
        mixed = first_expert * 0.8 + (1 - first_expert) * 1.6
        self.assertIn(f"{mixed:.4f}", examples[200][3])

    def test_editor_paths(self):
        for page in ROOT.glob("l*/visual.html"):
            for name in ("src/main.rs", "tests/self_check.rs", "Cargo.toml"):
                relative = f"{page.parent.name}/{name}"
                self.assertEqual(lesson_page(relative), page)
                self.assertEqual(lesson_page(relative.replace("/", "\\")), page)
        self.assertEqual(lesson_page("README.md"), ROOT / "docs/visuals/index.html")

    def test_later_source_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "4 должен идти до 3"):
            self.graph("3 4")


if __name__ == "__main__":
    unittest.main()
