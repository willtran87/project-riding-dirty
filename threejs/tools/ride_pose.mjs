// Write down how the game poses a rider on flat ground, for blender/rider.py to drape the clothes in. Needs `npm run dev`.
// Run it again, then `npm run assets -- rider`, after changing the riding position in src/render/bikeview.ts.
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
const b = await chromium.launch({ headless: true, channel: 'chromium', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio'] });
const p = await b.newPage({ viewport: { width: 640, height: 400 } });
await p.goto('http://localhost:5178/?menu');
await p.waitForFunction(() => window.app?.state === 'MENU', null, { timeout: 60000 });
const pose = await p.evaluate(async () => {
  const { BikeView } = await import('/src/render/bikeview.ts'), { POSE: P, POSE_N } = await import('/src/sim/pose.ts'), { RIDERS } = await import('/src/data/career.ts');
  const v = new BikeView(app.stage.assets, RIDERS[0].livery, { texSize: 64 }), q = new Float32Array(POSE_N);
  q[P.Y] = 0.62; q[P.CF] = q[P.CR] = 0.1; q[P.VT] = 14; q[P.THR] = 0.4; q[P.GF] = q[P.GR] = 1;
  for (let i = 0; i < 200; i++) v.update(q, 1 / 60, 0);
  return Object.fromEntries(Object.entries(v.bones).map(([n, o]) => [n, [...o.position.toArray(), ...o.quaternion.toArray()].map((x) => +x.toFixed(4))]));
});
writeFileSync('blender/ride_pose.json', '{\n' + Object.entries(pose).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
await b.close();
