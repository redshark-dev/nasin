# Product plan

## Goal

An all-in-one app for people who enjoy Toki Pona and want to learn it for fun. It is for everyone, not for schools or classes.

## Principles

- **Quiet and elegant.** Modern, minimal, strong typography, plenty of space. No mascots, no confetti, nothing that feels like Duolingo.
- **Works offline.** Lessons, dictionary and practice do not need a connection once they are loaded.
- **English first.** The interface and lessons default to English. German is a setting that switches both.
- **More than one language to learn.** Toki Pona is the first course, not a hard-coded assumption.

## First version (web)

- Lessons 1 to 10 from Wasona, in English and German, with their exercises
- Dictionary with meanings, audio and sitelen pona glyphs
- Flashcards with spaced repetition
- Settings for language and light or dark appearance
- Attribution page for the content sources

## Later

1. The remaining lessons. Lesson 29 gets our own replacement: it embeds a song whose rights are not cleared and whose lyrics mention wanting to die.
2. Listening, sentence building, and exercises that switch between the interface language and Toki Pona inside a sentence
3. Reading and writing sitelen pona
4. Android and iOS apps, released in the app stores
5. Styles of Toki Pona, tokiponidos such as Kokanu, and the sign language luka pona
6. Windows, maybe

## Technical direction

- React and TypeScript, built as an installable web app
- Capacitor for Android and iOS. iOS builds need a Mac.
- Tauri is the candidate for Windows

## Data model rules

- Keep the **interface language** (English, German) separate from the **language being learned** (Toki Pona, Kokanu, luka pona).
- Courses, words, scripts and progress always belong to one learned language.
- A style of Toki Pona is a variant of Toki Pona, not a separate language.
- Do not assume that a learned language is written. luka pona is signed and has its own grammar.

## Licensing rules

- Our own code is MPL-2.0.
- Wasona's `content/` and the Linku data are CC BY-SA 4.0: credit them, link the license, state changes, and keep adapted content under the same license.
- Do not copy code from Wasona's `src/`. It is GPL-3.0, which can conflict with the Apple App Store terms.
- Keep imported content in its own directory, apart from our code.

## Open questions

- Trademark and Google Play check for the name "Nasin" before release. The working store title is "Nasin – Learn Toki Pona".
