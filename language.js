const $ = (id) => document.getElementById(id);
const messages = {
  sections: ["Усі розділи", "Wszystkie działy"],
  base: ["Основний", "Podstawowy"],
  series: ["Серія", "Seria"],
  goal: ["Денну мету досягнуто ✓", "Cel osiągnięty ✓"],
  tagline: ["ПОЛЬСЬКА ЩОДНЯ · A2–B1", "POLSKI NA CO DZIEŃ · A2–B1"],
  subtitle: [
    `Карток — ${cards.length} · Завдань — ${exercises.length}`,
    `Fiszki — ${cards.length} · Zadania — ${exercises.length}`,
  ],
  todayLabel: ["Сьогодні", "Dzisiaj"],
  masterLabel: ["Засвоєно*", "Opanowane*"],
  dueLabel: ["До повторення", "Do powtórki"],
  mix: ["Змішаний", "Mieszany"],
  write: ["Письмовий переклад", "Tłumaczenie pisemne"],
  due: ["На сьогодні", "Na dziś"],
  all: ["Усі картки", "Wszystkie fiszki"],
  hard: ["Складні", "Trudne"],
  words: ["Слова", "Słowa"],
  phrases: ["Фрази", "Zwroty"],
  sent: ["Речення", "Zdania"],
  modeLabel: ["Режим", "Tryb"],
  filterLabel: ["Колода", "Zestaw"],
  placeholder: ["Напиши польською", "Napisz po polsku"],
  check: ["Перевірити", "Sprawdź"],
  bad: ["Повторити", "Powtórz"],
  good: ["Знаю ✓", "Umiem ✓"],
  shuffle: ["Перемішати", "Wymieszaj"],
  export: ["Експорт прогресу", "Eksport postępów"],
  import: ["Імпорт", "Import"],
  foot: [
    "* Засвоєно після трьох успішних повторень поспіль. Прогрес зберігається в браузері. Експортуй резервну копію. Озвучення залежить від голосів на пристрої. Інтервали повторення — 1, 3, 7, 14 і 30 днів.",
    "* Opanowane: 3 poprawne powtórki z rzędu. Postępy są zapisywane w przeglądarce. Wyeksportuj kopię zapasową. Wymowa zależy od głosów dostępnych na urządzeniu. Odstępy: 1, 3, 7, 14 i 30 dni.",
  ],
  importStorage: [
    "Не вдалося зберегти імпорт. Перевір вільне місце й повтори спробу.",
    "Nie udało się zapisać importu. Sprawdź wolne miejsce i spróbuj ponownie.",
  ],
  storage: [
    "Сховище недоступне. Експортуй прогрес.",
    "Pamięć lokalna jest niedostępna. Wyeksportuj postępy.",
  ],
  empty: ["Колоду пройдено!", "Zestaw ukończony!"],
  choose: ["Вибери іншу колоду", "Wybierz inny zestaw"],
  rate: ["Оціни відповідь", "Oceń odpowiedź"],
  reveal: [
    "Натисни, щоб побачити відповідь",
    "Kliknij, aby zobaczyć odpowiedź",
  ],
  match: ["Збігається ✓", "Poprawnie ✓"],
  compare: [
    "Порівняй зі зразком. Можливі й інші правильні відповіді.",
    "Porównaj z odpowiedzią wzorcową. Inny poprawny wariant również jest możliwy.",
  ],
  noSpeech: ["Озвучення недоступне", "Odtwarzanie wymowy jest niedostępne"],
  replace: ["Замінити поточний прогрес?", "Zastąpić obecne postępy?"],
  invalid: ["Неправильний файл прогресу", "Nieprawidłowy plik postępów"],
  prevLabel: ["Попередня картка", "Poprzednia fiszka"],
  nextLabel: ["Наступна картка", "Następna fiszka"],
  speakLabel: ["Озвучити польською", "Odtwórz wymowę po polsku"],
  progressLabel: ["Відповіді в серії", "Odpowiedzi w serii"],
};
let locale = "uk";
try {
  if (localStorage.getItem("polish-lab-language") === "pl") locale = "pl";
} catch {}
const t = (k) => messages[k][locale === "pl" ? 1 : 0];
function setLanguage(next) {
  const old = locale;
  const oldMessage = $("message").textContent;
  locale = next;
  document.documentElement.lang = locale;
  try {
    localStorage.setItem("polish-lab-language", locale);
  } catch {}
  for (const k of [
    "sections",
    "tagline",
    "subtitle",
    "todayLabel",
    "masterLabel",
    "dueLabel",
    "check",
    "bad",
    "good",
    "shuffle",
    "export",
    "import",
    "foot",
  ])
    $(k).textContent = t(k);
  for (const k of [
    "mix",
    "write",
    "due",
    "all",
    "hard",
    "words",
    "phrases",
    "sent",
  ])
    document.querySelector(
      '#mode option[value="' + k + '"], #filter option[value="' + k + '"]',
    ).textContent = t(k);
  $("mode").setAttribute("aria-label", t("modeLabel"));
  $("filter").setAttribute("aria-label", t("filterLabel"));
  $("typed").placeholder = t("placeholder");
  $("typed").setAttribute("aria-label", t("placeholder"));
  for (const k of ["prev", "next", "speak", "progress"])
    $(k).setAttribute("aria-label", t(k + "Label"));
  for (const l of ["uk", "pl"])
    $("lang-" + l).setAttribute("aria-pressed", String(locale === l));
  $("section").setAttribute("aria-label", t("sections"));
  $("section").options[1].textContent = t("base");
  const translation = locale === "pl" ? "Tłumaczenie" : "Переклад";
  $("mode").querySelector('[value="pl"]').textContent = "PL → " + translation;
  $("mode").querySelector('[value="en"]').textContent = translation + " → PL";
  sections.forEach((name, index) => {
    if (name)
      $("section").options[index + 1].textContent = sectionLabel(name, locale);
  });
  translatePage();
  renderLessonLinks();
  renderTopics();
  render();
  for (const k of ["storage", "match", "compare"])
    if (oldMessage === messages[k][old === "pl" ? 1 : 0])
      $("message").textContent = t(k);
}

