# Product plan

## Goal

An all-in-one app for people who enjoy Toki Pona and want to learn it for fun. It is for everyone, not for schools or classes.

## Principles

- **One new thing at a time.** A new user meets Toki Pona step by step before lesson 1: *moku*, its meaning, *mi*, *mi moku*, the first glyph, then what Toki Pona is. Every rule Wasona teaches in a lesson gets its own card. Other features appear once they are useful.
- **Lessons are short.** A longer lesson is split into parts of at most 10 cards. Practice exercises stay in small steps too: 4 words are asked at a time, sentences are built one by one.
- **The first start is one screen.** It shows a card with *kama pona* and its meaning, without a picture. One button starts the introduction, a second one is for people who already know some Toki Pona and opens all lessons. Two small round buttons sit in the top corners, one for the language and one for the appearance; until someone taps it, the app follows the device. No sign-up, no tour.
- **A typeface with clear letters.** Atkinson Hyperlegible Next, because its l cannot be mistaken for a capital I.
- **Explanations fit the reader's language.** Lesson 1 explains the j in English and the w and s in German.
- **A quiet home screen.** It shows one card with the next lesson, a start button and the settings. The neighboring cards show at the edges to swipe or tap. After the first finished lesson, a button opens an overview of all lessons.
- **Calm flashcards.** Only words from finished lessons appear. Reviews are short (at most 10 words) with growing breaks of 1, 3, 7, 16 and 35 days; forgotten words return in the same round and again the next day. Words start in the learned language and alternate both directions once known. A review card appears on the home screen only when words are due and vanishes once done — no streaks, points or reminders. Voluntary practice is always available.
- **One place to practice.** "Practice" at the top of all lessons lists the flashcards and every exercise, each with one plain sign instead of a picture. Colorful pictures side by side distract. Rounds are short (5 cards or sentences) and only use words and lines from finished lessons.
- **Listening.** The learner hears a word or a line without seeing it and picks its meaning from 3 answers. Lines play our word recordings one after another.
- **Building sentences.** Practice reuses the exercise and the sentences of finished lessons. Every correct word order counts. After a mistake the right beginning stays colored and the rest turns pale, in lessons too.
- **Transforming a sentence.** A sentence in the interface language turns into Toki Pona piece by piece. The learner picks each piece from 3 answers; wrong ones often have the wrong particle or order. Only lines that the lessons teach are used, and only if the pieces stand in the same order in English, German and Toki Pona.
- **Reading signs.** A round goes from single signs over whole sentences to a name in a cartouche. The card shows only signs; the sound comes after turning it, because it would give the answer away. The learner says whether they knew it, which works for signs, sentences and names alike. Names are spelled with signs the learner knows. Reading does not change the flashcard schedule.
- **Writing signs.** The learner writes a sign from memory on the card and can have it shown first, line by line. To compare, the right sign appears under the drawing, moved and scaled to fit it, and the learner decides whether it matches. The app never judges handwriting, and it calls its lines one way to write a sign, because there is no official order.
- **A dictionary for looking things up.** It opens from the top of all lessons; the home screen stays as it is. It lists all course words from the start, also those from locked lessons. Search works from both languages. Extra search words that nobody sees lead from common words like "house" to `tomo`, but only where the word alone can mean that. A word shows its sign, meaning, recording and lesson. On a laptop the list sits beside the word.
- **Chatting with an AI.** The learner writes Toki Pona and an AI answers with 1 to 3 short sentences and a question. A task for the day can start the conversation, writing freely works as well. A tapped word shows its meaning. Unknown words are named while writing; the text is never changed. Messages and whole chats can be deleted. The chat needs a connection and is stored on the device only. It opens after the first sentences, or at once for people who opened all lessons.
- **Styles come last.** Lesson 30 shows that people write, speak and count in different ways: second signs, other words, two ways to count. After its first part the dictionary shows both signs of a word, and the one tapped is used everywhere. Second signs are only shown if at least 40 % in the Linku glyph survey use them.
- **Lessons unlock in order.** A lesson that is not open yet shows a lock. The next locked one shows at the edge of the home screen, but nobody can swipe to it. A switch in the settings opens all lessons for people who already know some Toki Pona.
- **The end of a lesson is unmistakable.** The whole screen changes color, says that the lesson is done and shows what was learned. The card of the next lesson leads on. No check mark. A house button at the top left always leads home.
- **Quiet and elegant.** Modern, minimal, strong typography, plenty of space. No mascots, no confetti, nothing that feels like Duolingo.
- **Color comes from the pictures.** The light appearance is bright cream with brown text. It has no large dark surfaces. The dark appearance is near-black, gray and soft white. Surfaces are separated by space and soft fills, not thin lines.
- **Wide screens get their own layout.** On a laptop, the card of a lesson sits beside its question and answers, the home screen shows whole neighboring cards, and the overview has 6 columns. A tablet uses the phone layout upright and the laptop layout sideways. A phone held sideways puts the card beside its answers, too, so that nothing hides below the edge. Keys: 1 and 2 answer, Enter continues, the arrow keys turn the cards on the home screen.
- **Sources have their own page.** The settings lead to "About Nasin", which names every source with its author, license and what we changed.
- **luka pona is learned by watching.** It is its own language, not Toki Pona with gestures, and it is not written. A card plays a sign over and over and asks for its meaning; a tap stops it. Lists show a still and the meaning. The first 10 signs, the alphabet and the sentences are cut from a video lesson by jan Lakuse, 115 more signs are clips from Linku, used with consent. New videos of people need their consent first. Only people who learn luka pona download the videos, and then all of them, so that the course works offline. Nobody fluent has checked the lessons yet; "About Nasin" says so.
- **Works offline.** Lessons, dictionary and practice do not need a connection once they are loaded. Only the chat does.
- **English first.** The interface and lessons default to English. German is a setting that switches both.
- **More than one language to learn.** Toki Pona is the first course, not a hard-coded assumption. The settings say which language someone learns and lead to the choice. The first start and the home screen never mention it. Each course keeps its own progress, flashcards and switch for open lessons. Choosing a course loads the app again.
- **Kokanu is our own course.** 3 lessons in 8 parts, without sound and signs, because there are no recordings. The community's texts name no license, so we copy none of them. No fluent speaker has checked it yet; "About Nasin" says so.

