'use strict';

const DESCENT_ART = {
  ink: '#171c1c',
  stone: '#39413a',
  stoneLight: '#69705a',
  stoneDark: '#252e2a',
  brass: '#ae8d50',
  brassLight: '#e4c88d',
  brassDark: '#6a5736',
  metal: '#506663',
  metalLight: '#95a795',
  metalDark: '#2c403e',
  wood: '#80613c',
  woodLight: '#b39762',
  woodDark: '#493e2b',
  clay: '#a76b49',
  clayLight: '#d29b6a',
  leaf: '#799354',
  leafLight: '#b0bc79',
  leafDark: '#465d3c',
  cloth: '#d4c8a6',
  clothDark: '#a59c7e',
  water: '#598983',
};

function descentPixel(ctx, x, y, width, height, color) {
  ctx.fillStyle = DESCENT_ART[color] || color;
  ctx.fillRect(
    Math.round(x),
    Math.round(y),
    Math.max(0, Math.round(width)),
    Math.max(0, Math.round(height))
  );
}

function descentPoly(ctx, points, color) {
  const first = Math.floor(Math.min(...points.map((p) => p[1]))),
    last = Math.ceil(Math.max(...points.map((p) => p[1])));
  for (let y = first; y < last; y++) {
    const hits = [];
    for (let i = 0; i < points.length; i++) {
      const a = points[i],
        b = points[(i + 1) % points.length];
      if ((a[1] <= y + 0.5 && b[1] > y + 0.5) || (b[1] <= y + 0.5 && a[1] > y + 0.5))
        hits.push(a[0] + ((y + 0.5 - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
    }
    hits.sort((a, b) => a - b);
    for (let i = 0; i < hits.length; i += 2) {
      const x = Math.ceil(hits[i] - 0.5);
      descentPixel(ctx, x, y, Math.ceil(hits[i + 1] - 0.5) - x, 1, color);
    }
  }
}

function descentLine(ctx, x1, y1, x2, y2, width, color) {
  const count = Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1));
  for (let i = 0; i <= count; i++)
    descentPixel(
      ctx,
      x1 + ((x2 - x1) * i) / count - width / 2,
      y1 + ((y2 - y1) * i) / count - width / 2,
      width,
      width,
      color
    );
}

function descentShadow(ctx, x, y, width = 56) {
  descentPixel(ctx, x - width / 2, y - 2, width, 6, '#0b110e70');
  descentPixel(ctx, x - width / 2 + 5, y + 4, width - 10, 3, '#0b110e35');
}

function descentLamp(ctx, x, y, t, lit = true, scale = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  p(-7, -26, 14, 3, 'ink');
  p(-5, -29, 10, 3, 'brassDark');
  p(-3, -33, 6, 5, 'brass');
  p(-2, -33, 3, 2, 'brassLight');
  p(-7, -23, 2, 19, 'metalDark');
  p(5, -23, 2, 19, 'metalDark');
  p(-5, -22, 10, 16, lit ? '#a88e51' : '#35483e');
  if (lit) {
    const shift = Math.floor(Math.sin(t * 6) * 1.4);
    p(-3, -18 + shift, 6, 11, '#e8b76c');
    p(-1, -20 + shift, 3, 12, '#fff0b4');
    p(-4, -10, 8, 3, '#df9c4c');
  }
  p(-8, -5, 16, 4, 'brassDark');
  p(-7, -5, 14, 1, 'brassLight');
  p(-5, -1, 10, 3, 'metalDark');
  ctx.restore();
}

function descentPlant(ctx, x, y, t, growth = 1) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c),
    sway = Math.round(Math.sin(t * 1.7 + x * 0.1));
  p(x - 6, y - 9, 12, 8, 'ink');
  p(x - 5, y - 8, 10, 7, 'clay');
  p(x - 4, y - 7, 2, 5, 'clayLight');
  p(x - 7, y - 11, 14, 4, 'clayLight');
  p(x - 5, y - 11, 10, 2, 'woodDark');
  const h = Math.round(11 + growth * 12);
  descentLine(ctx, x, y - 11, x + sway, y - h, 2, 'leaf');
  for (let k = 0; k < (growth > 0.5 ? 3 : 2); k++) {
    const ly = y - 15 - k * 5,
      side = k % 2 ? 1 : -1;
    descentPoly(
      ctx,
      [
        [x + sway, ly + 2],
        [x + sway + side * 7, ly - 4],
        [x + sway + side * 8, ly],
        [x + sway + side * 3, ly + 3],
      ],
      k % 2 ? 'leafLight' : 'leaf'
    );
    p(x + sway + side * 3, ly, 2, 1, 'leafLight');
  }
}

