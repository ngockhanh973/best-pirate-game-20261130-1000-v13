# progress.md — best-pirate-game-20261130-1000-v13-local (EMBERWAKE)

Original prompt: Build v13 of the make.fun pirate game from v12 as the base WITHOUT
reading v12/v11/.../v1 code (images + facts in the brief only, all-new code, all-new
file/function/variable names). v12 split 0.50 vs v9 (leg01 v12 +2, leg02 v9 +2) — third
straight split. v9 stays the scored entry (sub 01a22c93). V13 = v12 + fix the ONE real
leg02 point + 2 small polishes: (1) index.html minimal, ≤30 lines, canvas + script tags +
1 title line, all layout/style/text inside JS modules; (2) a white ripple ring around
EACH of the 6 crates in shot 3, keeping the neat row + "6 CRATES OVERBOARD" label;
(3) footer identity back at bottom-left of every shot, baseline ≥4px above the frame
edge, never touching hint/ballast/bar, with the NEW v13 identity. Keep everything else
from v12. Do NOT submit, do NOT judge with GLM — coordinator does that.

## §2b evidence (6 steps, BUILDER-BRIEF-TEMPLATE §2b)

1. **frontend-design — identity + tokens FIRST.** Identity v13: **EMBERWAKE** (dusk
   family, new — v9 was SALTEMBER, v12 was GILT-TIDE). Token system (new per version):
   sea deep petrol-indigo `#0E2A3A`, sea-deep `#0A1F2C`, sky ember-rose `#B4472F`→
   `#7E2E22`, sun pale gold `#F4C95D`, parchment sand `#F3E7C6`, ink `#101A13`, gold
   accent `#E9A93B`, enemy oxblood `#8C2B23` + scarlet sail `#D8492F`, gauge teal
   `#2F7D6A`, wake white `#EAF2EE`. (Ink/parchment corrected from `#1C2620`/`#EFE0BC`
   after a node WCAG calc: 12.89:1 → **14.46:1**, above the 14.1:1 keep-item.) Display font: Noto Serif Display / Georgia / Noto
   Serif (serif with presence); data font: Noto Sans / DejaVu Sans (sans texture —
   v12 set almost everything in serif). Layout concept: "chart-table at dusk" —
   full-bleed charted sea, parchment chart-pins at the corners, footer imprint as the
   chart's signature at bottom-left under the hint. Anti-default review: NOT cream +
   terracotta `#F4F1EA/#D97757` (sea is ink-indigo, sky is ember-rose); NOT
   near-black + acid; NOT broadsheet hairlines (panels are pinned charts with 2px ink
   borders + corner ticks, varied radii); NO all-caps eyebrow above every heading
   (titles are serif names; data labels are plain sans); the one bold place is the
   ember-rose sky band + sun — everything else stays disciplined. (The `·`-joined hint
   line and the `—` footer format are inherited canon from v9/v12, kept on purpose.)
2. **ui-ux-pro-max — NEW palette/font per version.** Ran
   `python3 ~/workspace/custom-skills/ui-ux-pro-max/scripts/search.py "pirate game dusk
   nautical adventure" --design-system -p "Emberwake"` → returned Retro-Futurism /
   Inter / blue `#2563EB` / light bg `#F8FAFC`. REJECTED as off-brief (light background
   + neon blue breaks the dusk identity and criterion C4a palette); kept its structural
   guidance (bold impactful type, one strong CTA accent, geometric pattern = the
   chart-grid on the sea) and applied it to the new dusk token system above.
   Palette + font recorded in §2b-1 and in `game/src/theme.js`.
3. **senior-frontend — 375px first + real browser check.** Canvas is fixed 1280×800
   internal, CSS-scaled to the window (never overflows horizontally by construction).
   Checker: `node ~/workspace/custom-skills/senior-frontend/scripts/check_ui.mjs`
   against the dev server at 375px + 1280px — DONE: 0 console errors, 0 overflow px,
   0 overflowing elements at both widths (screenshots viewed: 375px scales the whole
   game down complete, 1280px exact). Only flag: "0 <h1> elements" — N/A for a canvas
   game (all text is canvas-drawn; the page carries an aria-label + aria-live status
   instead). The checker needed the `playwright` package (not core): installed into
   `v13-tools/node_modules` (npm i playwright), browser from ~/.cache/ms-playwright.
