# mendlight-entry

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shangenb666/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shangenb666/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**MENDLIGHT** — spot-the-difference where the right picture is a forgery that
heals. Every difference you find is sewn shut with a dashed gold stitch ring
on both panels, and the altered object visibly reverts to the original: the
red lighthouse lamp warms back to gold, the erased gull returns, the pier
sign reads PIER 9 again.

## How it plays

- **6 canvas-painted scenes, 54 named differences** — Dawn Harbor (7),
  Café Terrace (8), Night Garden (9), Mountain Station (9), Market Square
  (10), Observatory Roof (11). Every scene is drawn in code with
  deterministic seeded detail; no images, no network.
- **Thread economy** — a mend earns +6 gold thread; a mistaken click frays
  the canvas (−8 seconds, −8 thread, streak lost, red ✗); a hint costs 12
  thread and shimmers gold around one remaining lie.
- **Clock and par** per scene, a streak multiplier up to ×5, time bonus on
  completion, and 1–3 stars per canvas.
- **Mend ledger** names every lie as you sew it shut, with the remaining
  count always on screen.
- **Atlas of Mends** — scene cards with best stars; **Mend Audit** — a
  per-scene ledger of mended / frays / hints / thread / time / stars with
  totals and an S–C tailor's grade.
- **Controls** — click either picture (both accept stitches), or drive the needle with arrow keys,
  `Tab` to switch picture, `Enter` to stitch, `H` for a hint, `1`–`6` for
  scenes, `A` atlas, `U` audit. Procedural WebAudio stitch, fray, hint and
  fanfare sounds.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
# hand-in build:
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `$MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` via the vendored `vendor/makefun-game.ts`. Screenshot states
are preset with `?shot=play1|play2|atlas|audit` (see `shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
