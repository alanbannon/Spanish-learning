# Spanish Learning Assistant

Version 1.3 — 90-day course — a free, beginner-friendly Spanish practice website for short daily sessions (A1–A2), using Spanish from Spain.

**[Open the website](https://alanbannon.github.io/Spanish-learning/)**

## Features
- Structured 90-day course: 77 guided lessons and 13 revision days, across 13 units with 340 assessment questions.
- Each guided lesson includes three expressions, grammar in context, a spoken example and independent speaking practice.
- Self-paced course dashboard, week/day navigation, resume next incomplete lesson, repeatable tests and saved best scores.
- Includes everyday Spanish, gym, cafés, shopping, transport, and introductory past and future forms.
- Active Spanish: 40 curated translation and sentence-building prompts, 410 spelling/dictation items and 120 written present-tense verb forms.
- Accent-aware answer checking, alternative model answers, hints, grammar notes, Spanish keyboard buttons and separate practice statistics.
- The checker is rule-based; it may not recognise all valid translations. Capitalisation and punctuation are ignored; accents and ñ are checked.
- 410 vocabulary and phrase flashcards in 14 categories.
- Mixed vocabulary, listening and targeted revision quizzes. Incorrect answers are saved for review and removed when answered correctly.
- Present-tense reference tables for 20 verbs and random five-question conjugation tests.
- Seven bilingual dialogues, including the Mar Menor, market and airport.
- Daily lesson with five flashcards, a verb challenge and a rotating dialogue.
- Browser-based Spanish speech synthesis, when supported.
- Progress saved locally in the browser; existing Version 1.0–1.2 progress is retained where available.

## Run locally
Download `index.html`, `vocabulary.js`, `active-spanish.js`, `course-data.js` and `course.js` into the same folder and open `index.html` in a modern web browser. No server or installation is required.

## GitHub Pages
Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Successful deployments update the existing website.

## Project structure
- `index.html`: interface, styles, core lesson data and learning logic.
- `vocabulary.js`: additional vocabulary by topic.
- `active-spanish.js`: curated translation prompts and answer-checking functions.
- `course-data.js`: 13 course units and guided lesson content.
- `course.js`: course navigation, assessments and local completion records.

## Course scoring
A day is marked complete after every question has been answered and Complete day is selected, regardless of score. Repeat a lesson to improve its best score. Speaking is self-assessed; no microphone or external AI service is required. Course completion does not certify a CEFR level.

## Privacy
No sign-in required. Progress is stored in the browser and is not synchronised across devices. This is a public repository; do not commit private information.
