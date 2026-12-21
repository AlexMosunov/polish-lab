# Polish Lab · Phase 1

A learner on an iPhone should be able to start a short Polish lesson, switch between the dictionary and an exercise without losing work, and finish a story in about five minutes. Longer rounds are optional. The site stays static on GitHub Pages with no sign-in or paid services.

## Review and merge order

Each branch starts from the previous one. Review the small diff in each PR. To publish incrementally, merge A into main using **Create a merge commit**. Change B's base to main after A lands, verify the diff, then merge B. Repeat for C through I. Keep parent branches until their children have been retargeted. Squashing or rebasing changes commit identities and may require restacking the remaining branches.

| Order | Branch | Deliverable | Review on a phone |
| --- | --- | --- | --- |
| A | phase/a-baseline | Browser regression tests and this plan | Record the original UI and verify lesson links, data and backups |
| B | phase/b-navigation | Today, Lessons, Dictionary and system/light/dark themes | Open a lesson in two taps, return with Back and try both languages |
| C | phase/c-session | Daily queue and resume | Pick 5, 10 or 15 minutes. Leave and resume a draft |
| D | phase/d-glossary | Searchable two-column glossary and favorites | Search without accents, change translation language and study favorites |
| E | phase/e-checking | Polish answer comparison | Accept missing diacritics and curated alternatives. Protect meaning and allow self-review |
| F | phase/f-blocks | Word tiles and gradual hints | Build a sentence, return a tile and compare the result |
| G | phase/g-voice | Editable voice input | Try Polish keyboard dictation, cancellation and permission denial |
| H | phase/h-rewards | Weekly summary and collectible stamps | Check distinct independent answers, assisted attempts and next-day recall |
| I | phase/i-story | A branching illustrated story and final acceptance | Finish on a phone without audio or dragging. Restore after an interruption |

## Learning design

- Keep lesson dates and topics separate. Keep existing deep links for the main deck, Everyday Polish and the December 15 lesson.
- Separate unseen cards from due reviews. Select overdue cards, difficult material and new material. Save a stable queue and repeat missed material later. The daily counter still measures rated cards in rounds of 20. Lesson position and rewards are separate.
- Keep all 627 card placements and 46 writing tasks. Preserve the two pairs shared between decks. English is the default translation. Add Ukrainian for the 67 December cards and English prompts for 26 writing tasks. Retain the original translations and show an explicit fallback for missing languages.
- Pilot ten curated exercises from December 15 (1, 3, 4, 5, 9, 11, 12, 16, 17 and 21). Use full answer variants, short hints and individual tile positions. Accept case, spacing, punctuation and omitted Polish marks. A changed direction or negation merits another look. Unlisted paraphrases get a comparison and a self-assessment.
- Keep keyboard input available. Dictation transcribes words and does not grade pronunciation. Let the learner edit before checking. Avoid retaining audio. Recognition services may require a network.
- The sparrow Pik accompanies the learner through a map, a storm by a bakery and an ENT appointment. A wrong turn reveals a snowman. The choice of shelter changes the postcard. A grammar prompt practices the vocative. Support text alternatives and reduced motion.
- Use three scenes with optional extensions. A short story has three challenges. Longer paths add practice and independent recall. A learner may always finish without a timer or lost lives.

## Compatibility and release gates

The original card history uses the exact Polish and legacy translation pair. Keep that key and review intervals. Only add versioned local state for new features. Read old JSON exports, avoid leaking drafts into backups and test switching between devices via manual export and import. One browser profile holds one local history. There is no cross-device sync.

Use English code comments and PR notes. Check phone widths of 320, 390 and 430 pixels and a desktop viewport. Exercise the last card, reload, keyboard input, both themes, suppressed animations and unavailable speech. Browser emulation cannot establish actual iOS speech quality. On two real iPhones try ten Polish phrases each before relying on the in-page microphone.

After one week, compare time to start, short session duration, independent recall the next day and any unfair rejections. Back up existing progress before testing. If a release breaks stored progress, revert that PR and retain the original local records.

## Later work

Keep the exercise data portable for Swift Codable and the comparison examples reusable for XCTest. Defer permanent ID migration, accounts, shared backend, fully offline sync, administration, AI conversation, pronunciation grading and the native SwiftUI client.

## Phone acceptance after review

1. Export an existing profile. Try the five-minute trip, tap a wrong turn, return through the dictionary and complete the trip without sound.
2. On each iPhone, dictate ten of the same Polish phrases. Check the draft after switching apps and coming back. Test denial and cancellation. Treat the microphone as experimental until at least eight of ten phrases on each phone need only light editing and no drafts disappear.
3. Try a second trip in dark mode with larger text and reduced motion. Check the vocative in the longer route. Verify that opening the postcard twice keeps a single completion.
4. Restore the backup. Check prior card intervals, favorites, settings and the weekly summary. Local drafts stay outside the file.
