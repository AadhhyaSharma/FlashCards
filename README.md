## 🚀 Live Demo: [FlashCards](https://ishaansharmathedev.github.io/FlashCards/)

> Try it in your browser: **[https://ishaansharmathedev.github.io/FlashCards/](https://ishaansharmathedev.github.io/FlashCards/)**

# FlashCards

A spaced-repetition flashcard app with decks, study mode, flip animation, and performance tracking.

## Features
- **Multiple decks** — create, study, delete decks
- **Flip animation** — 3D CSS card flip on click
- **Study mode** — correct/wrong buttons track performance per card
- **Streak counter** — 🔥 streaks per card, mastery at 3+ streak
- **Session stats** — score and accuracy at end of session
- **Keyboard shortcuts** — Space to flip, → correct, ← wrong
- **Shuffled order** — Fisher-Yates shuffle on every session
- **Persistent** — all decks and stats in localStorage

## Structure
```
src/deck.js   # Deck/card CRUD, stats tracking, localStorage
src/app.js    # Study mode, flip, results, edit view
```

## License
MIT
