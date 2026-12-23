// Each exercise is a curated sequence of short, meaningful chunks. Keep
// punctuation attached to the preceding chunk so the ordered list is readable.
(() => {
  const tasks = Object.create(null);
  function add(blocks, hints) {
    const text = blocks.join(" ");
    tasks[text] = { blocks, words: text.split(" "), hints };
  }

  add(
    [
      "Jak",
      "dojść",
      "z dworca",
      "do przychodni,",
      "jeśli",
      "chcę",
      "przejść",
      "przez park?",
    ],
    ["z dworca", "do przychodni", "przez park"],
  );
  add(
    [
      "Idź",
      "prosto",
      "aż do świateł,",
      "a potem",
      "przejdź",
      "przez ulicę",
      "po przejściu",
      "dla pieszych.",
    ],
    ["aż do świateł", "przez ulicę", "dla pieszych"],
  );
  add(
    [
      "Na drugim",
      "skrzyżowaniu",
      "skręć",
      "w lewo.",
      "Po prawej",
      "stronie",
      "będziesz",
      "mijać",
      "piekarnię.",
    ],
    ["Na drugim skrzyżowaniu", "w lewo", "Po prawej stronie"],
  );
  add(
    [
      "Jeśli",
      "zobaczysz",
      "ogromnego bałwana,",
      "to znaczy,",
      "że",
      "minąłeś",
      "już",
      "właściwy zakręt.",
    ],
    ["ogromnego bałwana", "to znaczy", "właściwy zakręt"],
  );
  add(
    [
      "Według prognozy",
      "po południu",
      "wystąpią",
      "przelotne",
      "opady deszczu",
      "i",
      "przejaśnienia.",
    ],
    ["Według prognozy", "po południu", "przelotne opady deszczu"],
  );
  add(
    ["Zanosi", "się", "na burzę.", "Może", "przeczekamy", "ją", "w piekarni?"],
    ["Zanosi się", "na burzę", "w piekarni"],
  );
  add(
    [
      "Jeśli",
      "jutro",
      "się",
      "rozpogodzi,",
      "pojedziemy",
      "na wycieczkę",
      "rowerową.",
    ],
    ["Jeśli jutro", "się rozpogodzi", "na wycieczkę rowerową"],
  );
  add(
    [
      "Chciałbym",
      "umówić się",
      "na wizytę",
      "u laryngologa.",
      "Czy",
      "jest",
      "wolny termin",
      "na dziś?",
    ],
    ["umówić się", "u laryngologa", "wolny termin"],
  );
  add(
    ["Panie doktorze,", "od", "trzech dni", "mam", "zatkane", "prawe", "ucho."],
    ["od trzech dni", "mam zatkane", "prawe ucho"],
  );
  add(
    [
      "Czy",
      "mógłby",
      "pan",
      "sprawdzić,",
      "czy",
      "mam",
      "powiększone",
      "węzły chłonne?",
    ],
    ["mógłby pan", "czy mam", "węzły chłonne"],
  );

  // IDs are positions in the original array. Equal words stay independently selectable.
  function shuffle(blocks, random = Math.random) {
    const ids = blocks.map((_, index) => index);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    if (ids.length > 1 && ids.every((id, i) => id === i)) ids.push(ids.shift());
    return ids;
  }
  function toggle(selectedIds, id) {
    return selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];
  }
  function assemble(blocks, selectedIds) {
    return selectedIds.map((id) => blocks[id]).join(" ");
  }
  globalThis.WordBlocks = tasks;
  globalThis.BlockBuilder = { shuffle, toggle, assemble };
})();