function descentCrate(ctx, x, y, width = 34, height = 22, open = false) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  p(x - width / 2 - 1, y - height - 1, width + 2, height + 2, 'ink');
  p(x - width / 2, y - height, width, height, 'woodDark');
  p(x - width / 2 + 2, y - height + 2, width - 4, height - 4, 'wood');
  for (let i = 0; i < 3; i++)
    p(x - width / 2 + 3 + i * (width / 3), y - height + 3, 1, height - 5, 'woodDark');
  p(x - width / 2, y - height, width, 3, 'woodLight');
  p(x - width / 2, y - 4, width, 3, 'woodLight');
  p(x - width / 2 + 4, y - height, 3, height, 'metalDark');
  p(x + width / 2 - 7, y - height, 3, height, 'metalDark');
  if (open) {
    p(x - width / 2 + 2, y - height + 3, width - 4, 5, 'ink');
    p(x - width / 2 + 3, y - height - 8, width - 6, 6, 'wood');
  } else {
    p(x - 3, y - height + 2, 6, 8, 'brassDark');
    p(x - 2, y - height + 3, 4, 2, 'brassLight');
  }
}

function fixtureWheel(ctx, x, y, r, angle = 0) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8;
    p(x + Math.cos(a) * r - 2, y + Math.sin(a) * r - 2, 4, 4, 'metalDark');
    p(x + Math.cos(a) * (r - 2) - 1, y + Math.sin(a) * (r - 2) - 1, 2, 2, 'brass');
  }
  for (let i = 0; i < 4; i++) {
    const a = angle + (i * Math.PI) / 2;
    descentLine(ctx, x, y, x + Math.cos(a) * (r - 3), y + Math.sin(a) * (r - 3), 2, 'brass');
  }
  p(x - 3, y - 3, 6, 6, 'metalDark');
  p(x - 2, y - 2, 3, 2, 'brassLight');
}

function fixturePlatform(ctx, id) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const green = id === 'garden',
    wet = id === 'reservoir';
  p(-105, 24, 211, 34, '#111a145c');
  p(-100, 25, 201, 25, green ? '#374331' : wet ? '#35443e' : '#3c4032');
  p(-100, 25, 201, 2, green ? '#657057' : '#686a50');
  p(-101, 49, 203, 5, '#1c2a20');
  for (let i = 0; i < 6; i++) {
    const x = -98 + i * 34;
    p(x, 29, 1, 17, '#28362a');
    p(x + 3, 47, 28, 1, '#4b5340');
  }
  p(-88, 57, 31, 2, '#53604555');
  p(51, 58, 34, 2, '#53604555');
}

function drawGardenEndingBed(ctx, t, complete) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  p(-36, 7, 76, 16, 'woodDark');
  p(-36, 5, 76, 4, 'woodLight');
  p(-34, 9, 72, 10, complete ? '#554b30' : '#3e6153');
  for (let i = 0; i < 4; i++) {
    p(-33 + i * 18, 18, 15, 2, 'wood');
    if (i) descentPlant(ctx, -32 + i * 19, 6, t + i, complete ? 0.8 : 0.25);
  }
  p(-42, -25, 9, 45, 'metalDark');
  p(-40, -24, 3, 43, 'metalLight');
  p(-41, -26, 19, 5, 'metal');
  p(-33, -23, 8, 9, 'brassDark');
  p(-31, -22, 3, 6, 'brassLight');
  if (!complete) {
    p(-28, -14, 3, 20, 'water');
    p(-32, 10, 61, 1, '#8bb2a0');
    p(-18, 13, 28, 1, '#739d8c');
  }
  for (let i = 0; i < 7; i++) {
    const x = -26 + i * 9;
    ctx.save();
    ctx.translate(x, -17);
    ctx.scale(0.32, 0.32);
    descentFrame(ctx, 0, 0, false, t, i, true);
    ctx.restore();
    if (i < 6) {
      p(x - 2, -15, 4, 2, '#936e4e');
      p(x - 1, -15, 2, 1, '#c19e69');
    }
  }
  p(29, -31, 12, 4, 'brassDark');
  p(31, -30, 8, 2, 'brass');
  p(-94, 4, 40, 35, 'woodDark');
  p(-92, 3, 36, 4, 'woodLight');
  p(-91, 9, 33, 23, '#334c40');
  p(-89, complete ? 25 : 12, 29, complete ? 3 : 16, '#537f72');
  for (let i = 0; i < 3; i++) descentPlant(ctx, 61 + i * 13, 33, t + i, complete ? 0.7 : 0.25);
  p(54, 32, 45, 5, 'wood');
  p(53, 31, 46, 2, 'woodLight');
  fixtureWheel(ctx, -40, -24, 11);
  for (let i = 0; i < 4; i++) p(-90 + i * 8, 37, 5, 1, 'water');
}

