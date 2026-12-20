// AURORA POST entry program (Node 22, standard library only).
// Copies the offline game and its screenshots to the output directory
// and writes a dossier describing the entry. No network access.
import { copyFileSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, 'out');

function copyDir(from: string, to: string): string[] {
  if (!existsSync(from)) return [];
  mkdirSync(to, { recursive: true });
  const copied: string[] = [];
  for (const name of readdirSync(from).sort()) {
    if (name.startsWith('.')) continue;
    copyFileSync(join(from, name), join(to, name));
    copied.push(name);
  }
  return copied;
}

const game = copyDir(join(here, 'game'), join(out, 'game'));
const screenshots = copyDir(join(here, 'screenshots'), join(out, 'screenshots'));
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'dossier.json'), JSON.stringify({
  name: 'AURORA POST — 24 Sorties, 7 Terrains, 7 Aircraft, 12 Refits',
  summary: 'An original offline flight game: fly the night mail and rescue routes of a fictional northern post service. 24 sorties across 7 terrains (alpine, coast, canyon, harbour city, snowfield, desert oasis, volcano isle), 7 aircraft, 12 refits, 6 liveries, 6 mission types (ring runs, mail drops, rescue drops, photo recon, firefighting, cargo), dawn/noon/dusk/night skies with aurora, calm-to-storm weather with gusts and rain, 3 difficulties and 24 career feats. Chase view with the aircraft in frame, a lit six-gauge instrument panel (altitude, speed, heading, attitude, fuel, hull), route map, warning lamps, and a HUD showing altitude, speed and heading. Fly every glowing ring, do the job at the marked ring, then land low and centred on the lit runway.',
  how_to_play: 'Open game/index.html in a desktop browser. Pick a sortie, aircraft, difficulty, refit and livery, press TAKE OFF. Steer with arrow keys or WASD (or drag), Shift/Ctrl for throttle, Space to drop/photograph/douse at the marked job ring, C for copilot, P pause, M sound, R restart, Esc back to the hangar.',
  features: [
    '24 named sorties with story briefings across 7 recognisable terrains: alpine peaks, emerald coast, red canyon, harbour city, snowfield night, desert oasis, volcano isle',
    '7 aircraft with distinct speed/agility/hull/fuel stats, 12 refits that change the flight model, 6 liveries, 3 difficulties',
    '6 mission types: ring runs, mail drops, rescue drops, photo recon, firefighting water drops, cargo delivery — each ending in a graded runway landing',
    'Chase view, aircraft large in frame with banking, nav lights and strobe; lit instrument panel with altitude/speed/heading/attitude/fuel/hull gauges, route map and warning lamps',
    'HUD altitude, speed, heading and compass, score, fuel, hull and wind; bullseye and streak scoring, par times, career log and 24 feats saved locally',
    'Dawn, noon, dusk and aurora night skies; calm, breeze and storm weather with gusts, rain and airframe shake; WebAudio chimes',
    'Copilot assist, pause, restart, touch-drag steering; fully offline single-file game, no external assets',
  ],
  files: { game, screenshots },
}, null, 2) + '\n');
console.log(`aurora-post: wrote ${game.length} game file(s), ${screenshots.length} screenshot(s) to ${out}`);
