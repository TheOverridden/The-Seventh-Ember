'use strict';

const homecomingBackdrops = new Map();

function homecomingBackdrop(key, paint) {
  let canvas = homecomingBackdrops.get(key);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    paint(ctx);
    homecomingBackdrops.set(key, canvas);
  }
  return canvas;
}

function homecomingNoise(i) {
  return (Math.imul(i + 187, 48271) ^ Math.imul(i + 19, 2654435761)) >>> 0;
}

function homecomingArch(x, top, width, bottom) {
  return [
    [x, bottom],
    [x, top + width * 0.41],
    [x + width * 0.047, top + width * 0.26],
    [x + width * 0.16, top + width * 0.12],
    [x + width * 0.32, top + width * 0.03],
    [x + width * 0.44, top],
    [x + width * 0.56, top],
    [x + width * 0.68, top + width * 0.03],
    [x + width * 0.84, top + width * 0.12],
    [x + width * 0.953, top + width * 0.26],
    [x + width, top + width * 0.41],
    [x + width, bottom],
  ];
}

function homecomingBrickWall(ctx, bottom, shades) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  p(0, 0, 640, 360, shades[0]);
  for (let y = 0, row = 0; y < bottom; y += 24, row++) {
    for (let x = row % 2 ? -22 : -6, col = 0; x < 640; col++) {
      const seed = homecomingNoise(row * 19 + col),
        w = 39 + seed % 21;
      p(x + 1, y + 1, w - 2, 22, shades[1 + seed % 3]);
      p(x + 3, y + 2, w - 6, 1, shades[4]);
      if (seed % 5 === 0) {
        p(x + 10, y + 9, 17, 1, shades[4]);
        p(x + 25, y + 9, 2, 3, shades[4]);
      }
      x += w;
    }
  }
}

function homecomingFloor(ctx, start, center, tones) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  p(0, start, 640, 360 - start, tones[0]);
  let top = start;
  for (let row = 0; top < 360; row++) {
    const bottom = Math.min(360, top + 7 + row * 5);
    for (let tile = -14; tile < 14; tile++) {
      const off = tile + (row % 2 === 0 ? 0.5 : 0),
        near = 24 + row * 7,
        far = near - 5,
        x = center + off * far,
        y = center + off * near,
        color = tones[1 + homecomingNoise(row * 28 + tile) % 3];
      descentPoly(ctx, [[x, top], [x + far - 2, top], [y + near - 3, bottom - 1], [y, bottom - 1]], color);
      if (homecomingNoise(row * 29 + tile) % 4 === 0)
        p(x + 2, top + 1, far * 0.46, 1, tones[4]);
    }
    top = bottom;
  }
}

