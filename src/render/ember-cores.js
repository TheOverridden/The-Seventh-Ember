const hearthCoreSprites = new Map();
function hearthCorePixel(i, j, frame, frames, id, state) {
  const phase = frame / frames * TAU;
  const lean = state === "pDash" ? 0.44 : state === "pMove" ? 0.16 : 0;
  const y = j - 12 - Math.round(Math.sin(phase));
  const x = i - 9.5 + lean * y;
  const ax = Math.abs(x), ay = Math.abs(y);
  const glow = 0.5 + 0.5 * Math.sin(phase * 2);
  if (id === "molten") {
    const shell = Math.max(ax / 6.4, ay / 8.6, (ax + ay * 0.8) / 9);
    if (shell > 1) return null;
    const crack = Math.abs(x - (y > 0 ? 0.3 * y - 1 : -0.48 * y - 1)) < 0.9 ||
      (x > 0 && Math.abs(y - 1 + x * 0.65) < 0.75);
    if (shell < 0.88 && crack) return glow > 0.45 ? "#ffe6a2" : "#f49a4b";
    if (shell > 0.84) return y < -2 || x < -4 ? "#a56948" : "#291c25";
    if (y < -3 && x < 1) return y === -5 ? "#ca8861" : "#865247";
    return y > 3 ? "#442936" : x < 0 ? "#6f423c" : "#52313a";
  }
  if (id === "starlit") {
    const side = y < -4 ? 3.2 + (y + 8) * 1.1 : 5.8 - Math.max(y + 1, 0) * 0.58;
    if (y < -8 || y > 8 || ax > side) return null;
    if (ax > side - 1.4) return x < 0 ? "#7889bf" : "#302d58";
    if (y === -6 || (x < 0 && ax > side - 2.1)) return "#bec8e4";
    const pivot = Math.round(2 * Math.sin(phase));
    if ((Math.abs(x - pivot) < 0.7 && Math.abs(y + 1) < 4) ||
        (y === -1 && Math.abs(x - pivot) < 2.8)) return "#fff3d6";
    if ((i + 2 * j) % 13 === 0) return "#88a9e0";
    return x < 0 ? "#26365d" : "#1c233c";
  }
  if (id === "ghost") {
    const drift = Math.sin(y * 0.39 + phase) * 1.85;
    const q = x - drift;
    if (y < -9 || y > 11) return null;
    if (y > 3) {
      const trail = 3.8 - (y - 3) * 0.43;
      return Math.abs(q) < trail ? Math.abs(q) < 1 ? "#d6fee9" : "#79aab299" : null;
    }
    const outer = Math.hypot(q / 5.6, (y + 2) / 7.4);
    if (outer > 1) return null;
    const hollow = Math.hypot((q + 0.5) / 2.2, (y + 2) / 3.2);
    if (hollow < 0.8) return q > 0 && y < -2 ? "#668d9e" : "#283a55";
    if (outer > 0.79) return q < 0 ? "#ebfff2" : "#8db7b8";
    return q < 0 ? "#c2e8da" : "#a5d4cc";
  }
  if (id === "prism") {
    const width = y < 0 ? 6.8 + y * 0.55 : 6.8 - y * 0.74;
    if (y < -8 || y > 8 || ax > width) return null;
    const seam = y < 0 ? 1.1 + y * 0.45 : 1.1 - y * 0.3;
    const facet = x < seam ? (y < -1 ? "#7cc4bf" : "#508da2") : y < -1 ? "#cda2e6" : "#997693";
    if (Math.abs(x - seam) < 0.9 || (y === -1 && x < 1)) return "#ebf8d8";
    if (ax > width - 1) return x < 0 ? "#c6e7d0" : "#4b415e";
    const glint = Math.round(3 * Math.sin(phase));
    return x > 0 && Math.abs(y - x * 0.5 - glint) < 0.65 ? "#ffe0b9" : facet;
  }
  const shell = Math.max(ay / 8, (ax + ay * 0.43) / 7.1, ax / 6.6);
  const angle = Math.atan2(y * 0.83, x);
  if (shell > 1.2) return null;
  if (shell > 1.04) return Math.cos(angle * 6 - phase) > 0.65 ? "#d19d58" : null;
  if (shell < 0.55) return "#151621";
  if (shell < 0.7) return glow > 0.45 ? "#ffe6a0" : "#edb95d";
  if (shell > 0.92) return y < 1 ? "#a18054" : "#4c3441";
  return x < 0 ? "#edc372" : "#a56b47";
}
function hearthCoreSpriteName(id, state) {
  if (id === 'ember' || !hearthCoreUnlocked(id) || !['pIdle', 'pMove', 'pDash'].includes(state))
    return state;
  const source = SPR[state];
  if (!source) return state;
  const name = 'hearthCore_' + id + '_' + state,
    signature =
      source.W + ':' + source.H + ':' + source.frames.length + ':' + source.fps + ':' + source.sc;
  if (hearthCoreSprites.get(name) !== signature) {
    SPR[name] = pxGen(
      source.W,
      source.H,
      source.frames.length,
      (i, j, frame) => hearthCorePixel(i, j, frame, source.frames.length, id, state),
      { fps: source.fps, sc: source.sc }
    );
    hearthCoreSprites.set(name, signature);
  }
  return name;
}
function drawHearthCore(
  ctx,
  x,
  y,
  id,
  state = 'pIdle',
  time = 0,
  scale = 1,
  rotation = 0,
  alpha = 1
) {
  const name = hearthCoreSpriteName(id, state);
  if (name === state) return false;
  const sprite = SPR[name],
    clock = save.motion ? 0 : time,
    frame =
      ((Math.floor(clock * sprite.fps) % sprite.frames.length) + sprite.frames.length) %
      sprite.frames.length,
    width = sprite.W * sprite.sc * scale,
    height = sprite.H * sprite.sc * scale;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha *= alpha;
  ctx.drawImage(sprite.frames[frame], -width / 2, -height / 2, width, height);
  ctx.restore();
  return true;
}
let hearthCoreDrawingPlayer = 0;
const hearthCoreDrawPlayer = drawPlayer;
drawPlayer = function (ctx) {
  if (!G.player) return hearthCoreDrawPlayer(ctx);
  hearthCoreDrawingPlayer++;
  try {
    return hearthCoreDrawPlayer(ctx);
  } finally {
    hearthCoreDrawingPlayer--;
  }
};
const hearthCoreDrawSprite = drawSpr;
drawSpr = function (name, ...args) {
  if (hearthCoreDrawingPlayer && G.player && ['pIdle', 'pMove', 'pDash'].includes(name))
    name = hearthCoreSpriteName(hearthData().core, name);
  return hearthCoreDrawSprite(name, ...args);
};
