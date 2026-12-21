const $ = (id) => document.getElementById(id);
let locale;
const label = (uk, pl) => (locale === "pl" ? pl : uk);

function readFavorites() {
  try {
    const saved = JSON.parse(preferences.read("favorites", "[]"));
    if (Array.isArray(saved)) return new Set(saved);
  } catch {
    // Malformed preferences should not prevent the dictionary from opening.
  }
  return new Set();
}

let favorites;
let favoritesOnly = new URLSearchParams(location.search).has("favorites");
let hideTranslations = false;
const types = {
  words: { uk: "Слова", pl: "Słowa" },
  phrases: { uk: "Фрази", pl: "Zwroty" },
  sentences: { uk: "Речення", pl: "Zdania" },
  writing: { uk: "Письмовий переклад", pl: "Tłumaczenie pisemne" },
};

function typeOf(item) {
  if (item.russian) return "writing";
  if (/[.!?]$/.test(item.polish)) return "sentences";
  return /\s/.test(item.polish) ? "phrases" : "words";
}

function normalizeSearch(text) {
  // Fold Polish accents for search without changing Cyrillic letters.
  return text
    .toLowerCase()
    .normalize("NFC")
    .replace(/[ąćęłńóśźż]/g, (c) => "acelnoszz"["ąćęłńóśźż".indexOf(c)])
    .replace(/[’ʼ]/g, "'")
    .trim();
}

const entries = [
  ...cards,
  ...exercises.map((item) => ({
    ...WritingTasks[item.polish],
    ...item,
    ru: item.russian,
  })),
].map((item, index) => ({
  ...item,
  index,
  key: JSON.stringify([item.polish, item.translation ?? item.russian]),
  type: typeOf(item),
  terms: normalizeSearch(
    [item.polish, item.en, item.uk, item.ru, item.russian, item.example].join(
      " ",
    ),
  ),
}));

function iconLabel(button, text) {
  button.title = text;
  button.setAttribute("aria-label", text);
}

function setOptions(id, title, options) {
  const selector = $(id);
  const old = selector.value;
  selector.setAttribute("aria-label", title);
  selector.replaceChildren(new Option(title, "*"), ...options);
  selector.value = old || "*";
}

function updateLanguage() {
  document.documentElement.lang = locale;
  document.title = label("Словник", "Słownik") + " · Polish Lab";
  document
    .querySelectorAll("[data-uk][data-pl]")
    .forEach((el) => (el.textContent = el.dataset[locale]));
  for (const lang of ["uk", "pl"])
    $("lang-" + lang).setAttribute("aria-pressed", String(locale === lang));
  $("search").placeholder = label("Слово або фраза", "Słowo lub zwrot");
  $("search").setAttribute("aria-label", $("search").placeholder);
  $("translation").setAttribute(
    "aria-label",
    label("Мова перекладу", "Język tłumaczenia"),
  );
  const sections = [...new Set(entries.map((item) => item.section))];
  setOptions(
    "section",
    label("Усі уроки", "Wszystkie lekcje"),
    sections.map(
      (name) =>
        new Option(
          sectionLabel(name, locale) || label("Основний", "Podstawowy"),
          name || "main",
        ),
    ),
  );
  setOptions(
    "topic",
    label("Тема", "Temat"),
    Object.entries(TopicLabels)
      .map(([key, names]) => new Option(names[locale], key))
      .sort((a, b) => a.text.localeCompare(b.text, locale)),
  );
  setOptions(
    "type",
    label("Тип", "Typ"),
    Object.entries(types).map(([key, names]) => new Option(names[locale], key)),
  );
  updateHideButton();
}

function updateHideButton() {
  $("hideTranslation").setAttribute("aria-pressed", String(hideTranslations));
  iconLabel(
    $("hideTranslation"),
    hideTranslations
      ? label("Показати всі переклади", "Pokaż wszystkie tłumaczenia")
      : label("Приховати переклади", "Ukryj tłumaczenia"),
  );
}

function renderMeaning(cell, item, reveal = false) {
  if (hideTranslations && !reveal) {
    const button = document.createElement("button");
    button.className = "show";
    button.textContent = label("Показати", "Pokaż");
    cell.replaceChildren(button);
    return;
  }
  const preferred = $("translation").value;
  const actual = item[preferred] ? preferred : item.en ? "en" : "ru";
  const text = document.createElement("span");
  text.lang = actual;
  text.textContent = item[actual];
  cell.replaceChildren(text);
  if (preferred !== actual) {
    const info = document.createElement("small");
    info.className = "fallback";
    info.textContent = item.russian
      ? label("Завдання російською", "Zadanie po rosyjsku")
      : label(
          "Англійською · перекладу українською ще немає",
          "Po angielsku · brak tłumaczenia ukraińskiego",
        );
    cell.append(info);
  }
}

function updateStar(button, item) {
  const selected = favorites.has(item.key);
  button.setAttribute("aria-pressed", String(selected));
  const text = selected
    ? label("Вилучити з обраного", "Usuń z ulubionych")
    : label("Додати до обраного", "Dodaj do ulubionych");
  iconLabel(button, text + " · " + item.polish);
}