function descentFrame(ctx, x, y, opened, t, index = 0, empty = false) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  p(x - 12, y - 53, 24, 54, 'ink');
  p(x - 10, y - 51, 20, 49, 'metalDark');
  p(x - 8, y - 48, 16, 43, '#25342f');
  p(x - 10, y - 51, 20, 2, 'brass');
  p(x - 10, y - 49, 2, 46, 'metal');
  p(x + 8, y - 49, 2, 46, 'metal');
  p(x - 13, y - 2, 26, 5, 'stoneDark');
  p(x - 11, y - 2, 22, 1, 'brassLight');
  const shift = opened ? 11 : 0;
  p(x - 7 - shift, y - 45, 5, 37, 'metal');
  p(x + 2 + shift, y - 45, 5, 37, 'metal');
  p(x - 6 - shift, y - 43, 1, 32, 'metalLight');
  p(x + 3 + shift, y - 43, 1, 32, 'metalLight');
  p(x - 3, y - 12, 6, 4, opened ? 'brassLight' : 'brassDark');
  if (!empty)
    descentSmallFlame(
      ctx,
      x,
      y - 22 - (opened ? Math.sin(t * 2 + index) * 2 : 0),
      t + index,
      opened ? 1 : 0.55
    );
}

function descentWick(ctx, x, y, t, scale = 1) {
  drawWickCharacter(ctx, x, y - 7, 30 * scale, t);
}

function descentSmallFlame(ctx, x, y, t, scale = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c),
    flick = Math.round(Math.sin(t * 6));
  p(-5, -6, 10, 10, '#73452c');
  p(-4, -8, 8, 11, '#c8853f');
  p(-3, -11 + flick, 5, 13, '#f0bb64');
  p(-1, -13 + flick, 3, 13, '#f9d995');
  p(-1, -6, 3, 7, '#fff1be');
  p(-2, 3, 5, 2, '#b5793c');
  ctx.restore();
}

function drawDescentResident(ctx, resident, time, mode) {
  const t = save.motion ? 0 : time,
    { x, y, npc } = resident;
  if (npc === 'wick') {
    drawWickCharacter(ctx, x, y - 27, 30, t, { speaking: mode === 'talk', lookX: 1, lookY: 0 });
    descentPixel(ctx, x - 8, y - 12, 16, 2, '#7e613135');
    return;
  }
  descentShadow(ctx, x, y, 23);
  ctx.save();
  ctx.translate(Math.round(x - 24), Math.round(y - 54));
  ResidentArt.paint(ctx, npc, mode, Math.floor(t * (mode === 'talk' ? 6 : 4)) % 16, 1);
  ctx.restore();
}

function drawDescentPortrait(ctx, speaker, time = 0) {
  const name = String(speaker || '').toLowerCase(),
    id = name === 'oren' ? 'oren' : name === 'nell' ? 'nell' : null,
    t = typeof save !== 'undefined' && save.motion ? 0 : time;
  if (!id && !['wick', 'you', 'ember', 'mara'].includes(name)) return false;
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.scale(ctx.canvas.width / 120, ctx.canvas.height / 120);
  descentPixel(ctx, 0, 0, 120, 120, '#202b24');
  descentPixel(ctx, 6, 6, 108, 108, '#2a352b');
  for (let y = 10; y < 110; y += 10) descentPixel(ctx, 10, y, 100, 1, '#71806417');
  descentPixel(ctx, 6, 6, 108, 1, '#a38d5866');
  descentPixel(ctx, 6, 113, 108, 1, '#a38d5866');
  if (id && typeof ResidentArt !== 'undefined') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(7, 7, 106, 106);
    ctx.clip();
    ctx.translate(-14, -13);
    ctx.scale(3.2, 3.2);
    ResidentArt.paint(ctx, id, 'talk', Math.floor(t * 6) % 16, 1);
    ctx.restore();
  } else if (name === 'mara') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(7, 7, 106, 106);
    ctx.clip();
    descentArtSprite(ctx, 'gateWarden', 60, 159, 153, t);
    ctx.restore();
  } else if (name === 'wick') {
    drawWickCharacter(ctx, 60, 62, 88, t);
  } else descentArtEmber(ctx, 60, 75, t, 1.45);
  ctx.restore();
  return true;
}