## First version (web)

- All lessons from Wasona, in English and German, with their exercises. Lesson 29 is our own replacement: the original embeds a song whose rights are not cleared and whose lyrics mention wanting to die.
- Dictionary with meanings, audio and sitelen pona glyphs
- Flashcards with spaced repetition
- Settings for language and light or dark appearance
- Attribution page for the content sources

## Apps

Released on GitHub from version 0.1.0 on, as a preview: Android, iOS (to sign yourself), Windows, macOS, Linux as AppImage and Flatpak, and a Nix flake.

- The app identifier is `online.redshark.nasin`. It never changes, or updates would lose the progress.
- Apps carry all files and work offline from the first start. They have no service worker.

## Later

1. Android and iOS apps in the app stores, Linux apps on Flathub and in nixpkgs
2. More lessons for Kokanu and luka pona

## Technical direction

- React and TypeScript, built as an installable web app
- The web app is at https://nasin.redshark.online. GitHub builds every change on `main` into the branch `site`, and our web server fetches it every minute.
- Capacitor for Android and iOS, Tauri for Windows, macOS and Linux. GitHub builds all of them from a version tag.

- The chat asks Gemma 4 E4B on our own server, so it costs nothing per message. A small service in `server/` keeps the key and limits requests per person. It checks every answer and asks again until the words and the sentence structure are right.

## Data model rules

- Keep the **interface language** (English, German) separate from the **language being learned** (Toki Pona, Kokanu, luka pona).
- Courses, words, scripts and progress always belong to one learned language.
- A style of Toki Pona is a variant of Toki Pona, not a separate language. The chosen signs are saved per learned language.
- Do not assume that a learned language is written. luka pona is signed and has its own grammar.

## Licensing rules

- Our own code is MPL-2.0.
- Wasona's `content/` and the Linku data are CC BY-SA 4.0: credit them, link the license, state changes, and keep adapted content under the same license.
- Do not copy code from Wasona's `src/`. It is GPL-3.0, which can conflict with the Apple App Store terms.
- Keep imported content in its own directory, apart from our code.
- Lesson 1 plays each letter inside a word recorded by Linku. Wasona's single-letter recordings come from mixed sources.
- Lesson 2 uses our own example sentences, checked by a fluent speaker. The poem Wasona quotes has no clear license.

## Open questions

- Data protection of the chat. Messages go to our server, which stores and logs none of them.
- Design system: type, components and picture style. Drafts are on the [design canvas](https://claude.ai/artifact/MZQfVpmxEb44HWTd1CqTAT).
- Trademark check for the name "Nasin" before a store release. On 2026-12-24 no app of that name turned up, but a US trademark in class 9 (registration 6813268). The working store title is "Nasin – Learn Toki Pona".
