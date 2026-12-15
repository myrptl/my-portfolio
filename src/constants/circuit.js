/** An original, made-up circuit drawn in a 400×240 box. Used by the hero track map. */
export const CIRCUIT = Object.freeze({
  viewBox: "0 0 400 240",
  path:
    "M70 196 L262 196 C306 196 334 182 344 156 L360 104 C368 76 350 54 322 56 L258 62 " +
    "C232 64 220 84 204 100 C188 116 160 112 150 96 L130 64 C118 44 92 40 76 56 " +
    "L46 88 C30 104 28 132 34 158 C38 180 50 196 70 196 Z",
  // Where the start/finish line sits, and its tick across the track.
  startLine: { x1: 120, y1: 186, x2: 120, y2: 206 },
  // Where the car rests when motion is off: the middle of the start line.
  restingPoint: { cx: 120, cy: 196 },
  carRadius: 7,
});