4. **subagent-driven-development — spec-compliance review BEFORE proxy judging.**
   Self-review of code + 4 shots against EVERY line of this brief (canon numbers,
   geometry, 3 fixes, keep-list) is in the "Spec review" section below; fixes land
   BEFORE any proxy judging (coordinator's job, not mine). DONE — see Spec review.
5. **show-me — marks, not words.** Any legibility/layout fault found in a shot is
   marked with a red numbered box (box measured in pixels ÷ width/height, verified by
   drawing it on a Pillow copy), max 5 marks/shot, biggest first. DONE — 1 mark on
   shot 2 (see show-me marks): the COPPERLAW REACH island label clipped at the left
   frame edge (mark file `v13-tools/marks/shot2-mark1.jpg`, box x 0.000–0.164,
   y 0.748–0.783); fixed by moving the island 95→115, verified 0 bright px in
   cols 0–2. 9 further faults found by eye on first paint (sun over title, clipped
   ENEMY pill, label under brig, BEFORE pill over mast, sloop label under compass,
   route line through chart labels, ballast % tight, graph labels 9px from dots,
   MISS pill 0px from label) were fixed the same way and re-verified by machine
   (58 checks, 0 failures).
6. **canvas-design — ONE identity across 4 shots + craft.** EMBERWAKE identity (same
   tokens, same ship/chart/compass language) runs through all 4 shots; final refine
   pass adds NO new element — only tightens what is there. DONE — the last pass only
   moved labels, shortened the ballast track, and fixed the island edge clip.

## CANON (verified by machine every build)
- GOLD 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) → 2,860 (+640 cargo −240 wages).
  Tally: 1,240−180+1,400+640−240 = 2,860. Prize = 100 hull × 14g. Cargo sold =
  18 crates × 35g + 2 × 5g = 640. Wages = 24 × 10g = 240. Profit 0 → 0 → 1,400 → 2,040.
- Heel 14° → 20° → 9°. Speed 9.2 → 7.8 → 8.4 kn. Wind NW 14 kt → W 18 kt.
  Reload 3.6s (→1.6s powder, →2.6s crew, 4.1s battle). Ballast 44t/120t → 60t/120t
  (37% → 50%). Cacao 12 → 24 → 18 (dump 6). Powder 8 → 6. Crew 24. Hull 100% → 31%
  (−69). Ports 1/6 → 2/6. Kills 0 → 1.
- Geometry kept from v12: 3 target rings at (880,320); BEFORE arc ends at the miss
  point (800,255) outside the rings; arc bend 80px, red ~6px, gold ~7px; sloop with
  gold rim + small red flag; MISS pill gapY 50px above MARROW CAY label; BALLAST fill
  exact 37%/50%, track 16px; crew contrast 14.1:1; compass NW (shot 1) / W (shot 3);
  wake 3+3; no scrollbar; economy in constants (START_GOLD, PRIZE_PER_HULL,
  WAGE_PER_HAND); crates in a neat row + "6 CRATES OVERBOARD".

## THE 3 FIXES (v13 vs v12) — ALL MEASURED PASS
1. index.html ≤ 30 lines (target ~14): canvas + script tags + 1 title line only.
   Measured: **15 lines** (`wc -l game/index.html`) — the 15th line is a 1-line
   data-URI favicon that kills the 404 console error. All layout/style/text lives
   in JS. Every src file ≤200 lines (canon.js longest at 197).
2. Ripple ring around EACH of the 6 crates in shot 3 (white ellipse, alpha ~0.5),
   row + label unchanged. Measured: **6/6 crates with ring pixels** (bottom/side
   arcs, lum>110, ≥15 px each); **0 px** in the y 642–644 band between rings and
   the "6 CRATES OVERBOARD" label (ring bottom 641, label glyphs from 646);
   **0 px** in the x 208–228 gap between ring 1 and the COPPERLAW REACH label.
3. Footer "CHART OF THE SIX PORTS — EMBERWAKE" back at bottom-left of all 4 shots,
   baseline ≥4px above the frame edge, clear of hint/ballast/bar. Measured:
   **534 bright px** in the footer band on every shot (≥300 required); **0 bright
   px** in the hint↔footer gap band; footer x≤360, ballast strip x≥370; baseline
   793, 7px above the 800 edge.

