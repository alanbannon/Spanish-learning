# Spanish Learning Assistant

Version 2.1 — complete learning suite for everyday Spanish from Spain. Designed for short, self-paced A1–A2 practice, with optional early B1 conversation prompts.

**[Launch the website](https://alanbannon.github.io/Spanish-learning/)**

## Learner’s handbook

[Read the complete handbook](https://alanbannon.github.io/Spanish-learning/handbook.html). Edition 1 contains 13 chapters, 77 expanded day-by-day explanations and 13 bilingual review dialogues. All 90 days link to their matching course session, and each course session links back. Includes search, device-provided Spanish speech synthesis, model answers, verb tables, pronunciation, numbers and conversational rescue phrases. Print / save PDF uses the browser's A4 print layout. This is original support material broadly informed by CEFR A1–A2 and Instituto Cervantes guidance, not an accredited course. The print layout has not yet been checked in a live browser.

## Learning features

- Structured 90-day course: 77 guided lessons, 13 revision days, 13 units and 340 assessment questions. Includes grammar in context, speaking practice and best scores.
- 410 vocabulary and phrase flashcards across 14 categories, with mixed vocabulary, listening and targeted revision quizzes.
- 20 present-tense verb reference tables, multiple-choice tests and 120 written conjugation forms.
- Seven bilingual dialogues and a rotating daily lesson.
- Active Spanish: 40 curated translation and sentence-building prompts, 410 dictation items, hints, Spanish keyboard buttons and accent-aware feedback.
- Conversation simulator: 10 guided four-turn scenarios (40 turns), with multiple-choice and written replies, model answers, grammar tips and optional audio.
- Smart review: due-first vocabulary practice using intervals of 1, 3, 7, 14, 30 and 60 days. Incorrect vocabulary quiz answers and dictation mistakes feed the review schedule. Early success does not advance the next due date.
- AI tutor: choose a topic, level and written/spoken format, copy the generated instructions and open ChatGPT in a separate tab for an open-ended conversation.
- Progress tracking: browser-local course results, vocabulary review, quiz and conversation scores, and completed sessions. Existing progress from versions 1.0–1.3 is retained where available.

## How to use

Start with the 90-day course, then spend a few minutes in Smart review and Conversation. For free-form practice, open AI tutor, copy the prompt, open ChatGPT, paste and send. If using voice practice, switch to Voice in ChatGPT where available.

The guided exercises use curated, rule-based answers and not an embedded AI model. They may not recognise every valid translation. Capitalisation and punctuation are ignored in written answer checks; accents and ñ are checked. Speech synthesis depends on browser and installed voices. Speaking prompts are self-assessed. Course completion does not certify a CEFR level.

## Run locally

Download the six JavaScript files and index.html into the same folder and open index.html in a modern browser. Clipboard access may require HTTPS; manual copying is available.

## GitHub Pages

Settings → Pages → Deploy from a branch → main → / (root). Successful deployments update the existing website.

## Project structure

- handbook.html — standalone searchable and printable handbook, integrated by day links
- handbook-data.js — original supplemental lesson notes and review dialogue source; handbook.html is the generated static edition and needs regeneration or matching edits when source material changes.


- index.html — interface, styles, core learning content and logic
- vocabulary.js — additional vocabulary
- active-spanish.js — curated translation exercises and answer checking
- course-data.js — 13 course units
- course.js — course navigation and scoring
- conversation-data.js — scripted conversation scenarios
- tutor.js — conversation controller, spaced review and ChatGPT prompt builder

## Privacy and cost

The hosted learning suite requires no sign-in, external AI API or API key. Progress is saved in the browser, not synced across devices. Clearing browser storage will remove local progress. The AI tutor sends no learning records automatically; it provides a prompt you may copy and paste in ChatGPT. ChatGPT availability, account requirements and usage limits apply separately. This is a public repository: do not commit personal information or API credentials.