function homecomingHearthRoom(ctx) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c),
    poly = (points, color) => descentPoly(ctx, points, color);
  homecomingBrickWall(ctx, 225, ['#231a21', '#423235', '#473637', '#393034', '#68504a']);
  homecomingFloor(ctx, 225, 252, ['#241c21', '#4a3737', '#58403a', '#62453b', '#886150']);
  p(0, 210, 640, 15, '#2e2628');
  p(0, 209, 640, 2, '#634c43');
  p(0, 222, 640, 3, '#18171b');

  for (const [x, w] of [[0, 20], [103, 17], [547, 14], [617, 23]]) {
    p(x, 0, w, 225, '#302327');
    p(x + 2, 0, 3, 220, '#5b4039');
    p(x + w - 3, 8, 2, 210, '#201c20');
    p(x - 3, 196, w + 7, 6, '#50372f');
    p(x - 3, 197, w + 7, 1, '#795140');
    p(x - 5, 214, w + 11, 12, '#39292a');
  }
  p(0, 17, 640, 19, '#38292c');
  p(0, 18, 640, 2, '#69493d');
  p(0, 32, 640, 4, '#211e22');
  for (let i = 0; i < 22; i++)
    p(i * 29 + 4, 22, 15 + (i % 3) * 3, 1, i % 5 ? '#4b3734' : '#805344');

  const warmLight = ctx.createRadialGradient(244, 215, 18, 257, 204, 204);
  warmLight.addColorStop(0, '#d9864e6b');
  warmLight.addColorStop(0.48, '#c6734243');
  warmLight.addColorStop(1, '#d9894000');
  p(56, 0, 392, 360, warmLight);

  poly(homecomingArch(147, 62, 202, 232), '#2b2022');
  poly(homecomingArch(151, 62, 194, 224), '#9e6f54');
  poly(homecomingArch(157, 67, 181, 224), '#6b4c42');
  poly(homecomingArch(171, 84, 154, 226), '#d19360');
  poly(homecomingArch(178, 90, 140, 226), '#201b21');
  poly(homecomingArch(185, 98, 126, 219), '#522d28');
  for (const side of [-1, 1]) {
    const x = side < 0 ? 154 : 340;
    for (let y = 142; y < 220; y += 19) {
      p(x - 2, y, 21, 2, '#49332f');
      p(x - 1, y + 2, 16, 1, '#b27b5a');
    }
    const joints = [[35, 13, 26, 29], [67, 27, 54, 43], [84, 53, 65, 61], [96, 79, 71, 85]];
    for (const [a, ay, b, by] of joints)
      descentLine(ctx, 248 + side * a, 62 + ay, 248 + side * b, 62 + by, 2, '#4a342f');
  }
  for (let row = 0; row < 5; row++) {
    const y = 128 + row * 18,
      left = row ? 187 : 196;
    p(left, y, 494 - 2 * left, 1, '#8a4837');
    for (let x = left + (row % 2 ? 11 : 27); x < 302; x += 40)
      p(x, y + 1, 1, 17, '#73382d');
  }

  poly([[151, 223], [345, 223], [363, 242], [134, 242]], '#8f6150');
  poly([[164, 225], [334, 225], [349, 237], [149, 237]], '#5b4037');
  p(134, 242, 229, 9, '#402c2b');
  p(135, 242, 227, 2, '#be875d');
  p(199, 216, 101, 4, '#1b1a1b');
  for (let x = 202; x < 300; x += 15) {
    p(x, 204, 4, 15, '#1f1b20');
    p(x, 204, 1, 13, '#70523f');
  }
  p(198, 207, 104, 4, '#312423');
  p(200, 207, 100, 1, '#806047');
  const hearthFloorLight = ctx.createRadialGradient(249, 231, 3, 265, 254, 138);
  hearthFloorLight.addColorStop(0, '#fbc38260');
  hearthFloorLight.addColorStop(0.46, '#dc8f4932');
  hearthFloorLight.addColorStop(1, '#e78c4900');
  p(122, 226, 310, 121, hearthFloorLight);
  p(170, 58, 155, 9, '#46322f');
  p(164, 55, 166, 5, '#93674e');
  p(164, 55, 165, 1, '#c0875e');
  p(233, 54, 30, 10, '#c19469');
  poly([[248, 56], [255, 60], [248, 65], [241, 60]], '#583c36');
  p(247, 59, 2, 3, '#f2c78a');

  p(434, 63, 72, 145, '#281e23');
  p(440, 66, 61, 137, '#5b3d34');
  p(445, 72, 51, 78, '#2f2225');
  p(445, 154, 51, 45, '#34282a');
  p(442, 148, 57, 6, '#836049');
  p(442, 148, 57, 1, '#b68760');
  p(444, 199, 53, 2, '#8f674c');
  p(448, 90, 46, 2, '#906d52');
  p(449, 90, 43, 1, '#c39c70');
  p(459, 79, 2, 9, '#b78b59');
  p(483, 79, 2, 9, '#8f6847');
  for (const [x, y, color, edge] of [
    [452, 93, '#685953', '#b19c80'],
    [472, 94, '#654843', '#ac725a'],
    [454, 108, '#695746', '#c39e74'],
    [478, 114, '#5b4e58', '#8f818b'],
    [451, 178, '#796052', '#c39e74'],
    [465, 167, '#66574e', '#a58d71'],
    [468, 178, '#684847', '#aa746a'],
  ]) {
    p(x, y, 14, 12, color);
    p(x, y, 14, 2, edge);
    p(x + 1, y + 9, 12, 1, edge);
  }
  for (const [x, y, cloth, hem] of [[450, 95, '#776d60', '#c2a785'], [473, 98, '#6f4946', '#b8886e']]) {
    p(x + 2, y + 4, 18, 41, '#241e23');
    poly([[x, y], [x + 17, y + 1], [x + 16, y + 36], [x + 12, y + 39], [x + 1, y + 36]], cloth);
    p(x + 3, y + 2, 2, 33, hem);
    p(x + 1, y + 31, 15, 2, hem);
    p(x + 8, y + 5, 1, 32, '#382b30');
    for (let i = 0; i < 4; i++) p(x + i * 4 + 1, y + 36, 1, 2, hem);
  }
  p(511, 229, 67, 6, '#3b2c2c');
  p(516, 225, 57, 6, '#865940');
  p(516, 225, 57, 1, '#c38b60');
  p(518, 234, 4, 11, '#51362f');
  p(550, 219, 15, 5, '#33272a');
  p(548, 217, 18, 2, '#9e7761');
  p(551, 216, 12, 1, '#c39b7c');
  p(563, 210, 9, 8, '#6d4a3c');
  p(564, 209, 6, 2, '#c39570');
  p(571, 212, 3, 5, '#423236');
  p(568, 234, 4, 11, '#51362f');
  poly([[381, 237], [428, 237], [441, 247], [385, 247]], '#8c5e48');
  p(381, 247, 60, 5, '#503738');
  p(385, 251, 5, 12, '#423034');
  p(431, 251, 5, 10, '#392b2e');
  poly([[387, 236], [418, 234], [429, 242], [393, 245]], '#997365');
  poly([[387, 233], [417, 232], [423, 239], [392, 242]], '#b99a80');
  p(393, 238, 28, 1, '#d3ad87');
  p(393, 243, 35, 1, '#6c504d');
  descentCrate(ctx, 81, 262, 53, 33);
  descentCrate(ctx, 55, 281, 50, 28);
  p(35, 249, 53, 6, '#807063');
  p(38, 247, 47, 6, '#aa9680');
  p(40, 246, 38, 3, '#c3aa8b');
  p(81, 250, 5, 13, '#746455');
  p(42, 255, 35, 2, '#9b866f');
  p(40, 259, 37, 1, '#a19680');
  p(49, 242, 18, 4, '#6a524b');
  p(48, 241, 20, 3, '#a58c79');
  p(50, 241, 16, 1, '#beaa94');
  descentCrate(ctx, 519, 268, 39, 27, true);
  descentPlant(ctx, 596, 258, 1, 0.8);

  const rug = [[183, 278], [379, 278], [417, 344], [145, 344]];
  poly(rug, '#3d2c2e');
  poly([[187, 281], [375, 281], [408, 338], [154, 338]], '#70423e');
  poly([[200, 284], [362, 284], [390, 329], [172, 329]], '#513337');
  for (const x of [212, 281, 351]) {
    poly([[x, 287], [x + 15, 301], [x, 315], [x - 15, 301]], '#95653e');
    poly([[x, 291], [x + 11, 301], [x, 311], [x - 11, 301]], '#572f32');
    p(x - 2, 299, 4, 4, '#cc9462');
  }
  for (let x = 151; x < 418; x += 5) p(x, 344, 1, 4, '#644340');
  for (const [left, facing] of [[178, -1], [387, 1]]) {
    for (let i = 0; i < 11; i++) {
      const x = left + facing * Math.round(i * 1.16), y = 290 + i * 4;
      p(x, y, 3, 2, i % 2 ? '#b07b55' : '#75504b');
      p(x + facing * 3, y + 2, 1, 1, '#ad754f');
    }
  }
  poly([[0, 318], [29, 324], [56, 360], [0, 360]], '#272026');
  poly([[640, 289], [612, 313], [600, 360], [640, 360]], '#241c23');
}