function renderLessonLinks() {
  const container = $("lessons");
  container.replaceChildren();
  for (const lesson of [...lessons].reverse()) {
    const count = cards.filter(
      (card) => card.section === lesson.section,
    ).length;
    if (!count) continue;
    const title = document.createElement("h2");
    title.textContent = lesson[locale];
    const row = document.createElement("div");
    row.className = "lessonLinks";
    const link = document.createElement("a");
    link.href = "?lesson=" + lesson.key;
    link.textContent = label("Слова й фрази", "Słowa i zwroty") + " · " + count;
    const practice = document.createElement("a");
    practice.href = link.getAttribute("href") + "&practice";
    practice.textContent =
      label("Переклад речень", "Tłumaczenie zdań") +
      " · " +
      exercises.filter((item) => item.section === lesson.section).length;
    row.append(link, practice);
    container.append(title, row);
    const countTiles = exercises.filter(
      (item) => item.section === lesson.section && WordBlocks[item.polish],
    ).length;
    if (countTiles) {
      const tiles = document.createElement("a");
      tiles.href = practice.getAttribute("href") + "&blocks";
      tiles.className = "action tileLink";
      tiles.textContent =
        label("Скласти речення", "Ułóż zdania") + " · " + countTiles;
      container.append(tiles);
      if (lesson.key === "2026-12-15") {
        const story = document.createElement("a");
        const saved = readJourney();
        story.href =
          saved && saved.scene?.phase !== "complete"
            ? "?story=resume"
            : "?story=5";
        story.className = "action good";
        story.textContent =
          label("Пригода з Піком", "Przygoda z Pikiem") + " →";
        container.append(story);
      }
    }
  }
}
