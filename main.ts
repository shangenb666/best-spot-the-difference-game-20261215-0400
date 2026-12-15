// MENDLIGHT entry program (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file into the output
// directory ($MAKEFUN_OUTPUT_DIR or /output) and writes dossier.json
// with the vendored make.fun library. The output directory itself is
// never deleted or chmodded — only entries inside it are cleared, and
// chmod is attempted only on paths this program created, in try/catch.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function tryChmod(path: string): void {
  try {
    chmodSync(path, 0o755);
  } catch {
    // A read-only mount or foreign owner must not fail the hand-in.
  }
}

mkdirSync(out, { recursive: true });
// Clear only the entries inside the output directory, never the
// directory itself (the grader mounts it read-only at the top level).
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

cpSync(join(here, "game"), join(out, "game"), { recursive: true });
tryChmod(join(out, "game"));
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
tryChmod(join(out, "screenshots"));

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierPath = join(out, "dossier.json");
  writeFileSync(dossierPath, buildDossier(out, caps));
  tryChmod(dossierPath);
  console.log("MENDLIGHT: game/, screenshots/ and dossier.json written to " + out + " (6 scenes, 54 differences)");
} catch (err) {
  if (err instanceof DossierError) {
    console.error("MENDLIGHT: dossier refused: " + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