function homecomingHearth(ctx, t) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  ctx.drawImage(homecomingBackdrop('hearth', homecomingHearthRoom), 0, 0);
  descentLamp(ctx, 77, 131, t, true, 1.1);
  descentLamp(ctx, 536, 212, t + 1.1, true, 0.85);
  hearthFlame(ctx, 246, 207, t, 1.48);
  for (let i = 0; i < 8; i++) {
    const rise = (t * (11 + i % 4) + i * 12) % 94,
      drift = Math.sin(rise * 0.13 + i);
    p(219 + i * 8 + drift * 3, 202 - rise, i === 5 ? 2 : 1, 1, rise < 47 ? '#efb274' : '#b27254');
  }

  const lights = [[128, 242], [169, 263], [214, 282], [407, 303], [470, 278], [244, 318]];
  for (const [i, [x, floorY]] of lights.entries()) {
    const y = floorY + Math.round(Math.sin(t * 2.2 + i * 0.76) * 2);
    descentShadow(ctx, x, floorY + 6, 14);
    descentSmallFlame(ctx, x, y, t + i * 0.5, i % 3 ? 0.56 : 0.74);
  }
  descentArtEmber(ctx, 318, 296, t, 1.3);
  descentWick(ctx, 354, 268, t + 1, 1.12);
}

function homecomingSun(ctx, x, y, r, color) {
  for (let i = -r; i < r; i += 2) {
    const dx = Math.floor(Math.sqrt(r * r - (i + 1) ** 2));
    descentPixel(ctx, x - dx, y + i, dx * 2, 2, color);
  }
}

