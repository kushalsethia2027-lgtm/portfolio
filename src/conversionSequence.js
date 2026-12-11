// One clock controls every reveal. Curve begins only after the last ring is cleared.
export const TIMING = { enter: 0, sphere: .6, cleared: 2.5, curve: 2.55, curveEnd: 4.55, plaque: 4.8, count: 5.1, end: 6.3 };
const clamp = v => Math.max(0, Math.min(1, v));
export function frameAt(t) {
 const curve = clamp((t - TIMING.curve) / (TIMING.curveEnd - TIMING.curve));
 return {card: clamp(t / .4), flight: clamp((t - TIMING.sphere) / (TIMING.cleared - TIMING.sphere)), sphere: t >= TIMING.sphere, curve, count: clamp((t - TIMING.count) / (TIMING.end - TIMING.count)), plaque: t >= TIMING.plaque,
 lines: Array.from({length:28}, (_,i) => {const start=TIMING.curve+(i/27)*(TIMING.curveEnd-TIMING.curve);const p=clamp((t-start)/.25);return 1-Math.pow(1-p,3);})};
}
