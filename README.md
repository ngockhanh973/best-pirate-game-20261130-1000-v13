# EMBERWAKE — a pirate game (make.fun best-pirate-game-20261130-1000, v13)

Sail the brig **BRINE MERIDIAN** for Captain Ilsa Karrow. Trade is ballast:
cargo heels the ship and bends your cannon arc. Pick cargo at Copperlaw Reach,
then dump it mid-battle to level your guns, strike the Crimson Sloop, and tally
the voyage.

- **Shot 1 — sail:** heel 14°, speed 9.2 kn, wind NW 14 kt. The arc bends and misses.
- **Shot 2 — port:** pick 1 of 3 (cacao +12 crates for −180g, heel 14°→20°).
- **Shot 3 — battle:** dump 6 crates, heel 20°→9°, broadside −29 ×2, prize +1,400g.
- **Shot 4 — tally:** 1,240 − 180 + 1,400 + 640 − 240 = **2,860 gold**.

## Play

Serve `game/` (`node serve.ts`, then http://localhost:8130) and play in desktop
Chrome. Keyboard: **WASD** helm, **SPACE** fire, **C** dump cargo, **1/2/3** pick a
card, **ENTER** to move on. Mouse: click a card, click SAIL ON.

Staged screenshots: open `?shot=1..4` — each renders the exact canon snapshot.

## Files

- `game/index.html` — canvas + script tags + title only (14 lines)
- `game/src/` — 12 modules, one job each: `theme` (EMBERWAKE tokens), `canon`
  (economy + state machine), `sea` (sky, chart-grid water, wake, ripples),
  `ships` (brig + sloop), `guns` (arcs, target rings, muzzle, damage), `panels`
  (HUD, ballast, hint, footer), `nav` (6-port chart + compass), `voyage` /
  `voyagepaint` (shots 1–3 logic / paint), `debrief` / `debriefpaint` (shot 4),
  `play` (loop, staging, `render_game_to_text`, `advanceTime`)
- `main.ts` — hands the game in (copies `game/` + `screenshots/`, writes the dossier)
- `screenshots/` — 4 real renders of the game's own code, 1280×800