function homecomingTown(ctx, x, y, tints) {
  const p = (a, b, w, h, c) => descentPixel(ctx, a, b, w, h, c);
  for (let i = 0; i < 18; i++) {
    const seed = homecomingNoise(i + 430),
      cx = x + i * 12 + seed % 6,
      cy = y + (Math.abs(i - 6) % 3) * 4,
      w = 7 + seed % 8,
      h = 7 + (seed >>> 9) % 7;
    p(cx, cy - h, w, h + 5, tints[i % 2]);
    descentPoly(ctx, [[cx - 3, cy - h], [cx + w / 2 + 1, cy - h - 5 - i % 4], [cx + w + 2, cy - h]], tints[2]);
    if (i % 3 !== 1) {
      p(cx + w - 5, cy - h - 6, 2, 6, tints[2]);
      p(cx + 2, cy - h + 3, 2, 2, tints[3]);
    }
  }
  p(x + 122, y - 35, 16, 38, tints[1]);
  p(x + 124, y - 30, 5, 28, tints[0]);
  descentPoly(ctx, [[x + 119, y - 34], [x + 130, y - 48], [x + 141, y - 34]], tints[2]);
  p(x + 129, y - 51, 1, 7, tints[2]);
  p(x + 129, y - 29, 3, 6, tints[3]);
}

function homecomingValley(ctx, bright) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c),
    poly = (points, color) => descentPoly(ctx, points, color);
  const colors = bright
    ? ['#687889', '#8c8397', '#b3929d', '#d69f99', '#ecb29b', '#f3c09e', '#f4cfa4', '#fad8a6']
    : ['#505f78', '#697087', '#938399', '#bc8e97', '#d69e98', '#eeb5a0', '#f0c19f', '#f8cc9f'];
  let y = 0;
  const firstBands = [];
  for (const [i, h] of [26, 20, 19, 16, 15, 14, 12, 75].entries()) {
    p(0, y, 640, h, colors[i]);
    if (i !== 0) firstBands.push([y, colors[i - 1], colors[i]]);
    y += h;
  }
  for (const [edge, above, below] of firstBands) {
    for (let row = -3; row <= 2; row++)
      for (let x = (row + 4) % 2 * 2; x < 640; x += 4) {
        const pattern = (x / 2 + row * 5) & 3;
        if (pattern > Math.abs(row)) p(x, edge + row, 2, 1, row < 0 ? below : above);
      }
  }
  const dawn = ctx.createRadialGradient(443, 91, 28, 443, 91, 93);
  dawn.addColorStop(0, '#ffdfb355');
  dawn.addColorStop(0.55, '#ffe1af23');
  dawn.addColorStop(1, '#fff4ca00');
  p(345, 0, 196, 185, dawn);
  homecomingSun(ctx, 443, 89, 30, bright ? '#ffeec0' : '#ffe1ac');
  p(424, 99, 42, 2, '#f6d1a7');
  p(419, 106, 47, 1, '#fff0ba');

  for (const [x, cy, w] of [[-37, 54, 232], [93, 84, 117], [224, 57, 102], [485, 60, 176], [525, 113, 140]]) {
    poly(
      [[x, cy], [x + w * 0.22, cy - 2], [x + w * 0.36, cy - 5],
        [x + w * 0.52, cy - 5], [x + w * 0.66, cy - 3], [x + w, cy + 1],
        [x + w * 0.89, cy + 3], [x + w * 0.62, cy + 5], [x + w * 0.29, cy + 3]],
      '#f3cfb07a'
    );
    p(x + 19, cy + 1, w * 0.65, 1, '#ffe9bc91');
    p(x + w * 0.43, cy + 6, w * 0.47, 1, '#edbaad8c');
    p(x + 62, cy + 9, w * 0.55, 1, '#ffe1ac4d');
  }
  poly([[0, 134], [80, 91], [105, 100], [142, 83], [176, 108], [215, 98], [274, 115], [303, 108], [370, 125], [455, 116], [519, 100], [570, 105], [615, 78], [640, 93], [640, 197], [0, 197]], '#a08089');
  poly([[0, 134], [80, 91], [105, 100], [142, 83], [176, 108], [214, 98], [268, 114], [214, 103], [179, 113], [141, 89], [107, 106], [81, 97], [0, 142]], '#bc9293');
  poly([[546, 103], [570, 105], [615, 78], [640, 93], [640, 100], [616, 85], [574, 110]], '#c0918e');
  poly([[0, 148], [79, 125], [125, 134], [150, 132], [188, 144], [235, 143], [296, 152], [354, 138], [380, 143], [415, 134], [492, 140], [563, 123], [640, 139], [640, 206], [0, 206]], '#786f80');
  poly([[0, 153], [81, 131], [119, 139], [184, 145], [251, 149], [309, 161], [364, 148], [417, 144], [464, 146], [521, 141], [593, 138], [640, 148], [640, 206], [0, 206]], '#827687');
  p(231, 153, 398, 2, '#e7b89c78');
  p(264, 158, 268, 2, '#e7b89c54');
  p(303, 166, 286, 1, '#ffcca380');
  homecomingTown(ctx, 334, 171, ['#83747e', '#99838a', '#736875', '#dfa68c']);
  poly([[0, 169], [68, 153], [115, 155], [181, 175], [238, 171], [300, 181], [365, 180], [434, 174], [510, 181], [590, 164], [640, 162], [640, 236], [0, 236]], '#555f63');
  poly([[0, 188], [99, 174], [192, 183], [239, 182], [287, 194], [339, 196], [405, 186], [446, 189], [524, 188], [594, 175], [640, 175], [640, 241], [0, 241]], '#67716b');
  for (let i = 0; i < 30; i++) {
    const q = homecomingNoise(i + 1120),
      x = q % 640,
      yy = 174 + (q >>> 12) % 9;
    if (x < 163 || x > 248) p(x, yy, 4 + q % 17, 1, '#7c807599');
    if (x > 170 && x < 600) p(x, yy + 8, 6 + q % 17, 1, '#c4a29355');
  }
  const haze = bright ? '#f7c89d85' : '#efbd9962';
  p(64, 165, 198, 1, haze);
  p(129, 170, 145, 2, haze);
  p(275, 175, 328, 1, haze);
  p(370, 182, 217, 2, haze);
}