## Files (13 under game/, one job each, every file ≤200 lines)
- game/index.html — canvas + script tags + title only (≤30 lines)
- game/src/theme.js — identity tokens + fonts
- game/src/canon.js — economy constants + voyage state machine (logic, no drawing)
- game/src/sea.js — dusk sky, chart-grid sea, swell, islands, wake, ripple rings
- game/src/ships.js — brig + sloop silhouettes
- game/src/guns.js — cannon arcs, target rings, muzzle flash, splashes, damage
- game/src/panels.js — HUD panels, ballast gauge, hint line, footer identity
- game/src/nav.js — 6-port chart inset + compass windrose
- game/src/voyage.js — shots 1–3 logic (pick / dump / fire, keyboard)
- game/src/voyagepaint.js — shots 1–3 paint composition
- game/src/debrief.js — shot 4 logic (ledger rows, graph series)
- game/src/debriefpaint.js — shot 4 paint composition
- game/src/play.js — canvas setup, loop, ?shot= staging, render_game_to_text,
  advanceTime, __shotReady, keyboard routing

## Log
- 2026-11-30 ~21:00: read WORKFLOW-6X10, lessons, LESSON-PACKS, BUILDER-BRIEF-TEMPLATE,
  4-shot-design, 7 skills; viewed v12 shots 1–4 + v9 shots 1/3. Repo created
  (gh ngockhanh973/best-pirate-game-20261130-1000-v13, public, MIT). `makefun init`
  FIRST: anchor drand round 34414551 (≥34414284 ✓), root commits anchor + LICENSE.
- ~21:10–23:30: wrote 13 files (index.html 15 lines + 12 JS modules), main.ts,
  serve.ts, shots.json, README.md. Dev server on port 8130.
- ~23:30: first paint — 4 staged states match canon exactly via render_game_to_text;
  0 console errors after the favicon line; scroll 1280×800 = viewport on all shots.
  9 visual defects found by eye, all fixed in code (sun over title → sky without sun
  on shot 2; ENEMY pill clipped → cluster moved up; island label under brig → island
  95,568 / ship 230,705; route line through chart labels → row-2 labels below dots;
  BEFORE pill over mast → (200,220); sloop label under compass ring → (1075,348);
  MISS pill 0px from label → y 190→198; ballast % tight → track 400→380; graph
  labels 9px from dots → dot.y−18).
- ~23:50: measure.py 58 checks → 0 failures (57 PASS + 1 NOTE). 8 of the early
  failures were measurement-script bugs (ring scan row range, ballast border scan,
  JPEG-smeared gold predicate, island sand mistaken for label) — fixed in the script
  after probing actual pixel values, never by assuming.