function renderEntry(item) {
  const row = $("entry").content.firstElementChild.cloneNode(true);
  row.dataset.index = item.index;
  row.querySelector("strong").textContent = item.polish;
  row.querySelector(".tools small").textContent =
    TopicLabels[item.topic][locale] + " · " + types[item.type][locale];
  renderMeaning(row.querySelector(".meaning"), item);
  updateStar(row.querySelector(".favorite"), item);
  iconLabel(
    row.querySelector(".speak"),
    label("Озвучити", "Odsłuchaj") + " · " + item.polish,
  );
  if (item.example) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = label("Приклад", "Przykład");
    const example = document.createElement("p");
    example.lang = "pl";
    example.textContent = item.example;
    details.append(summary, example);
    row.append(details);
  }
  return row;
}

// Shared progress keys are starred once. Keep both copies in regular lesson lists.
function savedItems(items) {
  const unique = new Map();
  for (const item of items) {
    if (!favorites.has(item.key)) continue;
    if (!unique.has(item.key) || item.uk) unique.set(item.key, item);
  }
  return [...unique.values()];
}

function updateFavorites() {
  const saved = savedItems(entries);
  const count = saved.filter((item) => !item.russian).length;
  $("savedCount").textContent = saved.length;
  $("favorites").setAttribute("aria-pressed", String(favoritesOnly));
  iconLabel(
    $("favorites"),
    label("Лише обране", "Tylko ulubione") + " · " + saved.length,
  );
  $("studyFavorites").hidden = !count;
  $("studyFavorites").textContent =
    label("Повторити обрані картки", "Powtórz ulubione fiszki") + " · " + count;
}

function render() {
  const query = normalizeSearch($("search").value);
  const section = $("section").value;
  const topic = $("topic").value;
  const type = $("type").value;
  const matching = entries.filter(
    (item) =>
      (section === "*" || section === (item.section || "main")) &&
      (topic === "*" || topic === item.topic) &&
      (type === "*" || type === item.type) &&
      item.terms.includes(query),
  );
  const found = favoritesOnly ? savedItems(matching) : matching;
  $("reset").hidden =
    !query &&
    !favoritesOnly &&
    [section, topic, type].every((value) => value === "*");
  $("empty").hidden = found.length > 0;
  $("count").textContent =
    label("Знайдено ", "Znaleziono ") +
    found.length +
    label(" з ", " z ") +
    entries.length;
  $("results").replaceChildren(...found.map(renderEntry));
  updateFavorites();
}

function speak(text) {
  const unsupported = () =>
    ($("notice").textContent = label(
      "Озвучення недоступне",
      "Odtwarzanie wymowy jest niedostępne",
    ));
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance)
    return unsupported();
  $("notice").textContent = "";
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "pl-PL";
  const voice = speechSynthesis
    .getVoices()
    .find((v) => v.lang.startsWith("pl"));
  if (voice) speech.voice = voice;
  speech.onerror = (event) => {
    if (!["canceled", "interrupted"].includes(event.error)) unsupported();
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(speech);
}

$("results").onclick = (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const row = button.closest("article");
  const item = entries[row.dataset.index];
  if (button.classList.contains("speak")) return speak(item.polish);
  if (button.classList.contains("show"))
    return renderMeaning(button.parentElement, item, true);
  if (favorites.has(item.key)) favorites.delete(item.key);
  else favorites.add(item.key);
  preferences.write("favorites", JSON.stringify([...favorites]));
  if (favoritesOnly) return render();

  // Identical cards in different lessons share the original progress key.
  for (const entry of $("results").children) {
    const other = entries[entry.dataset.index];
    if (item.key === other.key)
      updateStar(entry.querySelector(".favorite"), other);
  }
  updateFavorites();
};

$("favorites").onclick = () => {
  favoritesOnly = !favoritesOnly;
  render();
};
$("hideTranslation").onclick = () => {
  hideTranslations = !hideTranslations;
  updateHideButton();
  render();
};
$("translation").onchange = () => {
  preferences.write("translation", $("translation").value);
  render();
};
$("reset").onclick = () => {
  for (const id of ["section", "topic", "type"]) $(id).value = "*";
  $("search").value = "";
  favoritesOnly = false;
  render();
};
$("search").oninput = render;
for (const id of ["section", "topic", "type"]) $(id).onchange = render;
for (const lang of ["uk", "pl"])
  $("lang-" + lang).onclick = () => {
    locale = lang;
    preferences.write("language", locale);
    updateLanguage();
    render();
  };

function loadPreferences() {
  locale = preferences.read("language", "uk") === "pl" ? "pl" : "uk";
  document.documentElement.dataset.theme = preferences.read("theme", "system");
  favorites = readFavorites();
  const story = new URLSearchParams(location.search).has("story");
  $("resume").hidden = !preferences.read(story ? "journey" : "resume");
  $("resume").href = story ? "index.html?story=resume" : "index.html?resume";
  const savedTranslation = preferences.read("translation", "en");
  $("translation").value = ["en", "uk", "ru"].includes(savedTranslation)
    ? savedTranslation
    : "en";
  updateLanguage();
}
loadPreferences();
const url = new URLSearchParams(location.search);
const requested = lessons.find((lesson) => lesson.key === url.get("lesson"));
if (requested) $("section").value = requested.section;
if (url.has("main")) $("section").value = "main";
if (Object.hasOwn(TopicLabels, url.get("topic")))
  $("topic").value = url.get("topic");
render();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    loadPreferences();
    render();
  }
});