function homecomingGateRoom(ctx) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c),
    poly = (points, color) => descentPoly(ctx, points, color);
  homecomingBrickWall(ctx, 258, ['#171c24', '#25303b', '#2e3841', '#323d46', '#49515b']);
  homecomingFloor(ctx, 251, 318, ['#1d232b', '#38434b', '#425053', '#49575a', '#64716b']);
  poly(homecomingArch(124, 14, 390, 258), '#171b24');
  poly(homecomingArch(130, 15, 380, 251), '#3c444b');
  poly(homecomingArch(140, 20, 360, 255), '#9d856f');
  poly(homecomingArch(146, 25, 348, 253), '#51575a');
  poly(homecomingArch(166, 45, 308, 252), '#282930');
  poly(homecomingArch(172, 49, 296, 253), '#9c8270');

  const aperture = homecomingArch(179, 57, 282, 257);
  ctx.save();
  ctx.beginPath();
  aperture.forEach(([x, y], i) => i ? ctx.lineTo(Math.round(x), Math.round(y)) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.clip();
  ctx.save();
  ctx.translate(-28, 33);
  ctx.scale(0.82, 0.88);
  homecomingValley(ctx, false);
  ctx.restore();
  poly([[177, 184], [254, 182], [284, 188], [352, 180], [460, 176], [464, 262], [178, 262]], '#818879');
  poly([[290, 192], [359, 190], [405, 260], [234, 260]], '#afa38c');
  p(286, 203, 76, 2, '#d0b190');
  p(277, 218, 95, 2, '#bfb199');
  ctx.restore();

  poly([[179, 249], [460, 249], [484, 291], [151, 291]], '#777464');
  poly([[184, 248], [457, 248], [481, 287], [153, 287]], '#a39a7e');
  for (let row = 0; row < 4; row++) {
    p(181 - row * 8, 250 + row * 11, 277 + row * 16, 2, '#645e59');
    p(182 - row * 8, 250 + row * 11, 274 + row * 16, 1, '#c5ac8c');
  }
  poly([[224, 249], [390, 249], [570, 360], [82, 360]], '#eab98724');
  poly([[251, 250], [352, 250], [462, 360], [143, 360]], '#fbd08f24');
  descentLine(ctx, 225, 252, 98, 358, 1, '#dfb48e5e');
  descentLine(ctx, 389, 251, 559, 357, 1, '#fac18e3f');

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(320, 0);
    ctx.scale(side, 1);
    poly([[159, 104], [215, 125], [215, 276], [158, 249]], '#1b1e27');
    poly([[163, 111], [208, 132], [208, 269], [163, 246]], '#554448');
    poly([[164, 116], [187, 128], [187, 253], [164, 244]], '#6e4e45');
    poly([[188, 129], [206, 137], [206, 263], [188, 252]], '#483a40');
    descentLine(ctx, 163, 112, 163, 246, 2, '#cc936b');
    for (const h of [150, 194, 231]) {
      descentLine(ctx, 164, h, 206, h + 21, 5, '#2c282e');
      descentLine(ctx, 164, h - 2, 206, h + 19, 1, '#a77758');
      p(169, h, 3, 4, '#c29069');
      p(200, h + 16, 3, 4, '#8b6555');
    }
    const emblem = [[179, 163], [184, 173], [178, 185], [172, 174]];
    poly(emblem, '#2a282e');
    poly([[179, 165], [182, 173], [178, 181], [175, 174]], '#a67459');
    p(177, 173, 3, 4, '#e0aa78');
    p(191, 161, 7, 16, '#252833');
    p(192, 162, 2, 12, '#8b695c');
    p(193, 166, 7, 4, '#38313a');
    for (let i = 0; i < 9; i++) {
      const y = 165 + i * 11;
      p(102, y, 4, 9, '#aa896b');
      p(106, y + 4, 3, 6, '#595457');
      p(103, y + 1, 2, 1, '#c9a585');
    }
    p(96, 260, 20, 20, '#333540');
    p(94, 258, 24, 5, '#564d4d');
    p(98, 258, 16, 1, '#9d7e68');
    ctx.restore();
  }
  for (const [x, y, ex, ey] of [[162, 112, 195, 132], [202, 62, 219, 86], [253, 29, 264, 58], [318, 14, 319, 57], [385, 29, 373, 61], [435, 63, 413, 95], [479, 116, 443, 135]])
    descentLine(ctx, x, y, ex, ey, 2, '#393439');

  for (const [x, w] of [[0, 49], [593, 47]]) {
    p(x, 0, w, 360, '#20232c');
    p(x + 3, 0, w - 7, 360, '#303541');
    p(x + 4, 0, 4, 359, '#3d454e');
    p(x + w - 9, 0, 6, 359, '#262b35');
    for (let y = 36; y < 360; y += 31) {
      p(x + 4, y, w - 9, 2, '#22262f');
      p(x + 5, y + 2, w - 13, 1, '#53535a');
    }
    p(x, 17, w + 1, 12, '#464751');
    p(x, 17, w, 2, '#666571');
  }
}