function descentArtSprite(ctx, key, x, y, height, t, alpha = 1) {
  const sprite = typeof SPR !== 'undefined' ? SPR[key] : null;
  if (!sprite?.frames?.length) return false;
  const frame = sprite.frames[Math.floor(t * (sprite.fps || 4)) % sprite.frames.length],
    scale = height / sprite.H;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    frame,
    Math.round(x - (sprite.W * scale) / 2),
    Math.round(y - height),
    Math.round(sprite.W * scale),
    Math.round(height)
  );
  ctx.restore();
  return true;
}

function descentArtEmber(ctx, x, y, t, scale = 1) {
  if (typeof drawHearthEmber === 'function') {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y - 12));
    ctx.scale(scale * 1.25, scale * 1.25);
    drawHearthEmber(ctx, 0, 0, t);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);
  descentShadow(ctx, 0, 4, 20);
  const orbit = t * 1.78;
  for (let i = 0; i < 3; i++) {
    const a = orbit + (i * Math.PI * 2) / 3,
      sx = Math.cos(a) * 17,
      sy = -15 + Math.sin(a) * 7;
    if (!descentArtSprite(ctx, 'pShard', sx, sy + 3, 10, t))
      descentSmallFlame(ctx, sx, sy, t + i, 0.4);
  }
  if (!descentArtSprite(ctx, 'pIdle', 0, 0, 31, t)) descentSmallFlame(ctx, 0, -13, t, 1.25);
  ctx.restore();
}

function drawHearthResidents(ctx, time = 0, showPeople = false) {
  const { chapters } = descentData(),
    t = save.motion ? 0 : time;
  if (chapters.garden?.cleared) {
    descentPlant(ctx, 171, 310, t, 0.9);
    descentPlant(ctx, 197, 311, t + 1.7, 0.6);
    if (showPeople) {
      descentShadow(ctx, 157, 327, 23);
      ctx.save();
      ctx.translate(133, 273);
      ResidentArt.paint(ctx, 'nell', 'idle', Math.floor(t * 4) % 16, 1);
      ctx.restore();
    }
  }
  if (chapters.reservoir?.cleared) {
    hearthRoomWorkbench(ctx, 455, 298);
    descentPixel(ctx, 445, 291, 18, 2, 'metalLight');
    descentPixel(ctx, 459, 287, 3, 8, 'brass');
    if (showPeople) {
      descentShadow(ctx, 410, 322, 24);
      ctx.save();
      ctx.translate(386, 268);
      ResidentArt.paint(ctx, 'oren', 'work', Math.floor(t * 8) % 16, 1);
      ctx.restore();
    }
  }
  if (!chapters.gate?.cleared) return;
  descentPixel(ctx, 403, 155, 24, 57, 'metalDark');
  descentPixel(ctx, 404, 156, 22, 2, 'metal');
  for (const [i, id] of ['gate', 'reservoir', 'foundry', 'archive', 'choir', 'citadel'].entries()) {
    const x = 407 + (i % 2) * 10,
      y = 164 + Math.floor(i / 2) * 13;
    descentPixel(ctx, x, y, 6, 6, chapters[id]?.cleared ? '#d4ba77' : '#344536');
    if (chapters[id]?.cleared) descentPixel(ctx, x + 1, y + 1, 2, 3, '#f1dda2');
  }
}

function descentEndingWall(ctx, light = false) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  p(0, 0, 640, 360, light ? '#6f8772' : '#18211e');
  for (let row = 0; row < 10; row++)
    for (let col = -1; col < 12; col++) {
      const x = col * 60 + (row % 2) * 30,
        y = 14 + row * 25;
      p(
        x + 2,
        y,
        56,
        23,
        light
          ? ['#747b63', '#7f8266', '#696e58'][(row + col + 30) % 3]
          : ['#303b32', '#374136', '#29342e'][(row + col + 30) % 3]
      );
      p(x + 3, y, 53, 2, light ? '#a4a385' : '#4e5845');
    }
  p(0, 265, 640, 95, light ? '#74765b' : '#353d30');
  for (let row = 0; row < 4; row++) {
    p(0, 267 + row * 25, 640, 2, light ? '#565e48' : '#202b25');
    for (let col = 0; col < 11; col++)
      p(col * 64 + (row % 2) * 32, 269 + row * 25, 2, 23, light ? '#666c51' : '#28342b');
  }
}

function drawDescentEnding(ctx, step, time = 0, walk = null) {
  const t = save.motion ? 4 : time;
  ctx.save();
  ctx.setTransform(ctx.canvas.width / 640, 0, 0, ctx.canvas.height / 360, 0, 0);
  ctx.imageSmoothingEnabled = false;
  if (step >= 4) drawFinaleHomecoming(ctx, step, t, walk);
  else drawFinaleHeart(ctx, step, t);
  ctx.restore();
}

