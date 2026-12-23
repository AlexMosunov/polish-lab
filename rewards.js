// Derive the collection from completed attempts so restoring a backup never
// awards anything twice. No drafts or audio belong in this log.
globalThis.Rewards = (() => {
  const storageKey = "polish-lab-rewards-v1";
  const kinds = ["writing", "story", "session"];
  const empty = () => ({ version: 1, events: [] });
  let pending = null;

  // Event dates are already local calendar dates. UTC arithmetic on those
  // dates also handles 23-hour and 25-hour days at daylight-saving boundaries.
  function shift(day, offset) {
    const date = new Date(day + "T00:00:00Z");
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  }

  function validEvent(event) {
    return (
      event != null &&
      typeof event.id === "string" &&
      event.id.trim().length > 0 &&
      typeof event.day === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(event.day) &&
      Number.isFinite(Date.parse(event.day)) &&
      shift(event.day, 0) === event.day &&
      kinds.includes(event.kind) &&
      [event.independent, event.assisted].every(
        (n) => Number.isSafeInteger(n) && n >= 0,
      ) &&
      (event.ending === undefined || typeof event.ending === "string") &&
      (event.keys === undefined ||
        (Array.isArray(event.keys) &&
          event.keys.every((key) => typeof key === "string" && key.length > 0)))
    );
  }

  function valid(data) {
    if (data == null) return true; // Older exports have no rewards.
    if (data.version !== 1 || !Array.isArray(data.events)) return false;
    const ids = new Set();
    for (const event of data.events) {
      if (!validEvent(event) || ids.has(event.id)) return false;
      ids.add(event.id);
    }
    return true;
  }

  function read() {
    try {
      const data = JSON.parse(pending ?? localStorage.getItem(storageKey));
      if (data && valid(data)) return data;
    } catch {
      // The collection remains usable when the browser blocks storage.
    }
    return empty();
  }

  function fields({ id, day, kind, independent, assisted, keys, ending }) {
    return { id, day, kind, independent, assisted, keys, ending };
  }

  function save(data, keepInMemory) {
    const json = JSON.stringify(data);
    try {
      localStorage.setItem(storageKey, json);
      pending = null;
      return true;
    } catch {
      // Only a new activity may stay in memory. An import must survive a reload.
      if (keepInMemory) pending = json;
      return false;
    }
  }

  function restore(data) {
    if (!valid(data)) return false;
    return save({ version: 1, events: data?.events.map(fields) ?? [] }, false);
  }

  function record(event) {
    if (!validEvent(event)) return false;
    const data = read();
    if (data.events.some((item) => item.id === event.id)) return false;
    data.events.push(fields(event));
    save(data, true);
    return true;
  }

  // The caller lists independent answers first. A phrase seen with help
  // yesterday still qualifies when recalled without help today.
  function stats(days = {}, today = new Date().toLocaleDateString("sv-SE")) {
    const { events } = read();
    const seen = new Map();
    const independent = new Set();
    let trip = false;
    let allThree = false;
    let recall = false;
    for (const event of events) {
      if (!seen.has(event.day)) seen.set(event.day, new Set());
      for (const key of event.keys ?? []) seen.get(event.day).add(key);
      if (event.kind === "story") {
        trip = true;
        if (event.independent >= 3) allThree = true;
      }
    }
    for (const event of events) {
      if (!event.keys?.length || !event.independent) continue;
      const yesterday = seen.get(shift(event.day, -1));
      for (const key of event.keys.slice(0, event.independent)) {
        if (event.kind === "writing") independent.add(key);
        if (yesterday?.has(key)) recall = true;
      }
    }
    const earned = [trip, allThree || independent.size >= 3, recall];
    const week = Array.from({ length: 7 }, (_, index) => {
      const day = shift(today, index - 6);
      return { day, active: seen.has(day) || days[day] > 0 };
    });
    return { earned, week, latest: events.at(-1), unique: independent.size };
  }

  const words = {
    uk: {
      title: "Моя колекція",
      stamps: "Марки",
      week: "Активні дні",
      active: "Заняття",
      rest: "Відпочинок",
      earned: "Отримано",
      latest: "Останній результат",
      independent: "Самостійно",
      assisted: "З підказкою",
      writing: "Переклад",
      story: "Пригода",
      session: "Тренування",
      known: "Знаю",
      repeat: "Повторити",
      labels: ["Перша подорож", "Без підказок", "Згадано завтра"],
      goals: [
        "Пройди пригоду до кінця.",
        "Переклади три різні речення або пройди три сцени без підказок.",
        "Наступного дня згадай вивчену фразу без підказки.",
      ],
      weekdays: ["Нд", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
      unsaved:
        "Результати доступні лише до закриття сторінки. Експортуй прогрес.",
    },
    pl: {
      title: "Moja kolekcja",
      stamps: "Znaczki",
      week: "Aktywne dni",
      active: "Nauka",
      rest: "Odpoczynek",
      earned: "Zdobyto",
      latest: "Ostatni wynik",
      independent: "Samodzielnie",
      assisted: "Z podpowiedzią",
      writing: "Tłumaczenie",
      story: "Przygoda",
      session: "Trening",
      known: "Umiem",
      repeat: "Powtórz",
      labels: ["Pierwsza podróż", "Bez podpowiedzi", "Dzień później"],
      goals: [
        "Ukończ przygodę.",
        "Przetłumacz trzy różne zdania lub przejdź trzy sceny bez podpowiedzi.",
        "Następnego dnia przypomnij sobie poznany zwrot bez podpowiedzi.",
      ],
      weekdays: ["Nd", "Pn", "Wt", "Śr", "Cz", "Pt", "So"],
      unsaved: "Wyniki są dostępne do zamknięcia strony. Wyeksportuj postępy.",
    },
  };

  // Miniature postage stamps: the route, a kite flying solo, and sunrise
  // over an open book. No remote images or font dependencies.
  const artwork = [
    `<path fill="#8bd6cd" d="M8 8h56v54H8z"/>
     <circle cx="48" cy="21" r="8" fill="#ffe393"/>
     <path fill="#488d81" d="M8 35 25 21l15 15 13-9 11 8v27H8z"/>
     <path fill="#205557" d="M8 39q19 1 32-4t24 1v26H8z"/>
     <path fill="#f3c776" d="M49 32Q24 38 38 42T24 62h20q20-16 0-20t5-10"/>
     <path stroke="#173e42" stroke-width="2.4" d="M21 45V15"/>
     <path fill="#fffdf3" d="M22 15h17l-3 6H22z"/>
     <path fill="#e25553" d="M22 21h14l3 6H22z"/>`,
    `<path fill="#f8d48e" d="M8 8h56v54H8z"/>
     <path fill="#f6af75" d="M8 44q13-15 28 1 12-10 28-15v32H8z"/>
     <path stroke="#334542" stroke-width="1.8" fill="none" d="M31 46q9 13-10 9t-6 7"/>
     <path fill="#ce5943" d="m22 22 21-9 8 19-20 14z"/>
     <path fill="#763d4d" d="m43 13-7 14 15 5z"/>
     <path fill="#fff4cc" d="m22 22 14 5-5 19z"/>
     <path fill="#286762" d="m31 46 5-19 15 5zM27 50l10 4 1-7-11 9z"/>
     <path fill="#fffbea" d="m16 30 2 5 5 2-5 2-2 5-2-5-5-2 5-2zm38-16 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/>`,
    `<path fill="#bfb6eb" d="M8 8h56v54H8z"/>
     <path fill="#615b96" d="M8 38q18-12 30-7t26 1v30H8z"/>
     <circle cx="36" cy="33" r="12" fill="#ffda79"/>
     <path stroke="#fff1ba" stroke-width="2" stroke-linecap="round" d="M36 13v4M21 18l3 3m24 0 3-3M15 30l4 1m34 0 4-1"/>
     <path fill="#362d5c" d="M12 37q12-2 24 6 12-8 24-6v17q-13-2-24 4-11-6-24-4z"/>
     <path fill="#f9f1d8" d="M15 33q12 0 21 9 9-9 21-9v17q-11 0-21 6-10-6-21-6z"/>
     <path fill="#dc946b" d="M45 37l5-2v13l-2.5-2-2.5 3z"/>
     <path stroke="#615b96" stroke-width="1.7" fill="none" d="M36 42v14m-17-16q6 0 12 4m-12 1q6 0 12 4"/>`,
  ];

  function stamp(index, earned) {
    return `<svg class="rw-stamp" viewBox="0 0 72 70" aria-hidden="true" focusable="false">
      <rect x="4" y="4" width="64" height="62" fill="#fff3d4" stroke="#fff3d4" stroke-width="6" stroke-dasharray="4 3"/>
      ${artwork[index]}
      ${earned ? '<circle cx="60" cy="57" r="10" fill="#123d37" stroke="#fff3d4" stroke-width="2"/><path d="m55 57 3 3 6-7" fill="none" stroke="#acf3bf" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6"/>' : ""}
    </svg>`;
  }

  // Markup only interpolates our own UI copy and validated numbers/dates.
  function outcome(result, t) {
    if (!result) return "";
    return `<div class="rw-outcome">
      <span>${t.latest} · ${t[result.kind]}</span>
      <b>${result.independent}</b><b>${result.assisted}</b>
      <span>${result.kind === "session" ? t.known : t.independent}</span><span>${result.kind === "session" ? t.repeat : t.assisted}</span>
    </div>`;
  }

  function notice(t) {
    return pending ? `<p role="status">${t.unsaved}</p>` : "";
  }

  function summary(element, locale) {
    const t = words[locale] ?? words.uk;
    element.innerHTML = `<section class="rw-summary" aria-live="polite">${outcome(stats().latest, t)}${notice(t)}</section>`;
  }

  function render(element, locale, days) {
    const t = words[locale] ?? words.uk;
    const { earned, week, latest, unique } = stats(days);
    const open = element.querySelector(".rw-collection")?.open;
    const dates = week
      .map(({ day, active }) => {
        const weekday = new Date(day + "T00:00:00Z").getUTCDay();
        return `<li class="rw-day" data-active="${active}">
        <time datetime="${day}" aria-label="${day} · ${active ? t.active : t.rest}">${t.weekdays[weekday]}</time>
        <span aria-hidden="true">${active ? "✓" : "·"}</span>
      </li>`;
      })
      .join("");
    const list = earned
      .map((won, i) => {
        const progress = !won && i === 1 && unique ? ` (${unique}/3)` : "";
        return `<li data-earned="${won}">
        ${stamp(i, won)}
        <div><strong>${t.labels[i]}</strong>
        <p>${won ? t.earned + " ✓" : t.goals[i] + progress}</p></div>
      </li>`;
      })
      .join("");
    element.innerHTML = `<details class="rw-collection" ${open ? "open" : ""}>
      <summary><strong>${t.title}</strong><span>${t.stamps} · ${earned.filter(Boolean).length}/3</span></summary>
      <div class="rw-week-heading">${t.week} <b>${week.filter((item) => item.active).length}/7</b></div>
      <ol class="rw-week">${dates}</ol>
      ${outcome(latest, t)}
      <ul class="rw-stamps">${list}</ul>
    </details>${notice(t)}`;
  }

  return { record, stats, read, valid, restore, render, summary };
})();