function homecomingGate(ctx, t) {
  ctx.drawImage(homecomingBackdrop('gate', homecomingGateRoom), 0, 0);
  descentLamp(ctx, 72, 225, t, true, 1);
  descentLamp(ctx, 563, 225, t + 1, true, 1);
  for (let i = 0; i < 9; i++) {
    const x = 230 + ((t * (11 + i % 3) + i * 79) % 195),
      y = 150 + i * 15 + Math.sin(t + i) * 3;
    descentPixel(ctx, x, y, i % 3 ? 1 : 2, 1, '#ffd8a668');
  }
  const lights = [[341, 194, 0.37], [302, 208, 0.42], [358, 220, 0.48],
    [310, 239, 0.55], [204, 272, 0.6], [186, 303, 0.72]];
  for (const [i, [x, y, scale]] of lights.entries()) {
    const drift = Math.round(Math.sin(t * 1.7 + i * 0.86) * 2);
    descentShadow(ctx, x, y + 5, 16 * scale);
    descentSmallFlame(ctx, x + drift, y, t + i * 0.4, scale);
  }
  descentShadow(ctx, 432, 293, 63);
  descentArtSprite(ctx, 'gateWarden', 432, 299, 118, t);
  descentArtEmber(ctx, 313, 315, t, 1.24);
  descentWick(ctx, 273, 287, t + 1, 1.12);
}

function homecomingPines(ctx) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  for (let i = 0; i < 21; i++) {
    const seed = homecomingNoise(i + 780),
      x = 8 + i * 30 + seed % 18,
      y = 199 + (seed >>> 7) % 19,
      w = 6 + (seed >>> 15) % 6,
      h = 13 + (seed >>> 19) % 15;
    p(x, y - h, 1, h + 3, '#4a575c');
    for (let tier = 0; tier < 4; tier++) {
      const yy = y - h + tier * h * 0.18,
        ww = w * (0.4 + tier * 0.22);
      descentPoly(ctx, [[x, yy], [x + ww, yy + h * 0.42], [x - ww, yy + h * 0.42]], i % 3 ? '#505f63' : '#646e67');
    }
  }
}

