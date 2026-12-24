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

## Platforms

1. Web, installable and usable offline
2. Android and iOS
3. Windows, maybe

macOS, Linux and BSD are undecided. The web app should already run in their browsers.

## Languages

The app is in English by default. German can be selected in the settings. Everything in this repository is written in English, except the German translations.

## Content sources

| Source | Used for | License |
| --- | --- | --- |
| [Wasona](https://github.com/wasona/wasona), `content/` only | Lessons and exercises | CC BY-SA 4.0 |
| [Linku](https://github.com/lipu-linku/sona) | Word recordings | CC BY-SA 4.0 |
| [nasin nanpa](https://github.com/etbcor/nasin-nanpa) | Sitelen pona font | MIT |

What we changed is listed in [content/toki-pona](content/toki-pona/README.md). Nasin's own code is under the [Mozilla Public License 2.0](LICENSE). Imported content keeps the licenses above.
