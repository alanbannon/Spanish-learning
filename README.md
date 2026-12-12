# Spanish Learning Assistant

Version 1.2 — Active Spanish — a free, beginner-friendly Spanish practice website for short daily sessions (A1–A2), using Spanish from Spain.

**[Open the website](https://alanbannon.github.io/Spanish-learning/)**

## Features
- Active Spanish: 40 curated translation and sentence-building prompts, 410 spelling/dictation items and 120 written present-tense verb forms.
- Accent-aware answer checking, alternative model answers, hints, grammar notes, Spanish keyboard buttons and separate practice statistics.
- The checker is rule-based; it may not recognise all valid translations. Capitalisation and punctuation are ignored; accents and ñ are checked.
- 410 vocabulary and phrase flashcards in 14 categories.
- Mixed vocabulary, listening and targeted revision quizzes. Incorrect answers are saved for review and removed when answered correctly.
- Present-tense reference tables for 20 verbs and random five-question conjugation tests.
- Seven bilingual dialogues, including the Mar Menor, market and airport.
- Daily lesson with five flashcards, a verb challenge and a rotating dialogue.
- Browser-based Spanish speech synthesis, when supported.
- Progress saved locally in the browser; existing Version 1.0 and 1.1 progress is retained where available.

## Run locally
Download `index.html`, `vocabulary.js` and `active-spanish.js` into the same folder and open `index.html` in a modern web browser. No server or installation is required.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Successful deployments update the existing website.

## Project structure
- `index.html`: interface, styles, core lesson data and learning logic.
- `vocabulary.js`: additional vocabulary by topic.
- `active-spanish.js`: curated translation prompts and answer-checking functions.

## Privacy
No sign-in required. Progress is stored in the browser and is not synchronised across devices. This is a public repository; do not commit private information.