function drawDescentDemoEnding(ctx, elapsedOrData = 0, still = false) {
  const info = elapsedOrData && typeof elapsedOrData === 'object' ? elapsedOrData : {},
    elapsed =
      typeof elapsedOrData === 'number'
        ? elapsedOrData
        : Number(info.elapsed ?? info.time ?? info.t ?? 0),
    t = still || info.still || (typeof save !== 'undefined' && save.motion) ? 8 : elapsed,
    p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  ctx.save();
  ctx.setTransform(ctx.canvas.width / 640, 0, 0, ctx.canvas.height / 360, 0, 0);
  ctx.imageSmoothingEnabled = false;
  if (t < 4.2) {
    p(0, 0, 640, 360, '#24372c');
    for (let row = 0; row < 9; row++)
      for (let col = -1; col < 12; col++) {
        const x = col * 60 + (row % 2) * 30,
          y = 15 + row * 25;
        p(x + 2, y, 56, 23, ['#344333', '#3a4936', '#304131'][(row + col + 30) % 3]);
        p(x + 3, y, 52, 2, '#596348');
      }
    p(0, 240, 640, 120, '#3d4936');
    for (let y = 244; y < 360; y += 27) {
      p(0, y, 640, 2, '#2a392d');
      for (let x = 0; x < 640; x += 64) p(x + (y % 2) * 20, y, 2, 25, '#2c3c2d');
    }
    for (const x of [34, 592]) {
      p(x, 23, 15, 219, '#283b2a');
      p(x + 3, 24, 6, 214, '#58704b');
      for (let i = 0; i < 8; i++) {
        p(x - 8, 39 + i * 23, 18, 7, '#698252');
        p(x + 6, 48 + i * 23, 21, 8, '#82965f');
      }
    }
    p(233, 26, 171, 107, '#1a2923');
    p(239, 31, 159, 96, '#6c8e79');
    for (let i = 0; i < 4; i++) {
      p(243 + i * 39, 32, 4, 94, '#536d50');
      p(243, 55 + i * 24, 150, 3, '#4b6549');
    }
    p(240, 128, 160, 7, '#8a9062');
    const drain = Math.min(1, Math.max(0, t / 2.8));
    if (drain < 1) {
      p(118, 276, 359, Math.max(1, Math.round((1 - drain) * 32)), '#426e60');
      p(131, 281, 110, 2, '#759c7d');
      p(300, 288, 143, 1, '#6b9173');
    }
    ctx.save();
    ctx.translate(440, 235);
    ctx.scale(1.7, 1.7);
    fixturePlatform(ctx, 'garden');
    drawGardenEndingBed(ctx, t, drain > 0.6);
    ctx.restore();
    if (typeof ResidentArt !== 'undefined') {
      ctx.save();
      ctx.translate(328, 218);
      ResidentArt.paint(ctx, 'nell', drain < 0.8 ? 'work' : 'idle', Math.floor(t * 8) % 16, 1);
      ctx.restore();
    }
    descentArtEmber(ctx, 258, 286, t, 1.05);
    descentWick(ctx, 217, 269, t, 1);
    for (let i = 0; i < 5; i++) {
      p(515 + i * 10, 282 - i * 7, 75 - i * 10, 6, '#637252');
      p(515 + i * 10, 282 - i * 7, 75 - i * 10, 1, '#91a475');
    }
    descentLamp(ctx, 166, 194, t, true, 1);
  } else {
    if (typeof hearthBuildRoom === 'function') ctx.drawImage(hearthBuildRoom(), 0, 0);
    else descentEndingWall(ctx);
    if (typeof hearthFlame === 'function') hearthFlame(ctx, 326, 219, t, 1.08);
    descentLamp(ctx, 227, 264, t, true, 0.85);
    descentPlant(ctx, 173, 310, t, 0.9);
    descentPlant(ctx, 197, 311, t + 1, 0.5);
    if (typeof ResidentArt !== 'undefined') {
      ctx.save();
      ctx.translate(135, 273);
      ResidentArt.paint(ctx, 'nell', 'idle', Math.floor(t * 4) % 16, 1);
      ctx.restore();
    }
    descentArtEmber(ctx, 326, 302, t, 1);
    descentWick(ctx, 284, 284, t, 1);
    p(494, 302, 8, 3, '#bc9e61');
    p(508, 302, 8, 3, '#bc9e61');
    p(522, 302, 8, 3, '#bc9e61');
  }
  p(0, 0, 640, 4, '#19251c');
  p(0, 356, 640, 4, '#19251c');
  ctx.restore();
}
