<img src="assets/icon.svg" width="64" height="64" alt="">

# Nasin

A calm, modern app for learning Toki Pona, and later its styles and related languages.

*nasin* means "way, method, style" in Toki Pona. It is also the word the community uses for the different ways people speak the language.

**Status:** in development. Try it at [nasin.redshark.online](https://nasin.redshark.online). It teaches all lessons of the Wasona course, with flashcards and a dictionary. See the [product plan](docs/PLAN.md).

## Development

```sh
npm install
npm run dev      # development server
npm run check    # types, tests and build
npm run preview  # serves the build
```

## Install

Use it in the browser at [nasin.redshark.online](https://nasin.redshark.online), or get an app from the [releases](https://github.com/redshark-dev/nasin/releases):

| System | File | Good to know |
| --- | --- | --- |
| Android 8 or newer | `nasin-android.apk` | Android asks you to allow installs from your browser or file app. |
| Windows | `nasin-windows-setup.exe` | SmartScreen warns because the file is not signed: More info, then Run anyway. |
| macOS, Apple silicon and Intel | `nasin-macos.dmg` | macOS blocks the first start: System Settings, Privacy & Security, Open Anyway. |
| Linux | `nasin-linux-x86_64.AppImage` | Make it executable, then start it. |
| Linux with Flatpak | `nasin-linux-x86_64.flatpak` | `flatpak install --user nasin-linux-x86_64.flatpak` |
| Debian, Ubuntu | `nasin-linux-x86_64.deb` | `sudo apt install ./nasin-linux-x86_64.deb` |
| Nix | flake | `nix run github:redshark-dev/nasin` |
| iPhone, iPad | `nasin-ios-unsigned.ipa` | Sign it yourself, for example with AltStore. With a free Apple account it runs for 7 days. |

Progress stays on each device and does not move between the website and the apps.

## Release

Raise `version` in `package.json` and push a tag like `v0.1.0`. GitHub builds every app and collects them in a draft release. The same build runs on pull requests that touch the apps.

The Android and iOS projects are not in the repository: `native/prepare.mjs` creates them from the Capacitor template. Every icon comes from `native/icons`.

## Languages

The app is in English by default. German can be selected in the settings. Everything in this repository is written in English, except the German translations.

## Content sources

| Source | Used for | License |
| --- | --- | --- |
| [Wasona](https://github.com/wasona/wasona), `content/` only | Lessons and exercises | CC BY-SA 4.0 |
| [Linku](https://github.com/lipu-linku/sona) | Word recordings | CC BY-SA 4.0 |
| [nasin nanpa](https://github.com/etbcor/nasin-nanpa) | Sitelen pona font | MIT |

What we changed is listed in [content/toki-pona](content/toki-pona/README.md). Nasin's own code is under the [Mozilla Public License 2.0](LICENSE). Imported content keeps the licenses above.
