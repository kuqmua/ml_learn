"use strict";
const find = selector => document.querySelector(selector);
const search = find("#search");
if (search) {
  // VS Code передаёт путь активного файла относительно корня проекта.
  const path = new URLSearchParams(location.search).get("lesson") || "";
  const folder = path.replaceAll("\\", "/").split("/")[0];
  const lesson = [...document.querySelectorAll(".links a")].find(
    link => link.getAttribute("href") === "../../" + folder + "/visual.html"
  );
  if (lesson) location.replace(lesson.href);

  search.addEventListener("input", () => {
    const normalize = text => text.toLowerCase().replace(/[\s-]+/g, "");
    const term = normalize(search.value);
    let matches = 0;
    for (const group of document.querySelectorAll(".group")) {
      const sectionMatches = normalize(group.querySelector("h2").textContent).includes(term);
      const links = [...group.querySelectorAll("a")];
      for (const link of links) {
        link.hidden = !sectionMatches && !normalize(link.textContent).includes(term);
        if (!link.hidden) matches++;
      }
      group.hidden = links.every(link => link.hidden);
    }
    find("#noresults").hidden = matches !== 0;
  });
}
for (const example of document.querySelectorAll(".example")) {
  const back = example.querySelector(".back");
  const next = example.querySelector(".step");
  const all = example.querySelector(".all");
  const hint = example.querySelector(".hint");
  const cards = [...example.querySelectorAll(".stage")];
  const steps = [...example.querySelectorAll(".guide li")];
  const last = steps.length - 1;
  // В режиме разбора ближайший пройденный шаг расположен сразу под текущим.
  steps.forEach((step, position) => step.style.setProperty("--order", last - position));
  let index = 0;
  let overview = false;
  function show() {
    const current = steps[index];
    example.classList.toggle("guided", !overview);
    steps.forEach((step, position) => {
      step.hidden = !overview && position > index;
      step.classList.toggle("active", !overview && position === index);
    });
    cards.forEach((card, position) => {
      card.hidden = !overview && position > Number(current.dataset.stage);
      card.classList.toggle("active", !overview && position === Number(current.dataset.stage));
    });
    example.querySelector("aside").hidden = !overview && index < last;
    current.setAttribute("aria-current", overview ? "false" : "step");
    for (const step of steps) if (step !== current) step.removeAttribute("aria-current");
    next.hidden = back.hidden = overview;
    back.disabled = index === 0;
    all.textContent = overview ? "По шагам" : "Все шаги";
    next.textContent = index === last ? "Сначала ↺" : index === last-1 ? "Проверить ответ" : "Дальше →";
    hint.textContent = overview ? "Показан весь разбор" : "Шаг " + (index + 1) + " из " + steps.length;
  }
  example.querySelector(".tools").hidden = false;
  next.onclick = () => { index = (index + 1) % steps.length; show(); };
  back.onclick = () => { index = Math.max(0, index - 1); show(); };
  all.onclick = () => { overview = !overview; show(); };
  show();
}
const score = find("#score");
if (score) {
  score.oninput = () => {
    const weight = 1 / (1 + Math.exp(-Number(score.value)));
    find(".split i").style.width = (100 * (1 - weight)) + "%";
    find("#detail").textContent = "Оценка " + score.value + " → веса [" + (1-weight).toFixed(3) + ", " + weight.toFixed(3) +
      "] → контекст [" + (2*(1-weight)).toFixed(3) + ", " + (4*weight).toFixed(3) + "]";
  };
  score.oninput();
}
const layers = document.querySelectorAll(".layers button");
for (const layer of layers) {
  layer.onclick = () => {
    for (const candidate of layers) candidate.setAttribute("aria-pressed", String(layer === candidate));
    find("#detail").textContent = layer.dataset.info;
  };
}
if (layers.length) layers[20].click();
