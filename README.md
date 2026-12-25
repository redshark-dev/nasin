<div align="center">

<img src="assets/icon.svg" width="88" height="88" alt="">

# Nasin

A calm, modern app for learning Toki Pona, one small step at a time.

**[Open the app](https://nasin.redshark.online)** · [Install](#install) · [Contribute](#contribute)

[![CI](https://github.com/redshark-dev/nasin/actions/workflows/ci.yml/badge.svg)](https://github.com/redshark-dev/nasin/actions/workflows/ci.yml)
[![License: MPL 2.0](https://img.shields.io/badge/license-MPL_2.0-a5803f)](LICENSE)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/screenshots-dark.webp">
  <img src="assets/screenshots-light.webp" width="860" alt="The home screen with the next lesson, a lesson card with 2 signs, and the dictionary">
</picture>

</div>

Toki Pona is a language of about 130 words, created by Sonja Lang in 2001. *nasin* means "way, method, style" in it. It is also the word the community uses for the different ways people speak the language.

## What it does

- **Short lessons.** 30 lessons in parts of at most 10 cards, from the first word to stories and chats. You guess first and get the rule afterwards.
- **Real voices and signs.** Every word has a recording and its sign in *sitelen pona*, the script made for Toki Pona.
- **Calm practice.** Flashcards that return after growing breaks, listening, building and transforming sentences, reading signs and writing them by hand, and a chat in Toki Pona with an AI. No streaks, points or reminders.
- **A dictionary** that finds words from Toki Pona, English and German.
- **Offline.** Once loaded, lessons, dictionary and practice need no connection. Only the chat does.
- **Private.** No account and no tracking. Progress stays on your device.
- **Two more languages.** A first course in [Kokanu](https://en.kokanu.com), without sound, and one in [luka pona](https://luka.pona.la), the sign language of the Toki Pona community.

The app is in English and German.

**Status:** a preview that is still growing. Fluent speakers have not checked everything yet: see the open questions for [Toki Pona](content/toki-pona/README.md#checked-on-2026-12-25), [Kokanu](content/kokanu/README.md) and [luka pona](content/luka-pona/README.md).

## Install

It runs in the browser at [nasin.redshark.online](https://nasin.redshark.online), where you can also add it to your home screen. There are apps, too, on the [releases page](https://github.com/redshark-dev/nasin/releases):

| System | File | Good to know |
| --- | --- | --- |
| Android 8 or newer | `nasin-android.apk` | Android asks you to allow installs from your browser or file app. |
| iPhone, iPad | `nasin-ios-unsigned.ipa` | Sign it yourself, for example with AltStore. With a free Apple account it runs for 7 days. |
| Windows | `nasin-windows-setup.exe` | SmartScreen warns because the file is not signed: More info, then Run anyway. |
| macOS, Apple silicon and Intel | `nasin-macos.dmg` | macOS blocks the first start: System Settings, Privacy & Security, Open Anyway. |
| Linux | `nasin-linux-x86_64.AppImage` | Make it executable, then start it. |
| Linux with Flatpak | `nasin-linux-x86_64.flatpak` | `flatpak install --user nasin-linux-x86_64.flatpak` |
| Debian, Ubuntu | `nasin-linux-x86_64.deb` | `sudo apt install ./nasin-linux-x86_64.deb` |
| Nix | flake | `nix run github:redshark-dev/nasin` |

Progress does not move between the website and the apps.

## Development

You need [Node.js](https://nodejs.org) 24.

```sh
git clone https://github.com/redshark-dev/nasin.git
cd nasin
npm ci
npm run dev      # development server
npm run check    # types, tests and build, the same as CI
npm run preview  # serves the build
```

| Folder | What is in it |
| --- | --- |
| `src/` | The app in React and TypeScript. Logic sits in plain functions with a test beside them. |
| `content/` | One folder per course: lessons, words, recordings and their sources |
| `native/`, `src-tauri/` | What the phone and desktop apps add |
| `docs/PLAN.md` | [Goal and decisions](docs/PLAN.md). Read it before you change something. |

**Release:** raise `version` in `package.json` and push a tag like `v0.1.0`. GitHub builds every app and collects them in a draft release. The Android and iOS projects are not in the repository: `native/prepare.mjs` creates them from the Capacitor template.

## Contribute

- **You speak Toki Pona, Kokanu or luka pona well?** Your eye helps most. Tell us about anything that sounds wrong in an [issue](https://github.com/redshark-dev/nasin/issues/new/choose), or start with the open questions above.
- **Something does not work?** Open an issue with your device and browser.
- **You want to change code?** Open an issue first, then a pull request that closes it. [AGENTS.md](AGENTS.md) has the rules for code, tests and commits, for people and agents alike. Everything here is in English, except the German translations.

## Sources and licenses

Nasin's own code is under the [Mozilla Public License 2.0](LICENSE). What comes from others keeps its license:

| Source | Used for | License |
| --- | --- | --- |
| [Wasona](https://github.com/wasona/wasona) by kala Asi and contributors, `content/` only | Toki Pona lessons and exercises | CC BY-SA 4.0 |
| [Linku](https://github.com/lipu-linku/sona) | Word recordings by kala Asi, word data | CC BY-SA 4.0 |
| [Linku](https://github.com/lipu-linku/ijo) by jan Olipija and others | Sign videos for luka pona | CC BY-SA 4.0 |
| [sona open pi luka pona](https://seka.pona.la/videos/watch/ve8tx8r8E8bRHyLCRhRkY5) by jan Lakuse | Sign videos for luka pona | CC BY-SA 4.0 |
| [nasin nanpa](https://github.com/etbcor/nasin-nanpa) by jan Itan | Font for sitelen pona | [MIT](src/fonts/LICENSE) |
| [Atkinson Hyperlegible Next](https://github.com/googlefonts/atkinson-hyperlegible-next) | Typeface | OFL 1.1 |

What we changed is listed in [content/toki-pona](content/toki-pona/README.md) and [content/luka-pona](content/luka-pona/README.md).

Thank you to everyone in the Toki Pona community. Nasin is an independent project.
