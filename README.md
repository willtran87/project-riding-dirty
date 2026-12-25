# Riding Dirty

A 3D dirt-bike racing game that runs in your browser. Three tracks, eleven rivals, changing weather, and you are allowed to kick people off their bikes.

**[Play it now](https://willtran87.github.io/project-riding-dirty/)**. There is nothing to install. It works with a keyboard, a gamepad or a touch screen, in any browser with WebGL 2.

![Kicking the rider alongside at Red Mesa MX](docs/images/kick.jpg)

## Riding dirty

Pull up beside a rider and kick. About three hits in a row put someone on the ground, or just one while they are in the air, sliding or wobbling.

- Every rider you knock off pays cash and reputation.
- Rivals kick back, and they remember. Riders you floored come after you in later races, until they get even or a few races go by.
- In a grudge match, places don't count. The winner is whoever knocks off the most riders in 90 seconds.
- A lesson teaches you how, and one sponsor pays extra for it.

![A grudge match under the lights at Red Mesa](docs/images/grudge.jpg)

Riders who come off get thrown, sideways or over the bars, and tumble along the ground. And nobody stays clean. Bikes, clothes and helmets pick up the dust or mud of the track, more if you follow someone's back wheel, so by the finish everyone is caked.

| | |
| --- | --- |
| ![A rider going over the bars in mid-air at Red Mesa](docs/images/fall.jpg) | ![Three riders covered in mud near the end of the Pine storm stage](docs/images/dirty.jpg) |

## Tracks

| Track | What it is |
| --- | --- |
| **Quarry Trail** | 2.4 km through a working quarry: loose dirt, hill climbs and big drops |
| **Pine Ridge** | 3.3 km of forest trail with mud, creeks and roots |
| **Red Mesa MX** | A 1.3 km motocross circuit in the desert, with a start gate, jumps, berms and rhythm sections |

Any of them can be raced at night. Red Mesa has floodlights. On the trails you ride by headlight and follow the tail lights ahead.

| | |
| --- | --- |
| ![Racing by headlight at Pine Ridge](docs/images/night.jpg) | ![Riders lined up at the start gate](docs/images/gate.jpg) |
| ![Riders jumping at Red Mesa MX](docs/images/pack.jpg) | ![Racing through puddles at Pine Ridge](docs/images/pine.jpg) |
| ![A superman over the quarry at sunset](docs/images/freestyle.jpg) | ![Pine Ridge in a storm](docs/images/storm.jpg) |

## What there is to do

- **16 events**: circuit races, enduros, qualifying and heats, elimination, a head to head, a hill climb, freestyle, a salvage hunt and the grudge match. There is also a new daily and weekly race.
- **11 lessons**, from throttle and brakes to kicking.
- **Custom races**: choose the track, direction, laps, rivals, weather and kind of race.
- **A tour** of two to five rounds with points, a prize and a district title. The champion rides with a black and gold number plate.
- **A garage** with three bikes, nine parts, setups, paint, race numbers and four sponsors.
- **Tricks**: flips, whips, supermans, can-cans and more, scored for style.
- **Your best run as a ghost**, full replays, and a photo mode.
- **Save files**: download your progress, or load it in another browser, from Settings.

| | |
| --- | --- |
| ![The main menu](docs/images/menu.jpg) | ![Buying parts in the garage](docs/images/garage.jpg) |
| ![Choosing how many rounds the tour has, with the champion's plate](docs/images/tour.jpg) | ![Choosing the track, laps, rivals and weather for a custom race](docs/images/custom.jpg) |

## Films

The game opens with a short film, and winning the tour leads to another. Neither is a video: the game draws them as they play, with your bike, number and colours. You can skip them, or watch them again from Settings.

| | |
| --- | --- |
| ![The opening: riders crossing a creek in a storm](docs/images/opening.jpg) | ![The ending: the new champion, with a black and gold plate, riding beside two rivals](docs/images/ending.jpg) |

## Controls

Every key can be changed in Settings, Controls. Touch controls appear on phones and tablets.

| Action | Keyboard | Gamepad |
| --- | --- | --- |
| Throttle, brake | W, S | RT, LT |
| Steer | A, D or left, right | Left stick |
| Lean forward, back | Up, down | Left stick |
| Preload a jump | Space | A |
| Kick the rider beside you | F | Y |
| Flow (a boost you earn by riding cleanly) | Shift | X |
| Tricks (hold in the air) | 1 to 5, or J K L I U | Right stick, Y in the air |
| Back to the track | R | View |
| Pause | Esc or P | Menu |

The [full list, and how to ride](threejs/README.md#controls), is in the developer guide.

## Run it yourself

You need [Node.js](https://nodejs.org/).

```powershell
cd threejs
npm install
npm run dev
```

Then open <http://localhost:5178/>. The [developer guide](threejs/README.md) covers building, testing and how the code is laid out.

## What is in this repository

| Folder | Contents |
| --- | --- |
| [`threejs`](threejs) | The game: TypeScript, [Three.js](https://threejs.org/) and Vite, with models made by Blender scripts |
| [`docs`](docs) | Pictures, and notes from the Godot version |
| Everything else | The original Godot 4.7 game, which this one replaced. See [the Godot version](docs/GODOT_VERSION.md). |

## Credits

Uses three (MIT), postprocessing (Zlib), N8AO (CC0) and the Archivo typeface (SIL Open Font License). Notices for the Godot version are in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
