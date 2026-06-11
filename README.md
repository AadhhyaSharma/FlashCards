# FlashCards

A spaced-repetition flashcard app that runs in the browser. Create decks, study with SRS scheduling, and actually remember things.

I built this for studying for exams. Most flashcard apps are either too complex or require cloud accounts. I wanted something I could run locally, keep my data in a JSON file, and understand how spaced repetition actually works under the hood.

## How it works

Uses a simplified version of the SM-2 algorithm — the same algorithm Anki is based on. After each card you rate it 1–4 (forgot, hard, ok, easy) and the algorithm schedules when you'll see it again. Cards you know well get pushed further out; ones you struggle with come back sooner.

Your study data is saved to `localStorage` so it persists between sessions without any backend.

## Features

- Create multiple decks
- Import cards from CSV (front, back format)
- Study mode with SRS scheduling
- Stats: streak, cards due today, retention rate per deck
- Markdown support in cards (for code snippets, formatting, etc.)
- Keyboard shortcuts (space to flip, 1–4 to rate)
- Export deck to CSV for backup

## How to run

```
git clone https://github.com/AadhhyaSharma/FlashCards
cd FlashCards
# open index.html
```

## CSV import format

```
What is a hash table?,A data structure mapping keys to values using a hash function
What does HTTP stand for?,HyperText Transfer Protocol
Capital of France?,Paris
```

First column is front, second is back. That's it.

---

Been using this to study for boards. It works. Zero dependencies.
