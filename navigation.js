const query = new URLSearchParams(location.search);
const screenName = query.has("story")
  ? "journey"
  : query.has("lessons")
    ? "catalog"
    : [
          "lesson",
          "main",
          "topic",
          "favorites",
          "review",
          "daily",
          "resume",
        ].some((key) => query.has(key))
      ? "study"
      : "home";
document.getElementById(screenName).hidden = false;
document
  .getElementById(screenName === "home" ? "todayTab" : "lessonsTab")
  .setAttribute("aria-current", "page");
function translatePage() {
  document
    .querySelectorAll("[data-uk][data-pl]")
    .forEach((el) => (el.textContent = el.dataset[locale]));
  $("settingsButton").setAttribute(
    "aria-label",
    label("Налаштування", "Ustawienia"),
  );
}
const themeSelector = document.getElementById("theme");
themeSelector.value = document.documentElement.dataset.theme;
themeSelector.onchange = () => {
  document.documentElement.dataset.theme = themeSelector.value;
  preferences.write("theme", themeSelector.value);
};
document.getElementById("settingsButton").onclick = () =>
  document.getElementById("settings").showModal();
const characterSelector = document.getElementById("character");
characterSelector.value = preferences.read("character", "show");
document.documentElement.dataset.character = characterSelector.value;
characterSelector.onchange = () => {
  document.documentElement.dataset.character = characterSelector.value;
  preferences.write("character", characterSelector.value);
};