function homecomingOutsideFloor(ctx, bright) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c),
    poly = (points, color) => descentPoly(ctx, points, color);
  homecomingValley(ctx, bright);
  homecomingPines(ctx);
  poly([[0, 217], [86, 200], [142, 209], [217, 206], [272, 200], [335, 206], [449, 197], [514, 205], [565, 196], [638, 204], [640, 360], [0, 360]], bright ? '#748170' : '#657469');
  poly([[0, 235], [91, 215], [174, 222], [277, 213], [370, 225], [448, 210], [527, 224], [640, 215], [640, 360], [0, 360]], bright ? '#838b72' : '#73816e');
  poly([[0, 273], [100, 241], [209, 252], [315, 233], [378, 238], [505, 226], [640, 234], [640, 360], [0, 360]], bright ? '#707f68' : '#657761');

  poly([[438, 189], [450, 189], [406, 206], [331, 222], [408, 253], [444, 284], [483, 360], [103, 360], [183, 307], [222, 268], [233, 239], [273, 215], [365, 206]], bright ? '#b8a88b' : '#a39480');
  poly([[434, 190], [440, 190], [370, 208], [279, 217], [251, 236], [240, 268], [205, 310], [154, 360], [103, 360], [183, 307], [222, 268], [233, 239], [273, 215], [365, 206]], '#676e5f');
  poly([[252, 243], [282, 224], [318, 222], [354, 233], [400, 255], [430, 287], [453, 329], [415, 322], [373, 307], [309, 297], [257, 314], [221, 323], [221, 303]], bright ? '#c7b493' : '#b5a589');

  for (const [x, y, w, h] of [[16, 288, 117, 12], [33, 262, 75, 6], [498, 264, 142, 8], [480, 233, 101, 8], [412, 225, 75, 5], [0, 321, 107, 12], [541, 323, 93, 14]]) {
    poly([[x, y], [x + w * 0.26, y - h], [x + w * 0.54, y - h], [x + w, y + h * 0.45],
      [x + w * 0.71, y + h * 0.9], [x + w * 0.3, y + h * 0.6]], bright ? '#677b65' : '#5c705c');
    p(x + w * 0.3, y - h + 2, w * 0.19, 1, bright ? '#8b9577' : '#818c70');
  }
  for (let i = 0; i < 224; i++) {
    const seed = homecomingNoise(i + 1700),
      x = seed % 640,
      y = 210 + (seed >>> 14) % 151,
      inPath = x > 239 - (y - 236) && x < 335 + (y - 224) * 1.05 && y > 228;
    if (inPath) {
      p(x, y, 2 + seed % 9, 1, i % 3 ? '#9c927d' : '#e0c6a382');
      if (i % 4 === 0) p(x - 1, y + 1, 4 + seed % 8, 1, '#877f6a5e');
    } else if (x < 199 || x > 415 || y < 231) {
      const color = i % 4 ? '#536a53' : '#9a9e73',
        h = 3 + (y > 300 ? seed % 6 : seed % 4);
      p(x, y - h, 1, h, color);
      p(x + 1, y - h + 2, 2, 1, color);
      if (i % 9 === 0) {
        p(x - 1, y - h - 2, 3, 2, i % 2 ? '#dfc489' : '#ac8b93');
        p(x, y - h - 3, 1, 1, '#ead39d');
      }
    }
  }
  const wallTop = [[0, 233], [23, 221], [54, 211], [86, 207], [122, 211], [168, 219], [182, 223]];
  poly([...wallTop, [183, 247], [118, 239], [69, 246], [0, 272]], '#4f5950');
  poly([...wallTop, [180, 227], [122, 216], [84, 213], [55, 216], [24, 226], [0, 239]], '#b7ac8e');
  for (let x = -3, i = 0; x < 178; x += 18, i++) {
    const y = x < 80 ? 230 - x * 0.25 : 209 + (x - 80) * 0.13;
    p(x, y + 5, 16, 7, i % 3 ? '#788173' : '#9a987e');
    p(x + 2, y + 5, 12, 1, '#c2b191');
    p(x - 4, y + 13, 15, 7, i % 3 ? '#697367' : '#7c8270');
    p(x - 3, y + 13, 11, 1, '#8b907b');
  }

  for (const [x, y] of [[88, 205], [111, 203], [134, 206], [157, 211]]) {
    descentLine(ctx, x, y + 12, x, y - 20, 3, '#766b56');
    p(x, y - 21, 1, 32, '#c3aa83');
    for (let i = 0; i < 5; i++) {
      const cy = y - 16 + i * 5,
        side = i % 2 ? -1 : 1;
      descentLine(ctx, x, cy + 3, x + 6 * side, cy, 1, '#728764');
      p(x + 5 * side - 1, cy - 1, 4, 2, i % 2 ? '#9fa47a' : '#839771');
      p(x + 4 * side, cy + 1, 2, 2, '#bdba87');
    }
  }
  descentLine(ctx, 86, 190, 159, 194, 1, '#b39c77');
  descentLine(ctx, 86, 199, 159, 203, 1, '#8f896e');

  for (const [x, y, w] of [[23, 296, 47], [152, 318, 34], [517, 287, 56], [561, 336, 47], [529, 342, 23], [36, 351, 37]]) {
    poly([[x, y], [x + 5, y - 7], [x + w * 0.67, y - 10], [x + w - 8, y - 4], [x + w, y + 2], [x + 6, y + 5]], '#4f6359');
    poly([[x + 4, y - 2], [x + 7, y - 7], [x + w * 0.65, y - 10], [x + w - 8, y - 5], [x + w - 4, y - 2]], '#89927a');
    p(x + 8, y - 7, w * 0.47, 2, '#adb092');
  }
  for (const [x, y, w] of [[63, 317, 24], [83, 295, 18], [124, 273, 23], [154, 251, 19], [592, 269, 23], [575, 303, 26], [491, 345, 32], [37, 335, 19]]) {
    p(x, y + 2, w, 2, '#546952');
    for (let i = 0; i < 7; i++) {
      const seed = homecomingNoise(w * 11 + i), xx = x + seed % w, h = 3 + (seed >>> 8) % 7;
      p(xx, y - h, 1, h + 3, '#859571');
      p(xx - 2, y - h - 1, 4, 2, i % 3 ? '#c4a39b' : '#efcd91');
      p(xx, y - h - 2, 1, 2, i % 3 ? '#e2bab0' : '#ffe1aa');
    }
  }
  poly([[449, 266], [453, 242], [467, 235], [493, 240], [501, 258], [496, 267]], '#586858');
  poly([[453, 242], [467, 235], [493, 240], [488, 244], [461, 245]], '#b3a486');
  poly([[458, 245], [489, 244], [493, 261], [452, 262]], '#92947b');
  p(455, 261, 36, 2, '#6b8068');
  p(465, 250, 17, 1, '#b7ac8c');
  p(465, 251, 2, 4, '#6a7566');
  descentPlant(ctx, 496, 310, 0, 0.88);
  descentPlant(ctx, 513, 312, 0, 0.54);
  descentCrate(ctx, 537, 314, 37, 25, true);
  p(0, 341, 54, 19, '#4e6158');
  p(0, 338, 44, 3, '#888570');
  p(0, 350, 70, 10, '#43594f');
  p(0, 349, 63, 2, '#636e5f');
}

