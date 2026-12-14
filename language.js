const $ = (id) => document.getElementById(id);
const messages = {
  sections: ["Все разделы", "Wszystkie działy"],
  base: ["Основной", "Podstawowy"],
  series: ["Серия", "Seria"],
  goal: ["Цель дня достигнута ✓", "Cel osiągnięty ✓"],
  tagline: [
    "PERSONAL LANGUAGE STUDIO · A2–B1",
    "OSOBISTE STUDIO JĘZYKOWE · A2–B1",
  ],
  subtitle: [
    `Карточек — ${cards.length} · Active recall`,
    `Liczba fiszek — ${cards.length} · Aktywne przypominanie`,
  ],
  todayLabel: ["Сегодня", "Dzisiaj"],
  masterLabel: ["Освоено*", "Opanowane*"],
  dueLabel: ["К повторению", "Do powtórki"],
  mix: ["Смешанный", "Mieszany"],
  write: ["Письменный перевод", "Tłumaczenie pisemne"],
  due: ["На сегодня", "Na dziś"],
  all: ["Все карточки", "Wszystkie fiszki"],
  hard: ["Сложные", "Trudne"],
  sent: ["Предложения", "Zdania"],
  modeLabel: ["Режим", "Tryb"],
  filterLabel: ["Колода", "Zestaw"],
  placeholder: ["Напиши по-польски", "Napisz po polsku"],
  check: ["Проверить", "Sprawdź"],
  bad: ["Повторить", "Powtórz"],
  good: ["Знаю ✓", "Umiem ✓"],
  shuffle: ["Перемешать", "Wymieszaj"],
  export: ["Экспорт прогресса", "Eksport postępów"],
  import: ["Импорт", "Import"],
  foot: [
    "* Освоено: 3 успешных повторения подряд. Прогресс хранится в браузере, экспортируй резервную копию. Озвучка зависит от голосов устройства. Интервалы: 1, 3, 7, 14, 30 дней.",
    "* Opanowane: 3 poprawne powtórki z rzędu. Postępy są zapisywane w przeglądarce. Wyeksportuj kopię zapasową. Wymowa zależy od głosów dostępnych na urządzeniu. Odstępy: 1, 3, 7, 14 i 30 dni.",
  ],
  storage: [
    "Хранилище недоступно, экспортируй прогресс.",
    "Pamięć lokalna jest niedostępna. Wyeksportuj postępy.",
  ],
  empty: ["Колода пройдена!", "Zestaw ukończony!"],
  choose: ["Выбери другую колоду", "Wybierz inny zestaw"],
  rate: ["Оцени ответ", "Oceń odpowiedź"],
  reveal: ["Нажми для ответа", "Kliknij, aby zobaczyć odpowiedź"],
  match: ["Совпадает ✓", "Poprawnie ✓"],
  compare: [
    "Сравни с эталоном. Другой правильный вариант тоже возможен.",
    "Porównaj z odpowiedzią wzorcową. Inny poprawny wariant również jest możliwy.",
  ],
  noSpeech: ["Озвучка недоступна", "Odtwarzanie wymowy jest niedostępne"],
  replace: ["Заменить текущий прогресс?", "Zastąpić obecne postępy?"],
  invalid: ["Неверный файл прогресса", "Nieprawidłowy plik postępów"],
  prevLabel: ["Предыдущая карточка", "Poprzednia fiszka"],
  nextLabel: ["Следующая карточка", "Następna fiszka"],
  speakLabel: ["Произнести по-польски", "Odtwórz wymowę po polsku"],
  progressLabel: ["Ответы в серии", "Odpowiedzi w serii"],
};
let locale = "ru";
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
  for (const k of ["mix", "write", "due", "all", "hard", "sent"])
    document.querySelector(
      '#mode option[value="' + k + '"], #filter option[value="' + k + '"]',
    ).textContent = t(k);
  $("mode").setAttribute("aria-label", t("modeLabel"));
  $("filter").setAttribute("aria-label", t("filterLabel"));
  $("typed").placeholder = t("placeholder");
  $("typed").setAttribute("aria-label", t("placeholder"));
  for (const k of ["prev", "next", "speak", "progress"])
    $(k).setAttribute("aria-label", t(k + "Label"));
  for (const l of ["ru", "pl"])
    $("lang-" + l).setAttribute("aria-pressed", String(locale === l));
  $("section").setAttribute("aria-label", t("sections"));
  $("section").options[1].textContent = t("base");
  render();
  for (const k of ["storage", "match", "compare"])
    if (oldMessage === messages[k][old === "pl" ? 1 : 0])
      $("message").textContent = t(k);
}
