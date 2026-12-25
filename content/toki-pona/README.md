# Toki Pona content

Everything in this folder except `strokes.ts` is under [CC BY-SA 4.0](LICENSE), apart from the rest of the repository.

| Source | What we use | License |
| --- | --- | --- |
| [Wasona](https://github.com/wasona/wasona) by kala Asi and contributors, commit `bcf3d09a3e149db6647a5b31368e594fac636a43` | Lesson texts, example sentences and exercises, English and German | CC BY-SA 4.0 |
| [Linku](https://github.com/lipu-linku/sona) | Word recordings, spoken by kala Asi (2023); for lesson 30 the glyph survey of 2025 and the notes on `ali`, `kin`, `namako` and `oko` | CC BY-SA 4.0 |
| [nasin nanpa](https://github.com/etbcor/nasin-nanpa) by jan Itan, commit `3dd1926171344e16e1804afaa7131a4fff5eacfe` | The shapes in `strokes.ts`, traced by us line by line. The order of the lines is our own | [MIT](../../src/fonts/LICENSE) |

## Changes to the Wasona lessons

- Every lesson is split into short parts with one new thing per card. Rules became questions; the texts are shortened and reworded.
- Exercises with a single word ask for four words at a time.
- An introduction with 6 cards comes before lesson 1.
- Lesson 1 plays each letter inside a word instead of the single-letter recordings.
- Lesson 2 uses our own example sentences instead of the poem.
- Lesson 29 is our own ending instead of the song.
- Lesson 30 is our own. The second signs it shows are used by at least 40 % in the glyph survey: `sewi`, `kala`, `akesi`, `uta`, `namako`. The numbers follow [sona pona](https://sona.pona.la/wiki/Numbers). No fluent speaker has checked it yet.
- The story in lesson 10 is read line by line and plays our word recordings. The audio of the story has no license and is not included.
- Exercise left out: `ma Tuki li waso ala.` / `ma Esen li moku ala.` in lesson 14, a pun that differs between English and German.
- The German text of `waso li lon tomo moku.` in lesson 8 belonged to another sentence and is replaced.
- Mistakes and clumsy wording in the translations are corrected, mostly in German, for example "San Fransisco", "im Bezug auf", "erblindet mich" and the meaning of `mi tu li kama wan.`
- For the practice "Transform", 38 lines of the lessons are cut into pieces, with our own wrong answers and slightly changed translations.
- The pages under "See also" are not included yet.

## Checked on 2026-12-25

Every word, line and explanation was compared with Wasona, the official book and the usage survey in the [Linku data](https://github.com/lipu-linku/sona/tree/main/data/words), its reverse dictionary and [sona pona](https://sona.pona.la). The hints about signs were compared with the font.

A fluent speaker should still decide:

| Where | Question |
| --- | --- |
| 9b, 9c, 9d | `kama` before a word as "to start". Wasona says so, the official book only has to become, to manage to. |
| 9b, 9c, 12b | `alasa` before a word as "to try". Most people use it, the official book only has `lukin`. |
| 12a, 19b | `pona o tawa sina` as "thank you". Only Wasona says so, Linku has `pona`. |
| 15a, 15b | `kepeken` without `e`. Speakers disagree. |
| 24c | `mi pakala lawa.` as a second answer for "I have a headache". Only in Wasona. |
| 27b | `lukin pakala` as "a black eye". Only in Wasona. |
| 6d, 16d, 21c, 26b | Our own second answers, above all `esun mute li lon nasin ni tomo.` and `tomo mute esun li lon nasin ni.` in 16d. |
| `find.ts` | Search words that usually need a second word: sad, loud, rain, knife, here, order. |
| `changes.ts` | Whether each wrong answer is really wrong. |
| Lesson 30 | All of it. |
