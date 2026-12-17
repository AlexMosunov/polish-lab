const preferences = {
  read(key, fallback = "") {
    try {
      return localStorage.getItem("polish-lab-" + key) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem("polish-lab-" + key, value);
      return true;
    } catch {
      const notice = document.getElementById("notice");
      if (notice)
        notice.textContent =
          document.documentElement.lang === "pl"
            ? "Nie można zapisać ustawień"
            : "Не вдалося зберегти налаштування";
      return false;
    }
  },
};
document.documentElement.dataset.theme = preferences.read("theme", "system");