function homecomingOutdoors(ctx, step, t, walk) {
  const bright = step >= 7,
    key = bright ? 'morning' : 'outside',
    x = Math.max(255, Math.min(385, walk?.x ?? 318)),
    y = Math.max(235, Math.min(317, walk?.y ?? 281));
  ctx.drawImage(homecomingBackdrop(key, (background) => homecomingOutsideFloor(background, bright)), 0, 0);

  if (!save.motion) {
    for (let i = 0; i < 5; i++) {
      const flight = (t * (8 + i % 2) + i * 21) % 365,
        tx = 132 + flight,
        ty = 38 + (i % 3) * 14 + Math.sin(t * 0.9 + i) * 5,
        up = (Math.floor(t * 6 + i) % 2) * 2 - 1;
      descentLine(ctx, tx - 4, ty - up, tx, ty, 1, '#655a6a');
      descentLine(ctx, tx, ty, tx + 4, ty - up, 1, '#655a6a');
    }
    const flecks = step >= 8 ? 20 : 9;
    for (let i = 0; i < flecks; i++) {
      const drift = (t * (11 + (i % 4) * 3) + i * 51) % 626,
        tx = 7 + drift,
        ty = 195 + i % 9 * 13 + Math.sin(drift * 0.036) * 6;
      descentPixel(ctx, tx, ty, i % 3 ? 1 : 2, 1, i % 4 ? '#e9d49f88' : '#f8ddaa');
    }
  }

  descentArtEmber(ctx, x, y, t, 1.22);
  descentWick(ctx, x - 40, y - 16 + Math.round(Math.sin(t * 2.4) * 2), t + 0.6, 1.04);
}

function drawFinaleHomecoming(ctx, step, t, walk) {
  if (step === 4) homecomingHearth(ctx, t);
  else if (step === 5) homecomingGate(ctx, t);
  else homecomingOutdoors(ctx, step, t, walk);
}
