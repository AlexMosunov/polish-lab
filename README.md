# Polish Lab 🇵🇱

Practice everyday Polish at A2–B1 level. Learn a phrase on a flashcard, listen to it in Polish, then try using it in a sentence. Lessons cover situations like giving directions, describing a forecast and talking to a doctor.

**[Open Polish Lab](https://alexmosunov.github.io/polish-lab/)** · [Browse the dictionary](docs/dictionary.csv) · [See the mobile walkthrough](docs/lesson.md)

## Take a trip with Pik

Help a sparrow read a map, dodge a storm and reach a doctor's appointment. Take the tram or wait for the rain to stop. Each route ends with a different illustrated postcard.

| [Start on Today](docs/reviews/home.png) | [Follow the map](docs/reviews/i.png) | [Collect a postcard](docs/reviews/ending.png) |
| --- | --- | --- |
| ![Session options](docs/reviews/home.png) | ![Polish directions and three turns](docs/reviews/i.png) | ![A trip by tram](docs/reviews/ending.png) |

| Choose a trip | Warm-up cards | Story tasks |
| --- | ---: | ---: |
| [5 min](https://alexmosunov.github.io/polish-lab/?story=5) | 2 | 3 |
| [10 min](https://alexmosunov.github.io/polish-lab/?story=10) | 4 | 6 |
| [15 min](https://alexmosunov.github.io/polish-lab/?story=15) | 6 | 9 |

The times are estimates. Skip warm-up cards or take a break at any step. Today keeps a separate place for a lesson and an adventure. A weekly view tracks activity and three collectible stamps.

## Choose a lesson

| Lesson | Flashcards | Writing tasks |
| --- | ---: | ---: |
| [Core vocabulary](https://alexmosunov.github.io/polish-lab/?main) | 482 | — |
| [Everyday Polish](https://alexmosunov.github.io/polish-lab/?lesson=1) | 78 | [20](https://alexmosunov.github.io/polish-lab/?lesson=1&practice) |
| [Directions, weather and health](https://alexmosunov.github.io/polish-lab/?lesson=2026-12-15) | 67 | [26](https://alexmosunov.github.io/polish-lab/?lesson=2026-12-15&practice) |
| **Total** | **627** | **46** |

The trainer opens in Ukrainian. Select **PL** for Polish controls. Translation preferences are separate from the interface. English is the default for cards and the December lesson. Ukrainian is available for all 67 December cards and 26 December prompts. The older 20 writing prompts are in Russian. Missing translations carry a language label.

## Try a round

1. **Recall.** Choose a lesson and try to remember the translation before tapping the card. Use the speaker button to hear the Polish text if your device has a Polish voice.
2. **Review.** Mark the card as known or choose to repeat it. Three successful reviews in a row count as mastery. Review intervals grow from 1 to 3, 7, 14 and 30 days.
3. **Write.** Keep the full lesson deck selected to move into writing practice after the last card. You can also jump straight to a writing task from the table above.
4. **Compare.** Check your answer or reveal an example. The local checker accepts omitted Polish marks, spacing, punctuation and known alternatives. Compare other paraphrases yourself. Ten December exercises also offer tiles and short hints. Return to an unfinished draft from Today.

### Dictation

Tap the dictation button on a supported browser or use the microphone on a Polish keyboard. Review and edit the text before checking. Polish Lab keeps no audio. The browser or operating system may send audio to its own recognition provider. The in-page microphone requires browser support, permission and usually HTTPS or localhost. This feature transcribes words without grading pronunciation.

Every 20 ratings complete a round. For example, after 32 ratings, the daily counter shows **32** and the bar shows **12 of 20** in round two. Skipping cards and writing sentences leave the count unchanged. A new day starts at local midnight.

## Keep your progress

Progress stays in your browser on the device you use. A backup includes card history, daily counts, preferences, favorites and completed activity. Drafts and unfinished sessions stay local. Export a JSON backup before clearing browser data or switching devices. Importing a backup replaces the current progress.

The Polish text and its translation together identify a card. Moving it between lessons preserves its history. Editing either text starts a new history, and identical pairs share progress.

## Run locally

Run the following command from the project folder and visit [localhost:5173](http://localhost:5173).

```sh
python -m http.server 5173
```

GitHub Pages serves the HTML, CSS and JavaScript directly. The trainer needs no account, database or build step.

## Update the lessons

1. Edit [cards.xlsx](cards.xlsx). On the first sheet, enter the section, Polish text and translation. Leave the section blank for core vocabulary.
2. On the second sheet, enter the same section name, a Polish sample answer and a Russian prompt. Keep the existing sheet names and headers.
3. For a new lesson, add a unique link key, the exact workbook section name and both display names in [lessons.js](lessons.js).
4. Install the Excel reader once, then run the generator after each workbook edit.

```sh
python -m pip install openpyxl
python build_cards.py
```

Commit the workbook with the generated `cards.js`, `topics.js` and `docs/dictionary.csv`. Include any lesson configuration changes and refresh the counts above.

## Find your way around the code

| Files | Purpose |
| --- | --- |
| [index.html](index.html) and [styles.css](styles.css) | Page layout and mobile styling |
| [app.js](app.js) and [practice.js](practice.js) | Flashcards, pronunciation and writing practice |
| [progress.js](progress.js) | Local storage and JSON backups |
| [language.js](language.js) and [lessons.js](lessons.js) | Interface labels and lesson links |
| [library.html](library.html) and [library.js](library.js) | Dictionary search and filters. Word, phrase and sentence labels use spaces and punctuation as clues. |
| [session.js](session.js) and [resume.js](resume.js) | Review queue and local drafts |
| [tasks.js](tasks.js) and [answers.js](answers.js) | Extra prompts, accepted answers and the shared checker |
| [blocks.js](blocks.js) and [composer.js](composer.js) | Hints, puzzles and tile buttons |
| [speech.js](speech.js) | Editable Polish dictation and keyboard fallback |
| [journey.js](journey.js) and [story.js](story.js) | Warm-up, story scenes, inline SVG artwork and both endings |
| [rewards.js](rewards.js) | Weekly activity, independent answers and stamps |

[Phase 1 development plan and review order](docs/phase-1.md) · [Run the tests](tests/README.md)

The original translation in column C identifies existing progress. Keep it intact. Columns D–H hold English, Russian, optional Ukrainian, a topic and an optional Polish example. For a new pair, leave C empty and provide D, E and G. The generator also updates `topics.js`. Writing tasks use column D for their topic.
