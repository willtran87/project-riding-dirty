# Riding Dirty visual direction

Target: readable, sun-weathered backcountry motocross with a deliberately faceted silhouette. This is an implementation specification, not an A-grade acceptance claim.

## District identities

| District | Ground / atmosphere | Accent | Composition rule |
| --- | --- | --- | --- |
| Quarry | Ochre clay, charcoal machinery, warm daylight | Amber / cream | Industrial silhouettes frame the route; track and rider remain the strongest middle-distance shapes. |
| Pine Ridge | Cool green canopy, earthy trail, pale mist | Moss green / cyan | Vegetation frames rather than hides the next turn; preserve separation between trunks, trail and riders in rain. |
| Red Mesa | Red clay, sandstone, open blue sky | Coral / amber | Long rock silhouettes and rhythm sections establish scale; keep jump receivers visible through dust. |

## Materials and exposure

- Cloth reads matte (jersey roughness 0.82); helmets retain a broad highlight (0.52); protective equipment remains distinct (0.68).
- Outdoor exposure comes from `district_lighting.gd`, shared by builders and weather transitions. Weather still owns its authored color, fog and changing-condition multipliers.
- Fill lights never add shadow maps or specular highlights. Do not compensate for unreadable silhouettes by adding expensive lights or blowing out white equipment.
- Review dry, wet and worn versions together. These changes do not alter equipment wear, collision, grip or AI.

## Race presentation

- Cream for ordinary information, cyan for action/positive confirmation, amber for emphasis, coral for warnings. Meaning must also be in words or symbols.
- One primary event message. Safety outranks rivals, rivals outrank insufficient Flow, and warnings outrank routine technique receipts. Audio captions remain independently available.
- Dark, high-opacity backing protects important text against terrain, riders and sky. Do not multiply semantic text color twice.
- Compact screens prioritize time, gate, position/lap, navigation and the speed/gear/Flow instrument. Detailed classifications remain a full-size presentation.
- Physical signage stays attached to its board, follows route elevation, and stays clear of the player and chase-camera corridor. Decoration must not add gameplay collision.

## Acceptance captures

Capture actual play at 2560x1600, 1280x720 and 844x390. Include launch, a contested corner, Flow denial, a landing, a safety warning and results. Repeat on all districts, in wet weather, and at 175% text/high contrast/reduced motion. Check both the original image and a normal-size viewing scale.

No new postprocessing, mesh density, draw-call or shadow-budget increase is required by this direction. Broader landmark composition, rider individuality and motion-language passes remain in the A-grade backlog.
