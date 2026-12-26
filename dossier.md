# Snowy Night, Warm Hearts — dossier

## What it is
A complete, original open-world delivery game set in a snowy New York
neighborhood at night. You play the neighborhood helper with a glowing heart.
Cross the whole map (2600×1800 world) on foot or by bike and finish six acts
of kindness in order:

1. Community Kitchen — pick up hot meals
2. Senior Residence — deliver a hot meal
3. Coat Station — pick up winter coats
4. Subway Entrance — guide a lost family to the train
5. Warming Center — deliver coats & soup
6. Harbor Bridge — watch the snow stop at dawn

## How to play
- Open `game/index.html` in a desktop browser. Fully offline, static files,
  zero network requests.
- WASD / arrow keys / mouse click: move · E: interact · B: toggle bike ·
  R: play again after the ending.
- A golden dotted route, a pulsing heart marker, and a live minimap always
  show the current task. HUD tracks tasks, what you are carrying, hearts
  earned (6), and score. Ending screen shows time and score with a restart.

## World & art
- Original Canvas-drawn art: snow-covered streets with lit windows, roads
  with lane markings, a harbor with moving water lines, trees, falling snow,
  46 wandering neighbors in varied coats, six named landmarks with icons.
- Original WebAudio-synthesized chimes (no audio files, no samples).
- No commercial-game assets, names, or readable brand marks anywhere.
- Demo states for judges/screenshots: `game/index.html?shot=1..4`
  (map overview / meal delivery / bike crossing / ending).

## Files
- `main.ts` — Node 22 build entry; `node main.ts` writes the game to `out/`.
- `game/index.html` — the entire playable game (single static file).
- `screenshots/` — 4 real renders of the game's own drawing code running
  (Node canvas runtime; the sandbox Chrome was policy-blocked for headless use).

## To be added by the submitter (not included here)
- `vendor/makefun-game.ts` — copy unchanged from the official make.fun kit.
- The AI session transcript bundle for the build session.
- Account registration and submission on make.fun (owner's account).

## License
MIT (original code and art in this entry).
