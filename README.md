# The Marlowe Job

A noir museum-heist point-and-click in three rooms — steal the Opal Falcon before
morning. Remy Vale works the security office, the main gallery and the vault anteroom;
Gus, the night guard, remembers what you hand him and changes his tune (and his price)
accordingly. Brass key, lucky coin, glass cutter, flashlight, a four-digit code — the
puzzle chain is solved from the story, not by combining everything with everything.

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jlele12/pac2-marlowe-job/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jlele12/pac2-marlowe-job/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Desktop Chrome, mouse only, everything drawn in canvas — no assets, no network, no
build step. `game/index.html` is the page; `game/src/` holds one ES module per job:

| file | job |
| --- | --- |
| `config.js` | every tuning constant and layout band |
| `state.js` | the one mutable state, flags, inventory, objective tracker |
| `rooms.js` | the three rooms, their hotspots and exits, hit-testing |
| `logic.js` | the puzzle graph: what every click does |
| `dialogue.js` | Gus's dialogue tree; he remembers the coin |
| `art.js` | the painted scenes, Remy and Gus, lamplight and shadow |
| `ui.js` | inventory strip, objective tracker, dialogue box, cursor |
| `shots.js` | reproducible screenshot staging behind `?shot=` |
| `main.js` | boot, input, the render tick |

## Hand-in

`main.ts` copies `game/` and `screenshots/` and writes `dossier.json` with
`buildDossier` from the kit's `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The four screenshots in `screenshots/` are real renders of this game's own code taken
in headless Chromium via the `?shot=` staging — never edited. MIT licensed; original
names, art and writing throughout.
