// SS Koombana, Port Hedland to Broome, March 1912. Timed to words.json (227 words, 66.921 s). Sensitive: memorial tone, no people in cyclone/wreck shots.
export const FPS = 30;
export const TOTAL = 2008;
export const D0 = 0.0;
export const PARK: V3 = [150, D0, -150];
export const POND_AT: V3 = [150, D0, -150];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const EXPLODE = 28.085; // Bullarra loses funnel (kick)
export const PATCH = 30.08; // never arrived
export const KETTLE = 46.71; // half-full bottle analogy
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 179, light: "day", crowd: "none", tau: (t) => t },
  { id: 2, a: 179, b: 332, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 332, b: 495, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 495, b: 683, light: "day", crowd: "none", tau: (t) => t },
  { id: 5, a: 683, b: 902, light: "day", crowd: "none", tau: (t) => t },
  { id: 6, a: 902, b: 1095, light: "day", crowd: "none", tau: (t) => t },
  { id: 7, a: 1095, b: 1282, light: "golden", crowd: "none", tau: (t) => t },
  { id: 8, a: 1282, b: 1401, light: "day", crowd: "none", tau: (t) => t },
  { id: 9, a: 1401, b: 1555, light: "day", crowd: "none", tau: (t) => t },
  { id: 10, a: 1555, b: 1725, light: "day", crowd: "none", tau: (t) => t },
  { id: 11, a: 1725, b: 1894, light: "day", crowd: "none", tau: (t) => t },
  { id: 12, a: 1894, b: TOTAL, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 6: 8, 8: 8, 9: 8, 10: 8, 11: 8, 12: 10 };
export const FLASH_AT = 179;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (bridge grammar: glides 18-40 f, creeping holds, rolls) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });


const S1a=(f:number)=>dolly([34,17,98],[0,7,0],pushK(f,0,0.0018,0.003,30),{fov:47});
const S1b=(f:number)=>dolly([-30,15,90],[0,7,0],pushK(f,95,0.0018),{fov:44,roll:-0.04});
const S2a=(f:number)=>dolly([30,14,88],[0,7,2],pushK(f,179,0.0018),{fov:46});
const S2b=(f:number)=>dolly([-26,13,82],[0,7,2],pushK(f,262,0.0018),{fov:44,roll:0.035});
const S3a=(f:number)=>dolly([24,11,72],[0,5,6],pushK(f,332,0.0018),{fov:45});
const S3b=(f:number)=>dolly([-21,10,66],[0,5,6],pushK(f,418,0.0018),{fov:43,roll:-0.035});
const S4a=(f:number)=>dolly([-34,16,100],[0,7,0],pushK(f,495,0.0017),{fov:46});
const S4b=(f:number)=>dolly([31,15,94],[2,7,0],pushK(f,592,0.0017),{fov:44,roll:0.035});
const S5a=(f:number)=>dolly([38,19,106],[0,7,-2],pushK(f,683,0.0018),{fov:47});
const S5b=(f:number)=>dolly([-34,17,98],[0,7,-2],pushK(f,798,0.0018,0.0035,26),{fov:44,roll:-0.04});
const S6a=(f:number)=>dolly([18,9,50],[0,3,4],pushK(f,902,0.0017),{fov:45});
const S6b=(f:number)=>dolly([-17,8,46],[0,3,4],pushK(f,1002,0.0017),{fov:43,roll:0.035});
const S7a=(f:number)=>dolly([-29,14,88],[0,6,-2],pushK(f,1095,0.0016),{fov:46});
const S7b=(f:number)=>dolly([27,13,82],[0,6,-2],pushK(f,1192,0.0016),{fov:44,roll:-0.035});
const S8a=(f:number)=>dolly([16,9,44],[0,4,0],pushK(f,1282,0.0018),{fov:45});
const S8b=(f:number)=>dolly([-15,8,42],[0,4,0],pushK(f,1346,0.0018),{fov:43,roll:0.035});
const S9a=(f:number)=>dolly([POND_AT[0]-11,7,POND_AT[2]-20],[POND_AT[0],3.4,POND_AT[2]+4],pushK(f,1401,0.0016),{fov:42});
const S9b=(f:number)=>dolly([POND_AT[0]+11,7,POND_AT[2]-20],[POND_AT[0],3.4,POND_AT[2]+4],pushK(f,1482,0.0016),{fov:42,roll:-0.035});
const S10a=(f:number)=>dolly([20,11,56],[0,5,4],pushK(f,1555,0.0017),{fov:45});
const S10b=(f:number)=>dolly([-19,10,52],[0,5,4],pushK(f,1644,0.0017),{fov:43,roll:0.035});
const S11a=(f:number)=>dolly([34,21,98],[0,5,-4],pushK(f,1725,0.0016),{fov:46});
const S11b=(f:number)=>dolly([-31,19,92],[0,5,-4],pushK(f,1814,0.0016),{fov:44,roll:-0.035});
const S12a=(f:number)=>zoom([24,13,64],[0,3,-4],46,pushK(f,1894,0.0014));
const S12b=(f:number)=>dolly([17,10,52],[0,3,-4],pushK(f,1956,0.0014),{fov:42,roll:-0.035});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:95,dur:26,s:S1b}],2:[{f:179,s:S2a},{f:262,dur:26,s:S2b}],
 3:[{f:332,s:S3a},{f:418,dur:26,s:S3b}],4:[{f:495,s:S4a},{f:592,dur:26,s:S4b}],
 5:[{f:683,s:S5a},{f:798,dur:26,s:S5b}],6:[{f:902,s:S6a},{f:1002,dur:26,s:S6b}],
 7:[{f:1095,s:S7a},{f:1192,dur:26,s:S7b}],8:[{f:1282,s:S8a},{f:1346,dur:24,s:S8b}],
 9:[{f:1401,s:S9a},{f:1482,dur:26,s:S9b}],10:[{f:1555,s:S10a},{f:1644,dur:26,s:S10b}],
 11:[{f:1725,s:S11a},{f:1814,dur:26,s:S11b}],12:[{f:1894,s:S12a},{f:1956,dur:26,s:S12b}],
};

const KICKS: [number, number][] = [[EXPLODE, 1.0]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
 {f:0,cInf:0},{f:179,cInf:4,focus:()=>[0,6,2]},{f:332,cInf:7,focus:()=>[0,4,6]},
 {f:495,cInf:0},{f:683,cInf:0},{f:902,cInf:8,focus:()=>[0,3,4]},
 {f:1095,cInf:0},{f:1282,cInf:7,focus:()=>[0,4,0]},
 {f:1401,cInf:9,focus:()=>[POND_AT[0],2.2,POND_AT[2]+4]},
 {f:1555,cInf:6,focus:()=>[0,5,4]},{f:1725,cInf:0},{f:1894,cInf:0},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
