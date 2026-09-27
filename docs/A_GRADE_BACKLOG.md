# A-grade improvement delivery

Ordered from the weakest graded areas. A code change is not evidence that a subjective category has reached A. Items close only when their acceptance evidence is recorded. No representative human or physical-device results are fabricated.

## First implementation batch — 2026-09-26

| ID | Work and acceptance | Current disposition |
| --- | --- | --- |
| HUD-01 | One primary Flow denial; captions preserved; no duplicate decision-lane warning | Implemented; presentation/readability probes |
| HUD-02 | Safety/rival/Flow/receipt hierarchy; camera/preload confirmations cannot erase warnings | Implemented; HUD polish probe |
| HUD-03 | Compact 844x390 instruments, position/lap and timer; reversible resize; no loss of solo-mode score | Implemented; browser and regression verification; complete accessibility combination review remains |
| HUD-04 | Consistent semantic colors and backed critical text | Implemented first pass; exhaustive contrast review remains |
| HUD-05 | Classification drives position, standings and minimap | Implemented shared projection; regression coverage |
| VIS-01 | Three-district visual direction with material, UI and capture standards | Documented in ART_DIRECTION.md |
| VIS-02 | Shared exposure and matte equipment; clear weather-transition ownership | Implemented first pass; all-district/weather visual acceptance remains |
| VIS-04a | Keep physical sponsor lettering/arches out of the camera corridor on slopes | Implemented after rendered review; slope/lettering regression added |
| ARC-01a | Extract HUD layout, message policy and shared standings projection | Implemented; larger HUD ownership split remains |
| QA-02a | Add regression gate and protect generated audio bytes from Windows newline conversion | Implemented; web packaging tests |

## Second implementation batch — 2026-09-27

| Area | Delivered and verified locally | Still required for full closure |
| --- | --- | --- |
| Accessibility | Eight compact large-text/safe-area/HUD-scale combinations now separate warnings, captions, decisions and instruments. Long captions paginate without reducing the requested font size. Flow hints wrap inside their dock. Academy coaching passes ten lessons across three input modes at 175% text. | Rendered Garage/results/settings matrix, touch operation, portrait/reorientation and exhaustive contrast acceptance |
| Visuals | Eighteen matched 2560x1600 district/weather captures reviewed. Night lighting now preserves visible route surfaces and edges without new lights, shadows or GI. | Full-route views, rider/bike silhouette differentiation and camera/dust/landing/boost motion acceptance |
| Architecture | Pure Garage setup and series-results presenters extracted. Profile disk/browser I/O moved into CareerProfileStore while schema/progression authority stays in Profile. Four dependency/no-growth tests added to the quality gate. | Full live-HUD/results ownership split, Garage action services and Profile progression extraction |
| Flow teaching | Air-control coaching now responds to earned Flow, ground/air choice, ready input, active Compose and successful landing. Actual device bindings remain authoritative. Denial captions name the requested technique instead of always saying Boost. | Unaided new-player learning sessions; evaluate earlier practical Flow exposure |
| Result coaching | Fixed follow-up comparison to use the previously coached sector, not the next run's worst sector. Incompatible event/target contexts are not compared. Fixed uniform checkpoint fallback target allocation. | Code acceptance covered by debrief regressions; player clarity feedback remains useful |
| Audio | Idempotent Commentary-to-Music compression preserves user channel levels. Caption agreement and routing/mute tests pass. | Recorded speaker/headphone listening for masking, fatigue and cue clarity |
| Difficulty/progression | Existing deterministic opponent and reward contracts retained; no unsupported balance changes made. | Representative human cohorts under PLAYER_VALIDATION_PROTOCOL.md |
| Performance | Existing budgets retained; browser captures are explicitly software-rendered, not hardware FPS claims. | Target hardware/browser list and uncontended frame-time/load/memory baselines |
| Release QA | Fresh exhaustive gate and final-source focused corrections are recorded in progress.md, together with exact local package/browser evidence. | Hour-long multi-activity browser acceptance, physical-device interruption/recovery and release checklist sign-off |

The batch is substantial but does **not** close all nine workstreams. Remaining engineering is listed separately from tests requiring players or physical devices. No publication was performed.

## Remaining execution order

| Priority | IDs | Work | Acceptance before closure |
| --- | --- | --- | --- |
| 1 | HUD-03/04, ACCESS-01 | Complete large-text, safe-area, caption, touch and portrait/reorientation matrix across Garage, Academy, race and results | All required information and actions visible and operable; no overlapping critical lanes at supported settings |
| 2 | VIS-02/03/04/05 | All-weather material/exposure review; distinguish rider/bike silhouettes; compose landmarks; unify camera, dust, landing and boost motion | Matched captures across three districts; no route occlusion, highlight clipping or performance-budget regression |
| 3 | ARC-01/02/03/04 | Split live HUD/results, Garage presentation/actions and Profile persistence/progression into explicit collaborators; enforce dependencies | Existing contracts pass unchanged; no race-to-HUD dependencies; schema migration/rollback tests pass |
| 4 | PLAY-01/02 | Practical contextual Flow teaching and consistent terminology | New player can earn, choose and spend Flow with no verbal help; device-bound prompts and retry grading verified |
| 5 | PLAY-04 | One actionable result-coaching priority with evidence and a follow-up objective | Recommendation reflects the actual run, avoids conflicting advice and recognizes next-run improvement |
| 6 | AUD-01 | Listening pass for engine/music/cue masking and fatigue | Recorded speaker/headphone checks; important cues audible without raising overall loudness; captions agree |
| 7 | PLAY-03, PROG-01 | Human difficulty, strategic variety and reward-pacing sessions | Cohort thresholds in PLAYER_VALIDATION_PROTOCOL.md, not only deterministic AI results |
| 8 | PERF-01/02 | Representative hardware/browser baselines, then targeted optimization of measured bottlenecks | Frame-time distributions, load times and memory with exact build/device; matched visual and simulation behavior |
| 9 | QA-01/02/03 | Fresh full-gate evidence, interrupted saves/loads, hour-long multi-activity browser runs and release checklist | Zero critical errors/data loss; current source/export/hash match; stale evidence cannot count as current |

## Evidence discipline

- Focused deterministic tests and Chromium/SwiftShader screenshots are local candidate evidence, not real-device FPS or human fun ratings.
- `progress.md` records the exact tests and captures completed for each batch. `web/build-manifest.json` identifies the current local package.
- The published release is unchanged until a separately authorized publication succeeds.
- Keep this backlog open until all acceptance rows pass; do not replace missing results with an A grade.
