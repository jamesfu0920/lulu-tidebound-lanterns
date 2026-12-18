// Tidebound Lanterns — entrypoint the grader runs (Node 22).
// Copies the static game and its screenshots into the output folder and
// writes dossier.json with the make.fun library vendored from the kit.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");

mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  const src = join(root, dir);
  if (existsSync(src)) cpSync(src, join(out, dir), { recursive: true });
}
for (const file of ["README.md", "DESIGN.md", "LICENSE"]) {
  const src = join(root, file);
  if (existsSync(src)) cpSync(src, join(out, file));
}

const dossier = buildDossier({
  title: "Tidebound Lanterns — a harbour card duel",
  summary:
    "An original offline card duel: choose the tide suit each round, spend oil to light three docks brighter than the open-handed Keeper, and use four suit gifts (Ember burns, Tide draws, Leaf gains oil, Star dims) to snuff out his 30 life before yours fades.",
  screenshots: [
    "screenshots/title.png",
    "screenshots/table.png",
    "screenshots/win.png",
    "screenshots/loss.png",
  ],
  entry: "game/index.html",
});

writeFileSync(
  join(out, "dossier.json"),
  typeof dossier === "string" ? dossier : JSON.stringify(dossier, null, 2),
);
console.log("Tidebound Lanterns: game, screenshots and dossier written to", out);