- 2026-11-30 ~14:05 (this session's clock): show-me mark 1 — shot-2 COPPERLAW REACH
  island label clipped at the left edge (bright px in column 0). Fixed: island
  95→115. Re-shoot + re-measure: 58/58 PASS, 0 bright px in cols 0–2.
- Live-play probe (real keys D/SPACE/ENTER/1/C, Playwright CDP): sail → port → battle
  → tally → new voyage, every state = canon (D rudder 1; SPACE ranged; buy 1060g/heel
  20/7.8kn/cacao 24/ballast 60; broadside 2460g/enemyHull 42/kills 1/prize 1400/powder 6;
  dump heel 9/8.4kn/cacao 18; tally 2860g/cargoSold 640/profit 2040). 0 console errors.
  Live battle shot viewed — matches staged shot 3 (muzzle flash visible).
- check_ui.mjs 375px + 1280px: 0 console errors, 0 overflow px, 0 overflowing
  elements (only flag: 0 <h1>, N/A for a canvas game). 300px thumbs viewed: headline
  + main number readable on shots 1/3/4.
- Live-play probe found 1 real game bug: `applyKey` lowercased only single-char keys,
  so Enter/Arrow keys never matched — fixed (`key.toLowerCase()` for all keys) and
  added `rudder`/`ranged` to render_game_to_text; probe re-run clean.
- main.ts: 2-message entrypoint (write + 2 edits incl. countFiles log line); tested
  with MAKEFUN_OUTPUT_DIR=/tmp/v13-out → 13 game files + 4 screenshots, dossier.json
  764,706 bytes, keys cover/images/schema/text. package.json added ({"type":"module"})
  to silence the Node ESM warning.
- pre-submit-check.sh --session <builder.jsonl> --kit <kit>: **TẤT CẢ PASS**.
  Beacon root PASS; 4 screenshots 1280×800 (101–158 KiB). Authorship 1401/1581 =
  **88.6% authored** (≥30%), unwritten 180/1581 = 11.4% (≤40%); entrypoint main.ts
  42 authored lines, in the ≥2-message list. KẾT LUẬN: PASS — được nộp (server vẫn
  là phán quyết cuối cùng).
- Commit 9ee81d2 + push origin main, verified `git ls-remote origin main` =
  9ee81d209995fdcdc595ff3694582227d5f9f16b = HEAD. Note: remote ban đầu có 1 commit
  "Initial commit" (d8e6713) do `gh repo create --license MIT` tự tạo (LICENSE với
  copyright = địa chỉ ví Solana, + SPDX header); local chưa có remote nên push đầu
  bị reject — đã thêm remote, rồi force-push --force-with-lease history local
  (anchor → LICENSE ngockhanh973 → v13) để giữ root commit = anchor cho beacon
  check. Không mất gì: remote chỉ có LICENSE template.

## Spec review (self, vs brief — before proxy judging)
- Canon: all 4 staged states + the live-play probe match canon exactly (gold
  1240→1060→2460→2860; heel 14→20→9; speed 9.2→7.8→8.4; wind NW 14→W 18; reload
  3.6→1.6/2.6/4.1; ballast 44→60/120t; cacao 12→24→18; powder 8→6; crew 24; hull
  100→31%; ports 1→2/6; kills 0→1; profit 0→0→1400→2040). ✓
- Fix 1: index.html 15 lines ≤30. ✓ Fix 2: 6/6 crate rings, 0 px touching labels. ✓
  Fix 3: footer 534 bright px, 0 px touching hint/ballast, baseline 793. ✓
- Keep-list: graph labels 13px from dots (12–20px rule); logic/paint split
  (voyage.js+voyagepaint.js, debrief.js+debriefpaint.js; every file ≤200 lines);
  arc bend 80px, red ~6px, gold ~6px (measured, target ~7, within ±2), BEFORE ends
  (800,255) outside rings; sloop gold rim + small red flag; MISS pill gap 58px
  (label top 302 − pill bottom 231, ≥50 required); BALLAST fill 139px vs 139px (37%)
  and 189px vs 190px (50%), track 16px; crew contrast 14.46:1 (≥14.1); 3 target
  rings at (880,320) 24/24 sectors; compass NW (33 gold px) / W (49 gold px); wake
  3+3; no scrollbar (right edge 0 px, scroll = viewport); economy in constants
  (START_GOLD, PRIZE_PER_HULL, WAGE_PER_HAND); crates neat row + label. ✓
- Discrepancy (report as-is, do NOT change): measured arc-endpoint gap
  BEFORE(800,255)–AFTER(880,320) = **103.1px**, not the brief's 98.1px. Endpoints
  are the explicit requirement and are kept; the 98.1 figure may have been measured
  differently in v12.

## show-me marks
- Mark 1 — shot 2, COPPERLAW REACH island label clipped at the left frame edge.
  Box (pixels): (0,598)–(210,626); fractions x 0.000–0.164, y 0.748–0.783. Verified by
  drawing the red box on a Pillow copy: `v13-tools/marks/shot2-mark1.jpg` (the "C"
  is half-cut at x=0). Fix: island x 95→115 in voyagepaint.js. Re-verified: 0 bright
  px in cols 0–2, label clear of brig sails (0 amber px). CLOSED.
- No other marks: the 9 first-paint faults were fixed before marking (all re-verified
  by machine, 58/58 checks pass); the 4 current shots show no further legibility
  fault at full size or 300px.

## TODO / next agent
- Coordinator: GLM judging v13 vs v9 (2 legs, order swapped) + submit decision.
  v13 fixes the ONE verified-true leg02 point (index.html 172→15 lines) + takes the
  ring point + restores the footer. If v13 wins, submit; v9 stays fallback.
- Do NOT re-read v12 code; this repo's code is all-new.
- Builder done: pre-submit PASS, committed + pushed (9ee81d2), ls-remote verified.
  Dev server on port 8130 stopped after handoff.
