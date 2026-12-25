# Riding Dirty (Three.js)

A from-scratch rebuild of *Riding Dirty* that runs in any WebGL 2 browser. No Godot, no engine export, no server code: the build is a folder of static files. Pictures and an overview are in the [main README](../README.md).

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
| `npm test` | Headless rules, physics, lesson and save tests (about 35 s) |
| `npm run smoke` | Opens the built game in a browser, starts and skips the opening film, tries two graphics settings, starts a race, pauses and quits. Run `npm run build` first. |
| `npm run film` | Records the riding in the two films again. Needed after changing a track or how bikes ride. |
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
- Kick riders who are alongside. About three hits in a row put someone on the ground, or just one while they are in the air, sliding, wheelying or wobbling. Rivals kick too, so watch the balance bar.

## Riding dirty

- Each rider you knock off pays $100 and 1 rep, for up to five riders an event.
- Riders remember. Someone you floored comes after you in later races, more so each time, until they knock you off in return or a few races go by. The event screen lists who is after you, and their names are red in the race.
- The *Riding dirty* lesson teaches kicking. *Grudge match* is scored on knockdowns alone: most in 90 seconds wins, and ties go to whoever got there first.
- Ironhide Boots pays a bonus for kicking two riders off in one event.

The rules are in `src/sim/race.ts` (`brawl`, `prey`) and the rewards in `src/game/career.ts` (`KNOCK_PAY`, `remember`).

Two things follow from how someone rides, and never change the result of a race:

- **Falls** (`src/render/ragdoll.ts`). A rider who comes off is thrown from the pose and speed they had, and lands on the real ground.
- **Dirt** (`src/render/grime.ts`). Dry dirt takes the colour of the track. Mud is darker and goes on top. The back wheel, someone else's roost and falling over add to it, rain turns dust to mud, and creeks wash a little off. `FILTHY` is as bad as it gets, so numbers can still be read.

## Custom races

Custom race on the menu sets the track, kind, direction, laps, rivals and weather. The last one you set up is remembered. They pay a little cash but no rep or medals, so they can't be used to skip the career. `customEvent` in `src/data/events.ts` turns the choices into an ordinary event, so everything else treats them like any other race.

## How it is put together

| Folder | Contents |
| --- | --- |
| `src/sim` | Bike physics, rivals, race rules, tricks and ghosts. Runs at a fixed 120 Hz and never touches the page, so tests drive the same code as the game. |
| `src/core` | Shared sums: maths, colours, and the automatic resolution that keeps frames on time |
| `src/world` | Courses, terrain, surfaces and where scenery stands |
| `src/render` | Ground, plants, bikes and riders, sky, weather, particles, camera, post-processing |
| `src/audio` | Engine, crowd, effects and music, all synthesised in the browser |
| `src/game` | Career, saves, input, the race session and the paddock menu scene |
| `src/ui` | Menus, HUD and touch controls |
| `src/film` | The opening and the ending: their shots, cameras and recorded riding |
| `src/data` | Tracks, events, lessons, riders, bikes, parts and prices |
| `blender` | Python scripts that model everything in `public/models` and paint the shared surface textures. Blender exports to `blender/out` (not in git) and `tools/pack_models.mjs` shrinks that into the files the game downloads. |
| `tools` | Development helpers |

Handy while tuning (`npm run dev` must be running for the first five):

- `node tools/play.mjs ride:MESA_MAIN wait:8 shot:look` plays an event on autopilot and saves a picture to `.shots/`.
- `node tools/look.mjs MESA_HEAT test van fan_a grandstand` photographs models where they stand in the game.
- `node tools/profile.mjs pine storm-medium` counts what each scene costs to draw: draws, triangles, shadows, shaders, uploads. Add `--json file` to compare two versions.
- `node tools/pictures.mjs` retakes the pictures in the main README, from the same moments of the same races and films. Add names to take only some, such as `kick pine opening`. If a change to the riding moves a moment, give that picture another `seed` or `until` at the top of the file.
- `node tools/gpucost.mjs PINE_RIDGE HIGH 1920x1080` shows what each part of a frame costs.
- `tools/raceall.ts` runs every event headless. `tools/keysim.ts` rides like a person on a keyboard, for checking difficulty. Bundle either with `npx esbuild tools/keysim.ts --bundle --platform=node --format=esm --outfile=.shots/keysim.mjs`, then run it with `node`.
- `node tools/loadtime.mjs` times a first visit, a second visit and a race on each track. Add `--profile` to see what the page was busy with.
- Add `?shaders` to the address while editing shaders, or mistakes in them are not reported.

## The films

A new rider sees the opening once, after pressing a key (browsers keep the sound off until then). The ending plays the first time they win the tour, whatever its length, on the way back from the results, or on their next visit if they closed the page first. Any confirm or back button, or *Skip*, ends a film. Settings, Riding plays them again: the ending is listed there once there is a title to show for it. Neither plays by itself for riders who have turned movement off, and `?menu` in the address goes straight to the menu, which is what the tools here use.

Neither is video. `npm run film` rides real races headless and keeps the good moments (`tools/film.ts`, 340 KB in `public/film/opening.bin` and 250 KB in `ending.bin`), and the game draws them live with the player's own bike, number and colours.

- `src/film/script.ts` is the opening and `src/film/ending.ts` the ending: a few acts, each a list of shots with a length in beats, a take, a speed and a camera. Start here to change anything.
- `src/film/camera.ts` has the kinds of camera: `around` a rider, `trackside`, `bolted` to the bike and `against` the sun.
- `src/audio/score.ts` is the music. Its hits are written on the same beats as the cuts, so move both together.
- `src/film/player.ts` plays either of them, in time with the audio clock.

`tests/film.test.ts` fails when a track has changed under the recorded riding or a shot runs past the end of its take. Run `npm run film` to record it again. If it stops because a moment never came, that race now goes differently: give its run in `tools/film.ts` another seed.

## Loading

Everything slow happens at the same time: up to four workers build the land and ground (`src/world/loader.ts`), another unpacks the models as they arrive (`src/render/models.ts`), and shaders compile using stand-ins for a scene that does not exist yet (`src/render/standins.ts`). A new kind of material should get a stand-in too; without one it still works, but its shader compiles when it is first drawn. Shading in corners (N8AO) and the picture that smooths edges are only fetched by the graphics settings that use them (`src/render/post.ts`). Painted pictures, such as signs and what riders wear, go to the graphics card before anyone sees them (`Stage.prepare` and `Stage.send`): sent when it first comes into view, one rider's clothes hold up that frame. The engines and the crowd take longest of the sounds to make, so two workers do that as soon as the menu or the opening is ready (`src/audio/loops.ts`), and the first key press does not wait for them. While the menu is up, the next event's ground, the night shaders and the other tracks are made ready.

## Saves

Progress is kept in the browser's local storage, so clearing site data erases it. Settings, Riding has *Download save* and *Load save* to keep a copy or move to another browser. The file holds the career, settings and best-run ghosts, and is checked before anything is replaced. The code is in `src/game/save.ts` (`packSave`, `readSave`, `restoreSave`). Saves from the Godot version are not read.

## Libraries

three (MIT), postprocessing (Zlib), N8AO (CC0), Archivo typeface (SIL Open Font License).
