# Riding Dirty (Three.js)

A from-scratch rebuild of *Riding Dirty* that runs in any WebGL 2 browser. No Godot, no engine export, no server code: the build is a folder of static files.

## Run it

```powershell
npm install
npm run dev
```

Then open <http://localhost:5178/>.

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks and writes the game to `dist/`. Paths are relative, so it can be hosted from any folder. |
| `npm run preview` | Serves `dist/` on <http://localhost:5179/> |
| `npm test` | Headless rules, physics, lesson and save tests (about 30 s) |
| `npm run smoke` | Opens the built game in a browser, starts a race, pauses and quits. Run `npm run build` first. |
| `npm run assets` | Rebuilds the models with Blender 5. Only needed after changing `blender/`. Add names to build only some, such as `npm run assets -- props people`. |

`npm run smoke` needs a browser once: `npx playwright install chromium`.

## Controls

Every key can be changed in Settings, Controls.

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Throttle, brake | W, S | RT, LT |
| Steer | A, D or left, right | Left stick |
| Lean forward, back | Up, down | Left stick |
| Preload a jump | Space | A |
| Flow | Shift | X |
| Technique | C | B |
| Kick the rider beside you | F | Y |
| Tricks (hold in the air) | 1 to 5, or J K L I U | Right stick, Y in the air |
| Shift up, down (manual gearbox) | E, Q | RB, LB |
| Camera, look back | V, B | D-pad up, down |
| Back to the track | R | View |
| Pause | Esc or P | Menu |

Touch controls appear on phones and tablets.

How to ride:

- At the gate, hold the throttle so the bar sits in the green when it drops.
- Preload up the face and let go at the lip. Match the bike to the landing.
- A tap on lean trims the bike. Holding it with enough air underneath commits to a flip.
- Clean riding fills Flow. It gives a surge on a straight, a rail in a corner, or a settled bike in the air.
- Kick riders who are alongside. About three hits in a row put someone on the ground, or just one while they are in the air, sliding, wheelying or wobbling. Rivals kick too, and they hold grudges: watch the balance bar.

## How it is put together

| Folder | Contents |
| --- | --- |
| `src/sim` | Bike physics, rivals, race rules, tricks and ghosts. Runs at a fixed 120 Hz and never touches the page, so tests drive the same code as the game. |
| `src/world` | Courses, terrain, surfaces and where scenery stands |
| `src/render` | Ground, plants, bikes and riders, sky, weather, particles, camera, post-processing |
| `src/audio` | Engine, crowd, effects and music, all synthesised in the browser |
| `src/game` | Career, saves, input, the race session and the paddock menu scene |
| `src/ui` | Menus, HUD and touch controls |
| `src/data` | Tracks, events, lessons, riders, bikes, parts and prices |
| `blender` | Python scripts that model everything in `public/models` and paint the shared surface textures. Blender exports to `blender/out` (not in git) and `tools/pack_models.mjs` shrinks that into the files the game downloads. |
| `tools` | Development helpers |

Handy while tuning (`npm run dev` must be running for the first three):

- `node tools/play.mjs ride:MESA_MAIN wait:8 shot:look` plays an event on autopilot and saves a picture to `.shots/`.
- `node tools/look.mjs MESA_HEAT test van fan_a grandstand` photographs models where they stand in the game.
- `node tools/gpucost.mjs PINE_RIDGE HIGH 1920x1080` shows what each part of a frame costs.
- `tools/raceall.ts` runs every event headless. `tools/keysim.ts` rides like a person on a keyboard, for checking difficulty. Bundle either with `npx esbuild tools/keysim.ts --bundle --platform=node --format=esm --outfile=.shots/keysim.mjs`, then run it with `node`.

- `node tools/loadtime.mjs` times a first visit, a second visit and a race on each track. Add `--profile` to see what the page was busy with.
- Add `?shaders` to the address while editing shaders, or mistakes in them are not reported.

## Loading

Everything slow happens at the same time: up to four workers build the land and ground (`src/world/loader.ts`), models download, and shaders compile using stand-ins for a scene that does not exist yet (`src/render/standins.ts`). A new kind of material should get a stand-in too; without one it still works, but its shader compiles when it is first drawn. While the menu is up, the next event's ground, the night shaders and the other tracks are made ready.

Progress is kept in the browser's local storage. Saves from the Godot version are not read.

## Libraries

three (MIT), postprocessing (Zlib), N8AO (CC0), Archivo typeface (SIL Open Font License).
