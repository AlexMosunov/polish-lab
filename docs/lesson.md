# Practice everyday Polish with flashcards and sentences

**15.12 · Маршрут, погода й здоров’я** adds 67 flashcards and 26 writing tasks about directions, weather, health and exercise. Seven short examples cover all singular cases of *doktor*. [View the lesson on mobile](screenshots/december.png).

**На щодень** (Everyday Polish) combines 78 flashcards with 20 short translation tasks. You can learn the words first or go straight to writing.
The trainer now defaults to Ukrainian (UA). You can switch to Polish (PL). The dictionary controls are in Ukrainian. The learning material and saved progress keys are unchanged.

## How to try the lesson

1. Tap **Слова й фрази** under **На щодень**. Keep **Усі картки** (All cards) selected. Tap a card to reveal its translation. Choose **Знаю** (I know it), **Повторити** (Review again) or the right arrow to skip it.
2. Rate card 78 or tap the right arrow on that card. The first Russian sentence opens automatically. To skip the cards, tap **Одразу до перекладу**.
3. Type your own Polish translation. Tap **Показати відповідь** (Show answer). Your text stays on screen as you compare it with the example. Both versions in the screenshots below express the same idea. The app gives no score.
4. Tap **Polski** to hear the example if your device has a Polish voice. Tap **Далі** (Next) to continue. You can go back to earlier drafts until you leave or reload the page.
5. After sentence 20, tap **Завершити** (Finish). Use **До карток** to start the cards again.

## Mobile screenshots

Captured in Chromium at a width of 390 pixels. Tap an image to see it at full size.

| Review a card | Write in Polish |
| --- | --- |
| [![Card 33 with its translation and the second progress bar](screenshots/cards.png)](screenshots/cards.png) | [![A draft translation before revealing the example](screenshots/write.png)](screenshots/write.png) |

| Compare two answers | Browse the dictionary |
| --- | --- |
| [![The draft stays visible above a sample answer](screenshots/compare.png)](screenshots/compare.png) | [![The dictionary lists all 98 items from the new lesson](screenshots/dictionary.png)](screenshots/dictionary.png) |

## What counts toward the daily goal?

Each flashcard rating adds one to the daily total. Skipping a card and writing a sentence leave it unchanged. At 20 ratings the bar fills and the goal badge appears. At 21 the bar shows 1 of 20 in round two. The badge stays visible for the rest of the day. Progress is saved in the same browser as before.

## Where to find the content and code

- [Read the dictionary on GitHub](dictionary.csv) or [download the Excel workbook](../cards.xlsx). There are 627 cards and 46 writing tasks across both lessons and the original deck. In the app, **Увесь словник** lets you search in Polish, Russian or English.
- Edit the workbook and run `python build_cards.py` with `openpyxl` installed. This updates both the website data and the CSV table. The website itself needs no Python server or database.
- [app.js](../app.js) runs the cards and daily bar. [practice.js](../practice.js) runs the writing tasks. [progress.js](../progress.js) saves results. The [layout](../index.html), [styles](../styles.css), [translations](../language.js) and [dictionary search](../library.js) are in separate files.
