# AURORA POST — 24 Sorties, 7 Terrains, 7 Aircraft, 12 Refits

[![make.fun · best-flight-game-20261219-1200](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/wfsbbb/aurora-post-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261219-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/wfsbbb/aurora-post-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261219-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261219-1200)

An original, offline flight game for a desktop browser, entered in the
[make.fun flight game bounty](https://make.fun/bounty/best-flight-game-20261219-1200).

**Fly the night mail.** You are the pilot of a fictional northern post
service: **24 sorties** across **7 terrains** (alpine peaks, emerald
coast, red canyon, harbour city, snowfield night, desert oasis,
volcano isle),
**7 aircraft**, **12 refits**, **6 liveries**, **6 mission types**
(ring runs, mail drops, rescue drops, photo recon, firefighting,
cargo), dawn-to-aurora-night skies, calm-to-storm weather, **3
difficulties** and **24 career feats**. Chase view with the aircraft
in frame, a lit six-gauge instrument panel, route map, warning lamps,
and altitude / speed / heading on the HUD. Fly every glowing ring, do
the job at the marked ring, then land low and centred on the lit
runway.

![Hangar: 24 sorties, 7 aircraft, refits](screenshots/1-hangar.png)
![Alpine dawn ring run](screenshots/2-alpine-rings.png)
![Coast dusk, runway ahead](screenshots/3-coast-runway.png)
![Snowfield aurora night mail](screenshots/4-aurora-night.png)

## Play

Open `game/index.html` in Chrome (or any desktop browser). No network,
no build step, no external assets.

- Pick a sortie, aircraft, difficulty, refit and livery → **TAKE OFF**
- Steer with `←→↑↓` or `WASD` (or drag with the mouse), `Shift`/`Ctrl`
  throttle, `Space` drops / photographs / douses at the marked job ring
- `C` copilot, `P` pause, `M` sound, `R` restart, `Esc` hangar
- Bullseyes and ring streaks score more; beat par time, save fuel,
  keep the hull whole — then grease the landing

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR` or `./out`)
and writes `dossier.json`:

```bash
node main.ts
```

## License

MIT — see `LICENSE`.
