/**
 * Cozy-pastel pixel palette shared by every sprite map.
 * `.` is always transparent and has no entry here.
 */
export const PALETTE: Readonly<Record<string, string>> = {
  o: "#4a3b5c", // plum outline
  w: "#fff8f0", // cloud white
  c: "#ffe9d6", // cream
  p: "#ff8fa3", // pink
  P: "#ffc2d1", // blush
  r: "#e5484d", // red
  R: "#b02e3e", // dark red
  h: "#ff8a8a", // rose highlight
  l: "#b9a7e0", // lavender
  L: "#8b78c4", // deep lavender
  b: "#8b5e3c", // wood
  B: "#c98b59", // light wood
  t: "#e8c39e", // beige (retro monitor casing)
  f: "#ffd3b0", // skin
  g: "#7bc47f", // green
  G: "#4e9a6a", // dark green
  y: "#ffd97d", // sun yellow
  a: "#ffb38a", // peach
  s: "#8ecae6", // sky blue
  e: "#6b4a3a", // dark wood
  k: "#2b2233", // darkest
};

/** Palette used only by the rose intro sprite. */
export const ROSE_PALETTE: Readonly<Record<string, string>> = {
  o: "#5c1f33", // dark maroon outline
  R: "#8e1f3a", // deep crimson
  r: "#d93a4e", // rose red
  h: "#ff7a8a", // highlight
  p: "#ffb3be", // pale petal
  G: "#3b7a57", // dark stem green
  g: "#5ca86b", // leaf green
  l: "#8fd18b", // light leaf green
};
