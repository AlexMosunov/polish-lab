/* A self-contained, illustrated lesson. All locations are fictional. */
(() => {
  "use strict";

  const version = "pik-2026-12-15-v1";
  const scenes = [
    ["Дорога до поліклініки", "Droga do przychodni"],
    ["Сховок від грози", "Schronienie przed burzą"],
    ["На прийомі у лікаря", "W gabinecie lekarskim"],
  ];
  const exercises = [
    {
      scene: 0,
      kind: "map",
      uk: "Дотримуйся вказівок Піка. Де повернути?",
      ru: "Следуй подсказкам Пика. Где повернуть?",
      en: "Follow Pik’s directions. Which turn should you take?",
      quote: "Na drugim skrzyżowaniu skręć w lewo.",
      choices: ["A", "B", "C"],
      answer: 1,
      hint: "drugim · w lewo",
      feedback: [
        [
          "Це перше перехрестя. Шукай друге.",
          "To pierwsze skrzyżowanie. Poszukaj drugiego.",
        ],
        [
          "Друге перехрестя, ліворуч. Попереду пекарня!",
          "Drugie skrzyżowanie, w lewo. Przed nami piekarnia!",
        ],
        [
          "Сніговик підказує «Zawróć!» Цей поворот веде праворуч.",
          "Bałwan podpowiada: „Zawróć!” To była prawa strona.",
        ],
      ],
    },
    {
      scene: 0,
      minutes: 10,
      kind: "choice",
      uk: "Запитай, як дійти до поліклініки пішки.",
      ru: "Спроси, как дойти до поликлиники пешком.",
      en: "Ask for directions to the clinic on foot.",
      choices: [
        "Jak dojechać do przychodni?",
        "Jak wyjść z przychodni?",
        "Jak dojść do przychodni?",
      ],
      answer: 2,
      hint: "iść · pieszo",
      note: [
        "Dojść — дійти пішки, dojechać — доїхати.",
        "Dochodzimy pieszo, a dojeżdżamy pojazdem.",
      ],
    },
    {
      scene: 0,
      minutes: 15,
      kind: "write",
      uk: "Пекарня ліворуч.",
      ru: "Пекарня слева.",
      en: "The bakery is on the left.",
      expected: "Piekarnia jest po lewej stronie.",
      alternatives: [
        "Po lewej stronie jest piekarnia.",
        "Piekarnia znajduje się po lewej stronie.",
        "Piekarnia jest po lewej.",
        "Po lewej jest piekarnia.",
      ],
      hint: "piekarnia · po lewej",
    },
    {
      scene: 1,
      kind: "blocks",
      uk: "Насувається гроза. Може, перечекаємо її в пекарні?",
      ru: "Надвигается гроза. Может, переждём её в пекарне?",
      en: "A storm is brewing. Maybe we could wait it out in the bakery?",
      blocks: [
        "Zanosi",
        "się",
        "na burzę.",
        "Może",
        "przeczekamy",
        "ją",
        "w piekarni?",
      ],
      order: [4, 1, 6, 0, 3, 5, 2],
      hint: "Zanosi się · przeczekamy",
    },
    {
      scene: 1,
      minutes: 10,
      kind: "choice",
      uk: "Обери потрібну форму у фразі «Чекаємо в пекарні».",
      ru: "Выбери нужную форму во фразе «Ждём в пекарне».",
      en: "Pick the right form for “We’re waiting in the bakery.”",
      quote: "Czekamy w ___.",
      choices: ["piekarni", "piekarnię", "piekarnią"],
      answer: 0,
      hint: "gdzie? · miejscownik",
      note: [
        "Де? У пекарні — w piekarni. Це місцевий відмінок.",
        "Gdzie? W piekarni. Tu używamy miejscownika.",
      ],
    },
    {
      scene: 1,
      minutes: 15,
      kind: "write",
      uk: "Ллє як з відра! Використай польський вислів із відром.",
      ru: "Льёт как из ведра! Используй польское выражение с ведром.",
      en: "It’s pouring! Use the Polish expression with a bucket.",
      expected: "Leje jak z cebra!",
      alternatives: [
        "Pada jak z cebra!",
        "Deszcz leje jak z cebra!",
        "Ale leje jak z cebra!",
      ],
      hint: "leje · z cebra",
    },
    {
      scene: 2,
      minutes: 10,
      kind: "choice",
      uk: "Звернися до лікаря.",
      ru: "Обратись к врачу.",
      en: "Address the doctor directly.",
      quote: "Panie ___, mam pytanie.",
      choices: ["doktorowi", "doktorze", "doktora"],
      answer: 1,
      hint: "Panie · wołacz",
      note: [
        "Panie doktorze — звертання у кличному відмінку.",
        "Panie doktorze to forma wołacza.",
      ],
    },
    {
      scene: 2,
      minutes: 15,
      kind: "blocks",
      uk: "Тепер мені боляче ковтати.",
      ru: "Теперь мне больно глотать.",
      en: "Now it hurts to swallow.",
      blocks: ["Teraz", "boli", "mnie", "przy", "przełykaniu."],
      order: [1, 4, 2, 0, 3],
      alternatives: ["Teraz mnie boli przy przełykaniu."],
      hint: "boli mnie · przy",
    },
    {
      scene: 2,
      kind: "write",
      uk: "Пане лікарю, у мене вже три дні закладене праве вухо.",
      ru: "Доктор, у меня уже три дня заложено правое ухо.",
      en: "Doctor, my right ear has been blocked for three days.",
      expected: "Panie doktorze, od trzech dni mam zatkane prawe ucho.",
      alternatives: [
        "Panie doktorze, mam zatkane prawe ucho od trzech dni.",
        "Panie doktorze, od trzech dni mam zatkane ucho z prawej strony.",
        "Panie doktorze, od 3 dni mam zatkane prawe ucho.",
        "Panie doktorze, mam zatkane prawe ucho od 3 dni.",
        "Pani doktor, od trzech dni mam zatkane prawe ucho.",
        "Pani doktor, mam zatkane prawe ucho od trzech dni.",
        "Doktorze, od trzech dni mam zatkane prawe ucho.",
      ],
      hint: "Panie doktorze · od trzech dni · zatkane",
    },
  ];

  const escape = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (ch) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[ch],
    );

  // Small SVG components share the same 640 × 288 drawing grid.
  function repeat(n, draw) {
    return Array.from({ length: n }, (_, index) => draw(index)).join("");
  }

  function pik(x, y, scale, pose = "bright") {
    const worried = pose === "worried";
    const happy = pose === "happy";
    return `<g class="pik-character" transform="translate(${x} ${y}) scale(${scale})">
      <ellipse cx="0" cy="82" rx="60" ry="9" fill="#24342d" opacity=".17"/>
      <g stroke="#78412b" stroke-width="6" stroke-linecap="round" fill="none">
        <path d="M-25 54v22l9 4m-9-4-10 4M14 54v22l10 4m-10-4-10 4"/>
      </g>
      <g class="pik-feathers">
        <path d="M-39 49Q-103 48-107 11Q-80 17-44 13M-40 54Q-97 61-99 31L-40 23" fill="#714331"/>
        <path d="M-66 3Q-69-65-5-70C48-73 70-32 64 10C59 63 15 73-25 62Q-64 55-66 3Z" fill="#a36037" stroke="#57382b" stroke-width="4"/>
        <path d="M-24-62Q-46-76-39-85Q-19-84-5-70Q-15-88-5-89L20-64" fill="#875030"/>
        <path d="M-50 13Q-52-28-14-36L49-36Q70-22 60 19Q42 70-7 62Q-44 57-50 13" fill="#edb775"/>
        <path d="M-38 0Q-48-36-16-44Q4-47 20-30Q39-53 53-32Q74-1 48 11Q36 17 30 55Q-11 74-33 42Z" fill="#ffe6bc"/>
        <path d="M-58-20Q-50-53-16-57L-4-49Q-43-42-43-20Z" fill="#623826"/>
        <ellipse cx="-18" cy="-2" rx="13" ry="7" fill="#f6976b"/>
        <ellipse cx="54" cy="-2" rx="8" ry="5" fill="#f6976b"/>
        ${
          happy
            ? '<path d="M-10-13q7-12 15 0M36-13q7-12 13 0" fill="none" stroke="#432b25" stroke-width="5" stroke-linecap="round"/>'
            : '<g fill="#382922"><ellipse cx="-1" cy="-15" rx="7" ry="9"/><ellipse cx="43" cy="-15" rx="6" ry="8"/></g><g fill="#fff"><circle cx="1" cy="-18" r="2.6"/><circle cx="45" cy="-18" r="2.4"/></g>'
        }
        ${worried ? '<path d="M-13-29l14-6m35 0 13 6" stroke="#5f3928" stroke-linecap="round" stroke-width="4"/>' : ""}
        <path d="M9-3Q21-14 35-3L22 7Z" fill="#ffb632" stroke="#a75927" stroke-width="2"/>
        <path d="M13 1L22 12L31 1Z" fill="#df752c"/>
        <path d="M-45 8Q0 41 52 15L46 29Q0 51-47 18L-79 32L-72 17L-84 10Z" fill="#cd4439"/>
        <path d="M22 30L-25 51" stroke="#22645d" stroke-width="8"/>
        <rect x="-45" y="33" width="50" height="33" rx="8" fill="#166562" stroke="#143f42" stroke-width="3"/>
        <path d="M-44 41q24 19 48 0v-5q0-5-7-5h-35q-7 0-6 10" fill="#3ba89d"/>
        <circle cx="-19" cy="48" r="4" fill="#f7cf70"/>
        <g transform="${happy ? "rotate(56 -54 14)" : "rotate(-18 -54 14)"}">
          <path d="M-40 14Q-74-12-82 40Q-31 50-40 14" fill="#845033"/>
          <path d="M-51 16l-16 5m15 4-15 6" stroke="#ce8b52" stroke-width="5" stroke-linecap="round"/>
        </g>
      </g>
    </g>`;
  }

  function tree(x, y, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      <ellipse cy="19" rx="19" ry="5" fill="#35605a" opacity=".2"/>
      <rect x="-3" y="0" width="6" height="20" rx="2" fill="#81583e"/>
      <path d="M0-29Q23-9 16 5Q10 19-9 11Q-28 3-10-22Z" fill="#408577"/>
      <ellipse cx="-5" cy="-9" rx="10" ry="14" fill="#77b386"/>
    </g>`;
  }

  function mapArt(selected, ready) {
    const route = ["M320 260V186H127", "M320 260V69H127", "M320 260V69H514"][
      selected
    ];
    return `<rect width="640" height="288" fill="#c6dfb8"/>
      <path d="M-40 67Q70 155 2 296M554-20Q501 85 654 202" stroke="#a6d2b0" stroke-width="80" fill="none"/>
      <path d="M-60-30Q127 78 3 322M540-52Q516 87 714 140" stroke="#7abec7" stroke-width="40" fill="none"/>
      <g fill="none" stroke-linejoin="round">
        <path d="M91 186H652M88 69H652M320-6V308" stroke="#b1ae8d" stroke-width="56"/>
        <path d="M91 186H652M88 69H652M320-6V308" stroke="#fff4d9" stroke-width="50"/>
        <path d="M87 186H650M87 69H650M320 290V-20" stroke="#e1cfad" stroke-dasharray="9 10" stroke-width="4"/>
      </g>
      <g fill="#b5ac99">${repeat(5, (i) => `<rect x="${299 + i * 9}" y="218" width="5" height="14" rx="2"/>`)}</g>
      <path d="M319 226l-15 22h10v16h11v-16h10Z" fill="#164748"/>
      ${tree(236, 19, 0.85)}${tree(388, 26, 0.95)}${tree(212, 129, 1.08)}${tree(252, 131, 0.73)}
      ${tree(595, 229, 1.2)}${tree(51, 34, 1.3)}${tree(245, 253, 0.97)}${tree(202, 249, 0.63)}
      <g transform="translate(386 112)">
        <rect width="71" height="45" fill="#e1a575" rx="5"/>
        <path d="M-6 15L8-10H61L77 15Z" fill="#bf6243"/>
        <rect x="14" y="23" width="17" height="14" fill="#39686c"/>
        <rect x="42" y="20" width="15" height="25" fill="#fff4d8"/>
      </g>
      <g transform="translate(586 61)">
        <circle cy="17" r="21" fill="#fff"/><circle cy="-11" r="15" fill="#fff"/>
        <path d="M-17 1h32" stroke="#d55740" stroke-width="7"/><path d="M-12-23v-10h24v10m-29 1h34" stroke="#29494e" fill="#29494e" stroke-width="4"/>
        <circle cx="-5" cy="-13" r="2.2"/><circle cx="6" cy="-13" r="2.2"/><path d="M1-10L-16-8L1-5" fill="#dd782d"/>
      </g>
      <g transform="translate(389 235)"><rect width="155" height="40" rx="6" fill="#406a6e"/><text x="77" y="28" font-size="21" text-anchor="middle" fill="#fff5df" font-weight="800" letter-spacing="2">DWORZEC</text></g>
      ${route ? `<path d="${route}" fill="none" stroke="${ready ? "#167e69" : "#ac5934"}" stroke-linecap="round" stroke-width="9" stroke-dasharray="10 13"/>` : ""}
      ${pik(63, 223, 0.56, ready ? "happy" : selected !== null ? "worried" : "bright")}`;
  }

  function storefront(clinic) {
    return `<g transform="translate(48 24)">
      <path d="M0 206V30Q0 21 9 21H307Q316 21 316 30V206Z" fill="${clinic ? "#d7f0e2" : "#ffe0ab"}"/>
      <path d="M0 197h316v14H0Z" fill="#795042" opacity=".45"/>
      <rect x="15" y="71" width="172" height="118" rx="4" fill="#366268"/>
      <rect x="21" y="76" width="160" height="107" rx="2" fill="${clinic ? "#90c7cb" : "#ffb56d"}"/>
      <rect x="211" y="70" width="84" height="136" rx="5" fill="#315559"/>
      <rect x="218" y="77" width="70" height="98" rx="2" fill="#84b4b1"/>
      <path d="M228 96L254 81M228 117L278 85M228 134L278 102" stroke="#abd2c8" stroke-width="5"/>
      <circle cx="224" cy="147" r="6" fill="#efb74c"/>
      <rect x="-7" y="6" width="330" height="54" rx="11" fill="${clinic ? "#166961" : "#753e29"}"/>
      <text x="158" y="43" font-weight="900" text-anchor="middle" letter-spacing="3" font-size="29" fill="#fff3dc">${clinic ? "PRZYCHODNIA" : "PIEKARNIA"}</text>
      ${
        clinic
          ? `<circle cx="102" cy="130" r="42" fill="#fcf5e1"/>
           <path d="M102 102v56M74 130h56" stroke="#23776f" stroke-width="18"/>
           <path d="M1 60h315" stroke="#67a896" stroke-width="10"/>`
          : `<rect x="19" y="143" width="164" height="7" fill="#714732"/>
           ${repeat(2, (j) =>
             repeat(
               3,
               (i) => `<g transform="translate(${26 + 52 * i} ${115 + 39 * j})">
             <path d="M0 20Q0-3 21 0Q42-3 45 20Q42 29 5 27Z" fill="${i === j ? "#be622e" : "#d58039"}"/>
             <path d="M9 10l5 8M18 5l6 10m5-9 6 8" stroke="#fdd888" stroke-width="4" stroke-linecap="round"/>
           </g>`,
             ),
           )}
           ${repeat(11, (i) => `<path d="M${4 + i * 28} 59h28v29q-14 23-28 0Z" fill="${i % 2 ? "#fff3da" : "#c44739"}"/>`)}`
      }
      <path d="M202 211h104" stroke="#436867" stroke-width="6" stroke-linecap="round"/>
    </g>`;
  }

  function tram(x, y, scale) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M16-12l36-20 36 20-36 19Z" fill="none" stroke="#24484d" stroke-width="5"/>
      <rect width="195" height="90" rx="17" fill="#bc4936"/>
      <rect y="49" width="195" height="18" fill="#ffb747"/>
      ${repeat(5, (i) => `<rect x="${10 + i * 37}" y="10" width="28" height="34" rx="5" fill="#344b55"/><path d="M${15 + i * 37} 30l15-14" stroke="#7ea8af" stroke-width="4"/>`)}
      <g fill="#33444b"><circle cx="35" cy="88" r="12"/><circle cx="154" cy="88" r="12"/></g>
      <rect x="65" y="60" width="65" height="26" ry="3" fill="#fbe8c2"/>
      <text x="97" y="80" text-anchor="middle" font-weight="800" font-size="20" fill="#5b3e31">15</text>
      <circle cx="184" cy="71" r="6" fill="#ffefd1"/>
    </g>`;
  }

  function streetArt(clinic, byTram, ready) {
    const rain = !clinic || byTram;
    return `<rect width="640" height="288" fill="${rain ? "#8fbdc8" : "#bee4e1"}"/>
      ${!rain ? '<circle cx="528" cy="59" r="42" fill="#ffda74"/>' : ""}
      <path d="M663 90H370Q369 58 410 55Q429 12 473 36Q523 3 547 53Q601 26 619 58Q666 48 663 90" fill="${rain ? "#6a8c9f" : "#e9f4e5"}"/>
      <path d="M0 191Q40 99 180 119Q314 79 458 135Q586 88 655 135V256H0Z" fill="${rain ? "#669789" : "#8fc39c"}"/>
      <rect y="225" width="640" height="64" fill="${rain ? "#b4ceca" : "#dedaba"}"/>
      <ellipse cx="139" cy="264" rx="110" ry="7" fill="${rain ? "#8ab2bd" : "#c4c49e"}"/>
      ${tree(22, 164, 3)}${tree(587, 155, 3.8)}${tree(397, 180, 2.4)}
      ${storefront(clinic)}
      ${
        rain
          ? `<g class="pik-rain" opacity=".73" stroke-width="4" stroke-linecap="round" stroke="#e1faff">
        ${repeat(35, (i) => `<path d="M${(i * 111) % 644} ${(i * 31) % 257}l-6 14"/>`)}
      </g>`
          : ""
      }
      ${byTram && clinic ? tram(347, 148, 0.84) : ""}
      ${pik(clinic && byTram ? 554 : 488, 183, 1.05, ready ? "happy" : clinic ? "bright" : "worried")}
      ${
        rain
          ? `<g class="pik-character" transform="translate(${clinic ? 61 : 0} 0)">
        <path d="M560 75v138q0 17 17 11" fill="none" stroke="#523329" stroke-width="7" stroke-linecap="round"/>
        <path d="M355 108Q430-55 610 108Q580 90 552 110Q525 89 490 108Q462 87 421 110Q397 91 355 108Z" fill="#c44739" stroke="#933c30" stroke-width="3"/>
        <path d="M421 109Q438 40 477 32Q501 44 490 108Q453 88 421 109" fill="#f8c677"/>
      </g>`
          : ""
      }
    `;
  }

  function postcardArt(byTram) {
    return `<rect width="640" height="288" fill="${byTram ? "#b3d5d9" : "#ffe7b0"}"/>
      <circle cx="123" cy="98" r="67" fill="${byTram ? "#ffedb9" : "#f9b449"}"/>
      <path d="M0 88h308q-8-26-41-22Q239 24 198 61Q151 43 139 76Q67 54 0 88" fill="#fff7df" opacity=".85"/>
      <path d="M0 152Q139 89 268 146T659 139V259H0Z" fill="#9cc099"/>
      ${repeat(6, (i) => `<g transform="translate(${i * 74 - 28} ${142 + 15 * (i % 3)})"><rect width="76" height="68" fill="${["#f5cb91", "#ffedc8", "#f39f75"][i % 3]}"/><path d="M-5 0L38-35 81 0Z" fill="#af6044"/><path d="M16 12v15M39 12v15M62 12v15" stroke="#547678" stroke-width="9"/></g>`)}
      <rect y="209" width="640" height="80" fill="#739e77"/>
      ${tree(76, 176, 2.6)}${tree(326, 166, 2.8)}${tree(582, 154, 3.9)}
      <path d="M0 253H640" stroke="#e5d7af" stroke-width="20"/>
      ${
        byTram
          ? tram(93, 143, 1.14)
          : '<g fill="#ffedac">' +
            repeat(
              13,
              (i) =>
                `<circle cx="${(i * 53) % 620}" cy="${((i * 43) % 60) + 226}" r="${(i % 3) + 3}"/>`,
            ) +
            "</g>"
      }
      ${pik(463, 164, 1.26, "happy")}
      <rect x="540" y="19" width="76" height="71" fill="#fff7df" stroke="#fff7df" stroke-width="7" stroke-dasharray="4 5"/>
      <rect x="545" y="24" width="66" height="61" fill="#286d64"/>
      <path d="M578 32l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="#ffdc8a"/>
      <path d="M441 60q32-20 62 0t61 0m-123 10q32-20 62 0t61 0m-123 10q32-20 62 0t61 0" fill="none" stroke="#233f41" opacity=".56" stroke-width="4"/>
    `;
  }

  function icon(type) {
    const paths = {
      audio: '<path d="M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q7 7 0 14"/>',
      mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3"/>',
      hint: '<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4"/>',
      next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
      check: '<path d="m4 12 5 5L20 6"/>',
    };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[type]}</svg>`;
  }

  function restore(previous, minutes, steps) {
    const empty = {
      version,
      minutes,
      index: 0,
      phase: "task",
      ending: null,
      helped: [false, false, false],
      snowman: false,
      selected: null,
      tokens: [],
      draft: "",
      hint: false,
      status: "",
    };
    if (
      !previous ||
      previous.version !== version ||
      previous.minutes !== minutes ||
      !Number.isInteger(previous.index) ||
      !steps[previous.index] ||
      !["task", "choice", "complete"].includes(previous.phase) ||
      ![null, "tram", "sun"].includes(previous.ending) ||
      !Array.isArray(previous.helped) ||
      previous.helped.length !== 3 ||
      typeof previous.draft !== "string" ||
      !["", "correct", "accent", "compare", "retry", "shown"].includes(
        previous.status,
      ) ||
      !Array.isArray(previous.tokens)
    )
      return empty;

    const step = steps[previous.index];
    if (previous.selected !== null && !step.choices?.[previous.selected])
      return empty;
    if (
      previous.tokens.some((i) => !Number.isInteger(i) || !step.blocks?.[i]) ||
      new Set(previous.tokens).size !== previous.tokens.length
    )
      return empty;
    return {
      ...empty,
      ...previous,
      helped: previous.helped.map(Boolean),
      tokens: [...previous.tokens],
    };
  }

  const isReady = (state) =>
    ["correct", "accent", "shown"].includes(state.status);

  function answerFor(step) {
    if (step.kind === "map") return step.quote;
    if (step.kind === "choice") {
      const phrase = step.choices[step.answer];
      return step.quote ? step.quote.replace("___", phrase) : phrase;
    }
    return step.expected || step.blocks.join(" ");
  }

  function mount(element, options = {}) {
    const pl = options.locale === "pl";
    const text = (uk, polish) => (pl ? polish : uk);
    const minutes = [5, 10, 15].includes(options.minutes) ? options.minutes : 5;
    const steps = exercises.filter((s) => !s.minutes || s.minutes <= minutes);
    if (minutes === 5) {
      // The short trip uses only the first clause at the bakery.
      steps[1] = {
        ...steps[1],
        en: "A storm is brewing.",
        uk: "Насувається гроза.",
        ru: "Надвигается гроза.",
        blocks: steps[1].blocks.slice(0, 3),
        order: [1, 2, 0],
        hint: "Zanosi się",
      };
    }
    const state = restore(options.resume, minutes, steps);
    const root = document.createElement("section");
    root.className = "pik-story";
    root.lang = pl ? "pl" : "uk";
    element.replaceChildren(root);
    let releaseMic = null;
    let disposed = false;
    const step = () => steps[state.index];
    const currentText = () =>
      step().kind === "blocks"
        ? state.tokens.map((i) => step().blocks[i]).join(" ")
        : state.draft;
    const part = (selector) => root.querySelector(selector);
    const audio = (value) =>
      options.speak
        ? `<button type="button" class="pik-sound" data-action="speak" data-text="${escape(value)}" aria-label="${text("Послухати польською", "Posłuchaj po polsku")}">${icon("audio")}</button>`
        : "";
    const snapshot = () => ({
      ...state,
      tokens: [...state.tokens],
      helped: [...state.helped],
    });
    const persist = () => options.save?.(snapshot());

    function outcome() {
      const assisted = state.helped.filter(Boolean).length;
      return {
        keys: steps
          .filter((item) => !item.minutes)
          .map((item, scene) => ({
            key: answerFor(item),
            assisted: state.helped[scene],
          }))
          .sort((a, b) => Number(a.assisted) - Number(b.assisted))
          .map((item) => item.key),
        ending: state.ending,
        minutes,
        independent: 3 - assisted,
        assisted,
        snowman: state.snowman,
        steps: steps.length,
      };
    }

    function header() {
      const scene = step().scene;
      const title =
        state.phase === "choice"
          ? text("Як дістанемося до лікаря?", "Jak dotrzemy do lekarza?")
          : text(...scenes[scene]);
      return `<div class="pik-top">
        <span>${text("Пригода з Піком", "Przygoda z Pikiem")}</span>
        <span>${minutes} ${text("хв", "min")} · ${text("Сцена", "Scena")} ${scene + 1} / 3</span>
      </div>
      <div class="pik-route" aria-hidden="true">${repeat(3, (i) => `<i class="${i === scene ? "pik-here" : i < scene ? "pik-done" : ""}"></i>`)}</div>
      <h2 tabindex="-1">${title}</h2>`;
    }

    function illustration() {
      const scene = step().scene;
      const activeMap = step().kind === "map";
      const guided = activeMap ? state.selected : 1;
      const art =
        scene === 0
          ? mapArt(guided, !activeMap || isReady(state))
          : streetArt(scene === 2, state.ending === "tram", isReady(state));
      const labels = [
        text("Перше перехрестя ліворуч", "Pierwsze skrzyżowanie w lewo"),
        text("Друге перехрестя ліворуч", "Drugie skrzyżowanie w lewo"),
        text("Друге перехрестя праворуч", "Drugie skrzyżowanie w prawo"),
      ];
      return `<div class="pik-art">
        <svg viewBox="0 0 640 288" aria-hidden="true">${art}</svg>
        ${
          activeMap
            ? step()
                .choices.map(
                  (key, i) =>
                    `<button type="button" class="pik-pin pik-pin-${i}${guided === i ? (isReady(state) ? " pik-right" : " pik-wrong") : ""}" data-action="pick" data-id="${i}" aria-label="${key} · ${labels[i]}" ${isReady(state) ? "disabled" : ""}>${key}</button>`,
                )
                .join("")
            : ""
        }
      </div>`;
    }

    function intro() {
      const scene = step().scene;
      const line = [
        text(
          "Від вокзалу йдемо вгору за стрілкою. Обери поворот A, B або C.",
          "Ruszamy z dworca w górę mapy. Wybierz zakręt A, B lub C.",
        ),
        text(
          "Пік підлетів до пекарні. Удалині вже гримить!",
          "Pik doleciał do piekarni. W oddali słychać grzmot!",
        ),
        state.ending === "tram"
          ? text(
              "Трамвай № 15 довіз нас до поліклініки. Твоя черга!",
              "Tramwaj nr 15 dowiózł nas do przychodni. Twoja kolej!",
            )
          : text(
              "Дощ ущух. Встигаємо на прийом пішки!",
              "Przestało padać. Zdążymy do lekarza pieszo!",
            ),
      ][scene];
      return steps[state.index - 1]?.scene === scene
        ? ""
        : `<p class="pik-intro">${line}</p>`;
    }

    function prompt() {
      const item = step();
      const names = {
        map: text("Обери маршрут", "Wybierz drogę"),
        choice: text("Обери відповідь", "Wybierz odpowiedź"),
        blocks: text("Склади речення", "Ułóż zdanie"),
        write: text("Переклади польською", "Przetłumacz na polski"),
      };
      return `<div class="pik-kicker">${names[item.kind]} · ${state.index + 1}/${steps.length}</div>
        <p class="pik-prompt" lang="${options.language || "en"}">${item[options.language] || item.en}</p>
        ${item.quote ? `<div class="pik-quote"><span lang="pl">${item.quote}</span>${item.kind === "map" ? audio(item.quote) : ""}</div>` : ""}`;
    }

    function choiceControls() {
      return `<div class="pik-options">${step()
        .choices.map((choice, i) => {
          const answer = i === state.selected;
          return `<button type="button" lang="pl" class="pik-option${answer ? (isReady(state) ? " pik-right" : " pik-wrong") : ""}" data-action="pick" data-id="${i}" ${isReady(state) ? "disabled" : ""}>
          <span>${String.fromCharCode(65 + i)}</span>${choice}
        </button>`;
        })
        .join("")}</div>`;
    }

    function blocks() {
      const item = step();
      const frozen = isReady(state);
      const pieces = (ids, selected) =>
        ids
          .map((i) => {
            const action = selected
              ? text("Повернути", "Odłóż")
              : text("Додати", "Dodaj");
            return `<button type="button" class="pik-chip" data-action="token" data-id="${i}" aria-label="${action} ${item.blocks[i]}" ${frozen ? "disabled" : ""}><span lang="pl">${item.blocks[i]}</span></button>`;
          })
          .join("");
      return `<div class="pik-formed" role="group" aria-label="${text("Твоя відповідь", "Twoja odpowiedź")}">
        ${
          state.tokens.length
            ? pieces(state.tokens, true)
            : `<span>${text("Натискай на слова внизу", "Dotykaj słów poniżej")}</span>`
        }
      </div>
      ${
        frozen
          ? ""
          : `<div class="pik-pool" role="group" aria-label="${text("Слова", "Słowa")}">${pieces(
              item.order.filter((i) => !state.tokens.includes(i)),
              false,
            )}</div>
       <div class="pik-undo">
       ${state.tokens.length ? `<button type="button" class="pik-quiet" data-action="undo">↶ ${text("Скасувати останнє", "Cofnij ostatnie")}</button>` : ""}
       </div>`
      }`;
    }

    function writing() {
      const label = text(
        "Твій переклад польською",
        "Twoje tłumaczenie po polsku",
      );
      return `<div class="pik-entry"><textarea class="pik-draft" rows="3" lang="pl" aria-label="${label}" placeholder="${label}" autocomplete="off" autocorrect="off" spellcheck="false" ${isReady(state) ? "readonly" : ""}>${escape(state.draft)}</textarea>
        ${options.attachMic && !isReady(state) ? `<button type="button" class="pik-mic" aria-label="${text("Диктувати польською", "Dyktuj po polsku")}">${icon("mic")}</button>` : ""}
      </div>
      <div class="pik-mic-status" role="status"></div>`;
    }

    function feedback() {
      if (!state.status) return "";
      const item = step();
      const ready = isReady(state);
      const message = {
        correct: text("Правильно!", "Brawo!"),
        accent: text(
          "Зараховано! Зверни увагу на польські літери.",
          "Zaliczone! Zwróć uwagę na polskie litery.",
        ),
        retry: text("Спробуй ще раз.", "Spróbuj jeszcze raz."),
        compare: text(
          "Можливі інші варіанти. Спробуй ще раз або переглянь зразок.",
          "Możliwe są inne wersje. Spróbuj ponownie lub porównaj ze wzorem.",
        ),
        shown: text("Зразок відповіді", "Przykładowa odpowiedź"),
      }[state.status];
      const detail =
        item.kind === "map"
          ? text(...item.feedback[state.selected])
          : item.note && ready
            ? text(...item.note)
            : "";
      const model = item.kind !== "map" && ready ? answerFor(item) : "";
      return `<div class="pik-feedback ${ready ? "pik-solved" : "pik-retry"}" role="status">
        <strong>${message}</strong>
        ${detail ? `<p>${detail}</p>` : ""}
        ${model ? `<div class="pik-reference"><span lang="pl">${escape(model)}</span>${audio(model)}</div>` : ""}
      </div>`;
    }

    function actions() {
      if (isReady(state)) {
        const next =
          state.index === steps.length - 1
            ? text("Отримати листівку", "Odbierz pocztówkę")
            : text("Далі", "Dalej");
        return `<button type="button" class="pik-primary" data-action="next">${next} ${icon("next")}</button>`;
      }
      const item = step();
      const canShow =
        state.hint || state.status === "compare" || state.status === "retry";
      const canCheck = item.kind === "write" || item.kind === "blocks";
      return `${state.hint ? `<p class="pik-hint">${icon("hint")} <span>${item.kind === "map" ? text("Друге перехрестя · ліворуч", "Drugi zakręt · w lewo") : item.hint}</span></p>` : ""}
       <div class="pik-actions">
         ${!state.hint ? `<button type="button" class="pik-quiet" data-action="hint">${icon("hint")} ${text("Підказка", "Podpowiedź")}</button>` : ""}
         ${canShow ? `<button type="button" class="pik-quiet" data-action="show">${text("Показати відповідь", "Pokaż odpowiedź")}</button>` : ""}
         ${canCheck ? `<button type="button" class="pik-primary" data-action="check" ${item.kind === "blocks" && state.tokens.length < item.blocks.length ? "disabled" : ""}>${text("Перевірити", "Sprawdź")} ${icon("check")}</button>` : ""}
       </div>`;
    }

    function branch() {
      return `${header()}${illustration()}
        <p class="pik-prompt">${text("Злива не вщухає. Який план запропонуємо Піку?", "Wciąż leje. Co zaproponujemy Pikowi?")}</p>
        <div class="pik-options">
        <button type="button" class="pik-branch" data-action="sun">
          <b lang="pl">Poczekajmy, aż przestanie padać.</b>
          <span>${text("Перечекаймо дощ у пекарні", "Zostajemy w piekarni")}</span>
        </button>
        <button type="button" class="pik-branch" data-action="tram">
          <b lang="pl">Pojedźmy tramwajem.</b>
          <span>${text("Поїдьмо трамваєм № 15", "Wsiadamy do piętnastki")}</span>
        </button>
        </div>`;
    }

    function postcard() {
      const result = outcome();
      const tramEnd = result.ending === "tram";
      const ending = tramEnd ? "Tramwajem przez deszcz" : "Słońce po burzy";
      return `<div class="pik-top"><span>${text("Листівка від Піка", "Pocztówka od Pika")}</span><span>${text("Сцени", "Sceny")} 3/3 ✓</span></div>
        <h2 tabindex="-1" lang="pl">${ending}</h2>
        <div class="pik-art"><svg viewBox="0 0 640 288" aria-hidden="true">${postcardArt(tramEnd)}</svg></div>
        <div class="pik-quote"><span lang="pl">${tramEnd ? "Dzięki za wspólną podróż piętnastką!" : "Warto było poczekać na słońce!"}</span>
          ${audio(tramEnd ? "Dzięki za wspólną podróż piętnastką!" : "Warto było poczekać na słońce!")}</div>
        <p class="pik-intro">${text("Сцен без підказок", "Sceny bez podpowiedzi")} <b>${result.independent}/3</b> · ${text("З підтримкою", "Ze wsparciem")} <b>${result.assisted}/3</b></p>
        ${state.snowman ? `<p class="pik-bonus">☃ ${text("Зустріч зі сніговиком на повороті!", "Po drodze spotkaliśmy bałwana!")}</p>` : ""}
      `;
    }

    function render(focusTask = false) {
      if (disposed) return;
      const previous = root.contains(document.activeElement)
        ? document.activeElement
        : null;
      releaseMic?.();
      releaseMic = null;
      if (state.phase === "complete") {
        root.innerHTML = postcard();
      } else if (state.phase === "choice") {
        root.innerHTML = branch();
      } else {
        const item = step();
        const content =
          item.kind === "map"
            ? ""
            : item.kind === "choice"
              ? choiceControls()
              : item.kind === "blocks"
                ? blocks()
                : writing();
        const instruction = `${intro()}${prompt()}`;
        root.innerHTML =
          header() +
          (item.kind === "map"
            ? instruction + illustration()
            : illustration() + instruction) +
          content +
          feedback() +
          actions();
        const microphone = part(".pik-mic");
        if (microphone) {
          const detach = options.attachMic(
            part(".pik-draft"),
            microphone,
            part(".pik-mic-status"),
          );
          if (typeof detach === "function") releaseMic = detach;
        }
      }
      if (focusTask) {
        part("h2")?.focus({ preventScroll: true });
        if (root.getBoundingClientRect().top < 0)
          root.scrollIntoView({ block: "start" });
      } else if (previous?.dataset.action) {
        const action = previous.dataset.action;
        const id = previous.dataset.id;
        const target = Array.from(
          root.querySelectorAll("button[data-action]:not(:disabled)"),
        ).find(
          (button) =>
            button.dataset.action === action && button.dataset.id === id,
        );
        (target || part('[data-action="next"]') || part(".pik-draft"))?.focus({
          preventScroll: true,
        });
      }
    }

    function nextTask() {
      state.index++;
      Object.assign(state, {
        phase: "task",
        draft: "",
        tokens: [],
        status: "",
        hint: false,
        selected: null,
      });
    }

    function check() {
      const expected = answerFor(step());
      const value = currentText().trim();
      if (!value) {
        part(".pik-draft")?.focus();
        return;
      }
      const result =
        step().kind === "blocks"
          ? [expected, ...(step().alternatives || [])].includes(value)
            ? "correct"
            : "retry"
          : options.check(value, expected, step().alternatives || []);
      state.status = ["correct", "accent", "compare"].includes(result)
        ? result
        : "retry";
    }

    function actionHandler(event) {
      const button = event.target.closest("button[data-action]");
      if (!button || button.disabled || !root.contains(button) || disposed)
        return;
      const action = button.dataset.action;
      const id = Number(button.dataset.id);
      if (action === "speak") {
        options.speak?.(button.dataset.text);
        return;
      }
      const item = step();
      let focusTask = false;
      const draft = part(".pik-draft");
      if (draft) state.draft = draft.value;
      switch (action) {
        case "pick":
          state.selected = id;
          state.status = id === item.answer ? "correct" : "retry";
          if (item.kind === "map" && id === 2) state.snowman = true;
          break;
        case "hint":
          state.helped[item.scene] = true;
          state.hint = true;
          break;
        case "show":
          state.helped[item.scene] = true;
          state.status = "shown";
          if (item.choices) state.selected = item.answer;
          break;
        case "token":
          state.status = "";
          if (state.tokens.includes(id)) {
            state.tokens = state.tokens.filter((i) => i !== id);
          } else {
            state.tokens.push(id);
          }
          break;
        case "undo":
          state.status = "";
          state.tokens.pop();
          break;
        case "check":
          if (draft && !draft.value.trim()) {
            draft.focus();
            return;
          }
          check();
          break;
        case "next":
          if (!isReady(state)) return;
          focusTask = true;
          if (state.index === steps.length - 1) {
            state.phase = "complete";
          } else if (item.scene === 1 && steps[state.index + 1].scene === 2) {
            state.phase = "choice";
          } else {
            nextTask();
          }
          break;
        case "sun":
        case "tram":
          state.ending = action;
          nextTask();
          focusTask = true;
          break;
        default:
          return;
      }
      persist();
      render(focusTask);
      if (state.phase === "complete") options.finish?.(outcome());
    }

    function inputHandler(event) {
      if (
        !event.target.classList.contains("pik-draft") ||
        disposed ||
        isReady(state)
      )
        return;
      state.draft = event.target.value;
      persist();
    }

    root.addEventListener("click", actionHandler);
    root.addEventListener("input", inputHandler);
    render();
    persist();
    return () => {
      disposed = true;
      releaseMic?.();
      root.removeEventListener("click", actionHandler);
      root.removeEventListener("input", inputHandler);
      root.remove();
    };
  }
  window.Story = {
    mount,
    portrait: () =>
      `<svg viewBox="0 0 202 194" aria-hidden="true">${pik(119, 96, 1)}</svg>`,
  };
})();
