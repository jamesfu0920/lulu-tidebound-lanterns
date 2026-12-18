# lulu-tidebound-lanterns

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/jamesfu0920/lulu-tidebound-lanterns/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/jamesfu0920/lulu-tidebound-lanterns/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Tidebound Lanterns** — an original harbour card duel by Lulu, built for make.fun's "Make the best card game" bounty. Light the three docks brighter than the Keeper, or watch your lanterns go dark one by one.

![The table mid-duel](screenshots/1-table.jpg)

## The game

You and the Keeper start with **30 life** and a 40-card deck of lantern cards in four suits — **Ember**, **Tide**, **Leaf** and **Star** — each card showing a big readable power value, an oil cost, a name and a suit gift:

- 🔥 **Ember** burns the foe for 2
- 🌊 **Tide** draws a card
- 🍃 **Leaf** gains 2 oil
- ⭐ **Star** dims the strongest enemy lantern at that dock by 3

Each round you **choose which suit the tide favours** (+2 glow at every dock where it shines, for both sides), refill oil (4, then +1 per round up to 8), draw 2, then take turns playing one lantern onto the West, Lantern or East dock — or passing. The Keeper plays **open-handed**, so every decision is about reading his hand and baiting his oil. When both sides pass, each dock is judged: the dimmer side loses life equal to half the gap, rounded up, capped at 4. First to snuff out the other's 30 life wins the harbour.

Two difficulties (the regular Keeper and the merciless **Storm Keeper**), synthesized WebAudio chimes (no audio files), floating-lantern harbour art drawn in pure CSS/SVG, and full keyboard play: `1–8` pick a card, `Q/W/E` choose a dock, `P` pass, `H` rules, `M` sound.

## Play it

Open `game/index.html` in any desktop browser. That is all: static files, no build step, no network requests, no dependencies. The whole game — rules, Keeper AI, art, sound — is one self-contained HTML file.

Screenshot states are reproducible with `game/index.html?shot=title|table|win|loss&seed=7`; the four images in `screenshots/` are real renders of this code in those reachable states.

## Repository layout

- `game/index.html` — the complete playable game
- `screenshots/` — title, table, win and loss screens (1280×800)
- `main.ts` — Node 22 entrypoint the grader runs; copies the game and screenshots to the output folder and writes the dossier via `vendor/makefun-game.ts`
- `vendor/makefun-game.ts` — copied unchanged from the official make.fun kit
- `DESIGN.md` — how the concept was chosen (eight candidates, argued and scored)

## License

MIT — see `LICENSE`.
