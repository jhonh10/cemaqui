// Geometría de la retroexcavadora. La usan el servidor (dibujo inicial) y el navegador.
export const GROUND = 250;
export const DEPTH = 80;
export const HEIGHT = 380;
export const BOOM = 150;
export const STICK = 110;
const PIVOT = { x: 30, y: -84 };
const TEETH = 26; // distancia horizontal del pasador a los dientes

export type Scene = { width: number; start: number; seg: number; near: number };
export const WIDE: Scene = { width: 1136, start: 64, seg: 104, near: -84 };
export const NARROW: Scene = { width: 480, start: 44, seg: 24, near: -112 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const deg = (r: number) => (r * 180) / Math.PI;

/** Posición de cada pieza para una hora entre 0 y 64. */
export function pose(hour: number, s: Scene) {
  const p = Math.min(hour / 8, 7.9999);
  const day = Math.floor(p);
  const f = p - day;
  const left = s.start + day * s.seg;

  const down = ease(clamp(f / 0.2));
  const drag = ease(clamp((f - 0.2) / 0.4));
  const lift = ease(clamp((f - 0.6) / 0.2));
  const dump = ease(clamp((f - 0.76) / 0.14));
  const move = day < 7 ? ease(clamp((f - 0.88) / 0.12)) : 0;

  // La máquina retrocede un tramo al terminar cada día.
  const machine = left + s.seg - TEETH - s.near - PIVOT.x + move * s.seg;

  // Recorrido del pasador del balde, relativo al suelo.
  const high = -120;
  const low = DEPTH - 50;
  const x0 = left - TEETH;
  const pinX = mix(mix(x0, x0 + s.seg, drag), x0 + s.seg * 0.5, lift) + move * s.seg * 0.5;
  const pinY = mix(mix(high, low, down), high, lift);
  const reset = move;
  const bucket = mix(mix(mix(mix(-10, 0, down), -20, drag), -80, lift), mix(50, -10, reset), dump);

  const dx = pinX - (machine + PIVOT.x);
  const dy = pinY - PIVOT.y;
  const d = Math.min(Math.hypot(dx, dy), BOOM + STICK - 1);
  const base = Math.atan2(dy, dx);
  const a = Math.acos((BOOM ** 2 + d ** 2 - STICK ** 2) / (2 * BOOM * d));
  const boom = base + a; // codo hacia arriba, con la máquina mirando a la izquierda
  const ex = Math.cos(boom) * BOOM;
  const ey = Math.sin(boom) * BOOM;
  const stick = Math.atan2(dy - ey, dx - ex);

  const boomDeg = deg(boom);
  const stickDeg = deg(stick);
  return {
    machine,
    boom: boomDeg,
    stick: stickDeg - boomDeg,
    bucket: bucket - stickDeg,
    soil: drag * (1 - dump),
    trenchX: (day * s.seg + drag * s.seg) / (8 * s.seg),
    trenchY: day === 0 ? down : 1,
    mounds: Array.from({ length: 8 }, (_, i) => (i < day ? 1 : i === day ? dump : 0)),
    day: day + 1,
  };
}

export const transforms = (p: ReturnType<typeof pose>, s: Scene) => ({
  machine: `translate(${p.machine.toFixed(2)} ${GROUND})`,
  boom: `translate(${PIVOT.x} ${PIVOT.y}) rotate(${p.boom.toFixed(2)})`,
  stick: `translate(${BOOM} 0) rotate(${p.stick.toFixed(2)})`,
  bucket: `translate(${STICK} 0) rotate(${p.bucket.toFixed(2)})`,
  trench: `translate(${s.start} ${GROUND}) scale(${(p.trenchX * 8 * s.seg).toFixed(2)} ${(p.trenchY * DEPTH).toFixed(2)})`,
});

export const segment = (i: number, s: Scene) => `translate(${s.start + i * s.seg} ${GROUND})`;
export const mound = (v: number, s: Scene) => `scale(${s.seg} ${(v * Math.min(26, s.seg * 0.4)).toFixed(2)})`;
