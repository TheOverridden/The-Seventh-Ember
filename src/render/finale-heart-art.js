'use strict';

const HEART_FRAME_POSITIONS = [118, 172, 226, 414, 468, 522];
const HEART_RESCUE_COLORS = [
  ['#a75c4b', '#ffb478', '#ffedc0'],
  ['#6e819e', '#b8d5e5', '#ebf4db'],
  ['#8b8554', '#d7c786', '#fff3b5'],
  ['#776381', '#c1a3c3', '#f5dadd'],
  ['#617d6a', '#abcea0', '#e0f2bf'],
  ['#ac6449', '#e9956c', '#ffe2ab'],
];
let finaleHeartRoom;
let finaleLiftRoom;

function finaleHeartRandom(index, seed) {
  const bits = Math.imul(index ^ seed, 1597334677);
  return ((bits ^ (bits >>> 16)) >>> 0) / 4294967296;
}

function finaleHeartEase(start, end, time) {
  const progress = clamp((time - start) / (end - start), 0, 1);
  return progress * progress * (3 - 2 * progress);
}

function finaleHeartBackground(draw) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 360;
  draw(canvas.getContext('2d'));
  return canvas;
}

function finaleReleasePipes(ctx, y, lip, metal, shadow) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  for (const x of [75, 381]) {
    p(x, y, 184, 14, shadow);
    p(x + 2, y + 2, 180, 8, metal);
    p(x + 2, y + 3, 180, 2, lip);
    for (let cell = 0; cell < 4; cell++) {
      const band = x + 8 + 51 * cell;
      p(band, y - 3, 6, 20, shadow);
      p(band + 1, y - 2, 3, 17, metal);
      p(band + 1, y, 3, 2, lip);
    }
  }
}

function paintFinaleHeartRoom(ctx) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const poly = (points, color) => descentPoly(ctx, points, color);
  const line = (x1, y1, x2, y2, w, c) => descentLine(ctx, x1, y1, x2, y2, w, c);
  p(0, 0, 640, 360, '#101318');

  poly(
    [
      [35, 0],
      [605, 0],
      [563, 237],
      [77, 237],
    ],
    '#2d3435'
  );
  poly(
    [
      [154, 0],
      [486, 0],
      [446, 228],
      [194, 228],
    ],
    '#363d3a'
  );
  for (let row = 0; row < 9; row++) {
    const y = row * 23;
    p(61, y, 518, 2, '#20272a');
    p(61, y + 2, 518, 1, '#68736a36');
    for (let col = 0; col < 10; col++) {
      const x = 69 + col * 55 - (row % 2) * 23;
      p(x, y + 3, 2, 19, '#20282a');
      p(x + 2, y + 3, 1, 18, '#66716730');
      const wear = finaleHeartRandom(row * 10 + col, 28);
      if (wear > 0.41) p(x + 8 + wear * 12, y + 14, 11 + wear * 11, 1, '#59615965');
    }
  }

  poly(
    [
      [82, 226],
      [558, 226],
      [640, 282],
      [640, 360],
      [0, 360],
      [0, 282],
    ],
    '#282b2d'
  );
  poly(
    [
      [243, 230],
      [397, 230],
      [520, 360],
      [120, 360],
    ],
    '#393b38'
  );
  poly(
    [
      [275, 231],
      [365, 231],
      [431, 360],
      [209, 360],
    ],
    '#47453d'
  );
  const stoneCourses = [235, 247, 262, 281, 305, 334, 359];
  for (let j = 0; j < stoneCourses.length; j++) {
    const y = stoneCourses[j];
    p(0, y, 640, 2, '#16191d');
    p(0, y + 2, 640, 1, '#887e6250');
  }
  for (let i = -7; i <= 7; i++) {
    const x = 320 + i * 66;
    line(320 + i * 35, 232, x, 360, 2, '#202326');
    line(321 + i * 35, 232, x + 1, 360, 1, '#61584980');
  }
  for (const side of [-1, 1]) {
    line(320 + side * 42, 230, 320 + side * 109, 359, 2, '#776348');
    line(320 + side * 46, 230, 320 + side * 116, 359, 1, '#b785555c');
  }

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(320, 0);
    ctx.scale(side, 1);
    poly(
      [
        [212, 0],
        [315, 0],
        [320, 260],
        [236, 246],
        [225, 215],
        [228, 75],
      ],
      '#171b21'
    );
    poly(
      [
        [214, 0],
        [282, 0],
        [275, 232],
        [238, 232],
        [231, 203],
        [234, 75],
      ],
      '#30343a'
    );
    poly(
      [
        [237, 0],
        [268, 0],
        [261, 222],
        [245, 225],
        [242, 191],
      ],
      '#292d34'
    );
    p(238, 0, 3, 210, '#4a4744');
    p(247, 5, 1, 212, '#514941');
    p(262, 6, 3, 205, '#12171d');
    p(228, 189, 40, 8, '#413b36');
    p(228, 188, 39, 2, '#7b624b');
    poly(
      [
        [233, 203],
        [271, 205],
        [276, 242],
        [230, 230],
      ],
      '#211f24'
    );
    poly(
      [
        [232, 215],
        [262, 217],
        [268, 230],
        [231, 224],
      ],
      '#443b33'
    );
    p(234, 217, 25, 1, '#936a4b');
    for (let k = 0; k < 5; k++) {
      p(244, 38 + k * 28, 20, 1, '#66605455');
      p(253, 43 + k * 28, 4, 2, '#8769518a');
    }
    p(247, 159, 7, 2, '#181921');
    p(256, 72, 5, 3, '#181921');
    ctx.restore();
  }

  finaleReleasePipes(ctx, 50, '#7c6b50', '#514a3d', '#1c2226');
  finaleReleasePipes(ctx, 119, '#607875', '#3b5656', '#1b252a');
  for (const x of [118, 172, 226, 414, 468, 522]) {
    p(x - 5, 127, 10, 21, '#1b252a');
    p(x - 3, 129, 5, 17, '#506a65');
    p(x - 2, 130, 1, 13, '#778479');
    poly(
      [
        [x - 25, 206],
        [x + 22, 206],
        [x + 26, 230],
        [x - 29, 230],
      ],
      '#161c20'
    );
    p(x - 26, 213, 51, 10, '#333c3e');
    p(x - 27, 212, 53, 2, '#62675d');
    p(x - 23, 219, 46, 1, '#45483f');
  }

  poly(
    [
      [269, 12],
      [371, 12],
      [391, 49],
      [391, 209],
      [374, 229],
      [266, 229],
      [249, 209],
      [249, 49],
    ],
    '#191e24'
  );
  poly(
    [
      [274, 22],
      [366, 22],
      [382, 50],
      [381, 206],
      [369, 220],
      [269, 220],
      [258, 204],
      [258, 50],
    ],
    '#544538'
  );
  poly(
    [
      [278, 28],
      [362, 28],
      [376, 52],
      [376, 200],
      [365, 212],
      [275, 212],
      [265, 200],
      [265, 52],
    ],
    '#6b5642'
  );
  poly(
    [
      [282, 36],
      [358, 36],
      [369, 53],
      [369, 190],
      [359, 202],
      [281, 202],
      [271, 189],
      [271, 53],
    ],
    '#29282b'
  );
  poly(
    [
      [281, 43],
      [359, 43],
      [363, 54],
      [362, 188],
      [353, 197],
      [286, 197],
      [277, 187],
      [277, 54],
    ],
    '#2c3437'
  );
  p(283, 39, 73, 1, '#b38957');
  p(269, 67, 2, 113, '#857456');
  p(369, 68, 2, 112, '#40342e');
  p(277, 196, 85, 3, '#2a2327');
  for (let row = 0; row < 6; row++) {
    const y = 76 + 18 * row;
    p(279, y, 8, 4, '#171c20');
    p(353, y, 8, 4, '#161a20');
    p(278, y + 4, 10, 1, '#655338');
    p(353, y + 4, 10, 1, '#655338');
  }
  poly(
    [
      [303, 56],
      [337, 56],
      [351, 70],
      [351, 143],
      [337, 157],
      [303, 157],
      [289, 143],
      [289, 70],
    ],
    '#151b22'
  );
  poly(
    [
      [304, 60],
      [336, 60],
      [347, 71],
      [347, 141],
      [335, 153],
      [305, 153],
      [293, 141],
      [293, 71],
    ],
    '#65523d'
  );
  poly(
    [
      [307, 64],
      [333, 64],
      [343, 73],
      [343, 139],
      [333, 148],
      [307, 148],
      [297, 139],
      [297, 73],
    ],
    '#1b272b'
  );
  p(308, 64, 25, 2, '#ae8b5b');
  for (let i = 0; i < 5; i++) {
    const y = 65 + i * 26;
    p(260, y, 6, 8, '#323031');
    p(374, y, 6, 8, '#322a2d');
    p(261, y + 1, 2, 2, '#a68b5c');
    p(375, y + 1, 2, 2, '#8b7154');
  }
  for (const [x, y, side] of [
    [285, 161, -1],
    [356, 161, 1],
    [280, 55, -1],
    [360, 55, 1],
  ]) {
    p(x - 2, y, 5, 1, '#d1a67379');
    p(x - 1, y + 1, 3, 2, '#776348');
    line(x, y + 3, x + side * 8, y + 7, 1, '#78614964');
  }
  p(297, 77, 2, 61, '#9d7a525a');
  for (const x of [312, 319, 326]) {
    p(x, 162, 3, 24, '#141b21');
    p(x + 1, 163, 1, 22, '#77654f');
  }
  p(298, 186, 44, 3, '#8d6f4f');
  poly(
    [
      [297, 203],
      [343, 203],
      [366, 233],
      [359, 255],
      [281, 255],
      [274, 233],
    ],
    '#512f29'
  );
  poly(
    [
      [296, 205],
      [344, 205],
      [361, 231],
      [279, 231],
    ],
    '#7d5946'
  );
  poly(
    [
      [299, 208],
      [341, 208],
      [351, 226],
      [289, 226],
    ],
    '#292b30'
  );
  p(281, 232, 78, 6, '#9b744c');
  p(282, 232, 76, 1, '#be925c');
  p(287, 241, 66, 10, '#2e2428');
  p(287, 244, 66, 1, '#624433');
  p(302, 212, 36, 12, '#171b23');
  p(302, 223, 36, 1, '#c29962');

  for (let i = 0; i < 140; i++) {
    const x = Math.floor(finaleHeartRandom(i, 193) * 640),
      y = 234 + Math.floor(finaleHeartRandom(i, 191) * 126);
    p(x, y, i % 5 ? 2 : 6, 1, i % 3 ? '#82796037' : '#12181d55');
  }
  for (const [x, y] of [
    [75, 248],
    [551, 240],
    [77, 318],
    [530, 326],
  ]) {
    poly(
      [
        [x - 8, y],
        [x + 13, y - 3],
        [x + 18, y + 2],
        [x - 4, y + 6],
      ],
      '#191e22'
    );
    p(x - 2, y, 13, 1, '#554e41');
  }
  p(0, 0, 640, 5, '#101318');
  p(0, 352, 640, 8, '#16191e');
}

function paintFinaleMaintenanceFrame(ctx, x, index, release, opened, t) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const poly = (points, color) => descentPoly(ctx, points, color);
  const [dark, glow, white] = HEART_RESCUE_COLORS[index];
  ctx.save();
  ctx.translate(x, 209);
  poly(
    [
      [-19, 0],
      [-19, -59],
      [-14, -68],
      [-8, -72],
      [8, -72],
      [14, -68],
      [19, -59],
      [19, 0],
    ],
    '#151c21'
  );
  poly(
    [
      [-16, -2],
      [-16, -59],
      [-8, -68],
      [8, -68],
      [16, -59],
      [16, -2],
    ],
    '#55625b'
  );
  poly(
    [
      [-12, -5],
      [-12, -58],
      [-6, -64],
      [6, -64],
      [12, -58],
      [12, -5],
    ],
    '#20282d'
  );
  p(-12, -61, 2, 55, '#88856a');
  p(-8, -69, 15, 1, '#aaa082');
  p(-18, -2, 36, 5, '#384345');
  p(-16, -2, 32, 1, '#8a8063');
  p(-6, -63, 12, 3, '#292b2c');
  p(-6, -63, 3, 1, '#6d624f');
  p(4, -63, 3, 1, '#6d624f');
  p(-1, -63, 3, 1, release > 0.36 ? glow : '#8c604a');
  const height = Math.round(27 * opened);
  ctx.save();
  ctx.beginPath();
  ctx.rect(-10, -61, 21, 55);
  ctx.clip();
  p(-9, -60, 18, 52, '#18242a');
  p(-7, -56, 14, 47, opened > 0.65 ? '#1b252a' : release > 0.36 ? dark : '#283137');
  p(-6, -54, 2, 30, release > 0.36 ? glow + '79' : '#414a45');
  for (let row = 0; row < 4; row++) {
    p(-4, -49 + row * 8, 8, 1, '#5c696640');
    p(4, -47 + row * 8, 2, 3, '#4e625571');
  }
  p(-5, -15, 10, 3, '#635842');
  p(-4, -14, 8, 1, release > 0.36 ? glow : '#847652');
  if (opened < 0.7) descentSmallFlame(ctx, 0, -27, t + index, 0.43);
  p(-10, -58 - height, 20, 24, '#435750');
  p(-9, -57 - height, 17, 1, '#7d8e71');
  p(-7, -55 - height, 14, 12, '#314641');
  p(-10, -25 + height, 20, 17, '#3f5150');
  p(-9, -24 + height, 19, 1, '#717d66');
  p(-5, -19 + height, 10, 5, '#2c3b38');
  p(-2, -19 + height, 4, 2, release > 0.36 ? white : '#706447');
  ctx.restore();
  ctx.restore();
}

function finaleHeartLight(ctx, power) {
  const glow = ctx.createRadialGradient(320, 114, 11, 320, 142, 196);
  glow.addColorStop(0, 'rgba(250,186,103,' + 0.33 * power + ')');
  glow.addColorStop(0.44, 'rgba(223,143,83,' + 0.21 * power + ')');
  glow.addColorStop(1, 'rgba(223,143,83,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(121, 0, 398, 339);
  const floor = ctx.createRadialGradient(320, 252, 2, 320, 259, 107);
  floor.addColorStop(0, 'rgba(255,174,96,' + 0.28 * power + ')');
  floor.addColorStop(1, 'rgba(255,174,96,0)');
  ctx.fillStyle = floor;
  ctx.fillRect(212, 151, 216, 216);
}

function drawFinaleRelease(ctx, step, t) {
  if (!finaleHeartRoom) finaleHeartRoom = finaleHeartBackground(paintFinaleHeartRoom);
  ctx.drawImage(finaleHeartRoom, 0, 0);
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const line = (x1, y1, x2, y2, w, c) => descentLine(ctx, x1, y1, x2, y2, w, c);
  const motion = !save.motion;
  const charge = step === 0 ? 0 : step === 1 ? finaleHeartEase(0, 1.45, t) : 1;
  const power = 0.26 + charge * 0.74;
  finaleHeartLight(ctx, power);

  for (const side of [-1, 1]) {
    const outlet = 320 + side * 70,
      far = side < 0 ? 119 : 521,
      edge = lerp(outlet, far, charge);
    if (charge > 0) {
      line(outlet, 123, edge, 123, 2, '#95b9a179');
      if (charge < 1) p(edge - 1, 122, 5, 3, '#e2e1a4');
    }
    descentLamp(ctx, side < 0 ? 75 : 565, 115, t + side, charge > 0.28 || side < 0, 1.1);
  }
  const lens = ctx.createRadialGradient(320, 104, 0, 320, 104, 39);
  lens.addColorStop(0, charge > 0 ? '#dd9d5d7a' : '#adc2b32f');
  lens.addColorStop(1, '#ad825a00');
  ctx.fillStyle = lens;
  ctx.fillRect(281, 65, 78, 78);
  const radius = 9 + charge * 13;
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? -1 : 1,
      x = 320 + (i < 2 ? radius * side : 0),
      y = 103 + (i < 2 ? 0 : radius * side);
    p(x - 3, y - 3, 6, 6, '#2b2c2d');
    p(x - 2, y - 2, 4, 4, charge > 0.22 ? '#dbac6a' : '#a09170');
    p(x - 1, y - 1, 2, 2, charge > 0.22 ? '#fff0b0' : '#c0b197');
  }
  descentPoly(
    ctx,
    [
      [320, 81],
      [325, 98],
      [339, 103],
      [325, 109],
      [320, 126],
      [315, 109],
      [301, 103],
      [315, 98],
    ],
    charge > 0.2 ? '#a56d43' : '#485450'
  );
  descentPoly(
    ctx,
    [
      [320, 87],
      [323, 100],
      [332, 103],
      [323, 106],
      [320, 120],
      [317, 106],
      [308, 103],
      [317, 100],
    ],
    charge > 0.2 ? '#ffa65e' : '#69796b'
  );
  descentPoly(
    ctx,
    [
      [320, 96],
      [326, 103],
      [320, 111],
      [314, 103],
    ],
    charge > 0.4 ? '#fff3b2' : '#aa9a76'
  );
  for (let i = 0; i < 3; i++) {
    const y = 131 + i * 4;
    p(314, y, 12, 1, charge > 0.43 + i * 0.15 ? '#e5bd75' : '#595a4c');
  }

  for (let i = 0; i < HEART_FRAME_POSITIONS.length; i++) {
    const x = HEART_FRAME_POSITIONS[i],
      opened = step >= 2 ? finaleHeartEase(0.24 + i * 0.25, 0.98 + i * 0.25, t) : 0;
    paintFinaleMaintenanceFrame(ctx, x, i, charge, opened, t);
    if (opened > 0.65) {
      const phase = finaleHeartEase(0.71 + i * 0.25, 2.35 + i * 0.25, t),
        fx = lerp(x, 198 + i * 48, phase),
        fy = lerp(178, 260 + (i % 2) * 18, phase) - Math.sin(phase * Math.PI) * 32,
        bob = motion ? Math.sin(t * 2.4 + i * 1.2) * 2 : 0;
      const [dark, glow, white] = HEART_RESCUE_COLORS[i];
      p(fx - 9, 261 + (i % 2) * 18, 18, 2, dark + '52');
      p(fx - 7, 263 + (i % 2) * 18, 14, 1, glow + '26');
      ctx.save();
      ctx.translate(Math.round(fx), Math.round(fy + bob));
      descentPoly(
        ctx,
        [
          [-7, 0],
          [-3, -3],
          [-2, -9],
          [0, -13],
          [1, -7],
          [4, -9],
          [4, -4],
          [7, 0],
          [5, 5],
          [-5, 5],
        ],
        dark
      );
      descentPoly(
        ctx,
        [
          [-5, 0],
          [-1, -5],
          [0, -9],
          [3, -5],
          [5, 0],
          [3, 4],
          [-3, 4],
        ],
        glow
      );
      p(-1, -3, 3, 5, white);
      if (motion) p(i % 2 ? 7 : -8, -3 - ((t * 6 + i) % 6), 2, 1, glow + 'a0');
      ctx.restore();
    }
  }

  const handle = lerp(-1.08, 0.42, charge);
  p(313, 217, 13, 6, '#110e17');
  line(320, 218, 320 + 20 * Math.cos(handle), 218 + 20 * Math.sin(handle), 7, '#2d222c');
  const hx = 320 + 20 * Math.cos(handle),
    hy = 218 + 20 * Math.sin(handle);
  line(320, 217, hx, hy - 1, 3, '#ca9d64');
  p(hx - 4, hy - 4, 10, 6, '#694338');
  p(hx - 4, hy - 4, 9, 2, '#dfac70');
  p(315, 214, 4, 2, '#f2d294');

  for (let i = 0; i < 36; i++) {
    const seed = finaleHeartRandom(i, 40),
      phase = finaleHeartRandom(i, 67),
      x = 92 + seed * 456 + (motion ? Math.sin(t * 0.45 + i) * 7 : 0),
      y = 39 + ((phase * 222 + (motion ? t * (7 + seed * 5) : 0)) % 222);
    if (i % 3 === 0 && charge < 0.6) continue;
    p(x, y, i % 8 === 0 ? 2 : 1, 1, i % 3 === 0 ? '#ffcd8290' : '#f3be754b');
  }

  descentShadow(ctx, 169, 291, 52);
  descentPoly(
    ctx,
    [
      [141, 289],
      [156, 276],
      [174, 281],
      [175, 289],
      [154, 295],
    ],
    '#27232a'
  );
  descentPoly(
    ctx,
    [
      [144, 286],
      [156, 276],
      [172, 280],
      [162, 282],
      [151, 290],
    ],
    '#6a5040'
  );
  ctx.save();
  ctx.translate(175, 279);
  ctx.rotate(-0.32);
  ctx.scale(0.43, 0.43);
  ctx.globalAlpha = 0.85;
  drawKeeperFace(ctx, { fold: 1, core: -3, idle: [0] }, 0, false, false);
  ctx.restore();

  const emberX = step === 2 ? 317 : 353,
    wickX = step === 2 ? 271 : 289;
  descentArtEmber(ctx, emberX, 319, t, 1.38);
  descentWick(ctx, wickX, 298, t, 1.13);
}

function paintFinaleLiftRoom(ctx) {
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const poly = (points, color) => descentPoly(ctx, points, color);
  const line = (x1, y1, x2, y2, w, c) => descentLine(ctx, x1, y1, x2, y2, w, c);
  p(0, 0, 640, 360, '#151922');
  p(188, 0, 264, 293, '#1c282c');

  for (let row = 0; row < 12; row++) {
    const y = row * 25;
    p(189, y, 263, 1, '#324346');
    for (let c = 0; c < 7; c++) {
      const x = 175 + c * 43 + (row % 2) * 21;
      p(x, y + 1, 1, 24, '#171f26');
      if ((row + c) % 3 === 0) p(x + 9, y + 12, 13, 1, '#50564e');
    }
  }
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(320, 0);
    ctx.scale(side, 1);
    poly(
      [
        [116, 0],
        [320, 0],
        [320, 360],
        [159, 321],
        [159, 270],
        [111, 237],
      ],
      '#293239'
    );
    poly(
      [
        [124, 0],
        [320, 0],
        [320, 344],
        [174, 303],
        [174, 260],
        [124, 232],
      ],
      '#354344'
    );
    for (let i = 0; i < 10; i++) {
      const y = i * 28;
      line(124, y, 320, y + i * 6 - 5, 2, '#21272d');
      line(125, y + 2, 320, y + i * 6 - 3, 1, '#60675c');
      for (let j = 0; j < 4; j++) {
        const x = 140 + j * 49 + (i % 2) * 20;
        line(x, y + j * i * 1.6 + 1, x, y + j * (i + 1) * 1.6 + 29, 1, '#222b30');
      }
    }
    poly(
      [
        [119, 104],
        [304, 79],
        [311, 104],
        [128, 137],
      ],
      '#171c23'
    );
    poly(
      [
        [122, 106],
        [291, 83],
        [293, 99],
        [128, 131],
      ],
      '#59534a'
    );
    line(124, 106, 291, 84, 2, '#9d8360');
    line(127, 124, 294, 94, 2, '#343941');
    for (let i = 0; i < 8; i++) {
      const x = 139 + 19 * i,
        y = 104 - i * 3;
      p(x, y, 4, 17, '#242a30');
      p(x + 2, y + 1, 1, 15, '#9b835c');
    }
    p(123, 0, 9, 235, '#1b252a');
    p(126, 0, 3, 238, '#61645c');
    p(148, 141, 98, 129, '#20282e');
    p(154, 148, 86, 112, '#3a4644');
    p(158, 152, 78, 102, '#222d34');
    p(156, 150, 80, 2, '#87785b');
    p(164, 155, 9, 97, '#655d4f');
    p(166, 156, 1, 90, '#ad9465');
    p(219, 155, 9, 97, '#4e5147');
    for (let i = 0; i < 7; i++) {
      p(171, 160 + 13 * i, 52, 3, '#504b42');
      p(171, 160 + 13 * i, 52, 1, '#88775a');
    }
    for (const x of [126, 244, 285]) {
      p(x, 251, 6, 44, '#373936');
      p(x + 1, 251, 2, 36, '#978064');
    }
    poly(
      [
        [105, 237],
        [315, 244],
        [320, 269],
        [167, 294],
        [102, 272],
      ],
      '#202429'
    );
    poly(
      [
        [109, 237],
        [320, 243],
        [312, 259],
        [167, 279],
        [103, 263],
      ],
      '#696351'
    );
    line(110, 237, 315, 244, 2, '#c2a675');
    line(106, 263, 166, 279, 2, '#948769');
    line(167, 279, 310, 260, 2, '#9b8767');
    for (let i = 0; i < 6; i++) {
      const x = 137 + i * 28;
      line(x, 239, x + 9, 274 - Math.abs(173 - x) * 0.15, 1, '#383a38');
      p(x - 2, 248 + (i % 3) * 4, 5, 1, '#b39667');
    }
    poly(
      [
        [261, 286],
        [320, 276],
        [320, 360],
        [230, 360],
      ],
      '#202328'
    );
    for (let i = 0; i < 5; i++) line(262 - 5 * i, 287 + 15 * i, 320, 278 + 16 * i, 3, '#3e3e36');
    ctx.restore();
  }

  p(196, 0, 248, 12, '#21262d');
  p(205, 12, 230, 6, '#484940');
  p(214, 21, 212, 3, '#6e624e');
  for (const x of [236, 404]) {
    p(x - 6, 18, 12, 242, '#181d25');
    p(x - 4, 21, 8, 239, '#575048');
    p(x - 3, 22, 2, 236, '#a18a67');
    for (let i = 0; i < 12; i++) p(x - 7, i * 18 + 24, 14, 3, '#252932');
  }
  poly(
    [
      [249, 360],
      [300, 267],
      [380, 266],
      [481, 360],
    ],
    '#302e30'
  );
  poly(
    [
      [266, 360],
      [307, 269],
      [377, 270],
      [463, 360],
    ],
    '#3c3835'
  );
  for (let i = 0; i < 5; i++) {
    const y = 279 + 6 * i + 2 * i * i,
      left = 305 - i * 7,
      right = 387 + i * 15;
    p(left, y, right - left, 2, '#25262b');
    p(left + 3, y + 2, right - left - 3, 1, '#84705272');
    p(352 + i * 7, y + 3, 2, 6 + i * 4, '#29282a');
  }
  line(300, 267, 246, 357, 2, '#857356');
  line(381, 267, 481, 359, 2, '#7d6751');
  poly(
    [
      [0, 318],
      [80, 310],
      [123, 326],
      [151, 360],
      [0, 360],
    ],
    '#141823'
  );
  poly(
    [
      [640, 318],
      [560, 310],
      [517, 326],
      [489, 360],
      [640, 360],
    ],
    '#141823'
  );
  p(0, 0, 640, 5, '#12161f');
}

function drawFinaleLift(ctx, t) {
  if (!finaleLiftRoom) finaleLiftRoom = finaleHeartBackground(paintFinaleLiftRoom);
  ctx.drawImage(finaleLiftRoom, 0, 0);
  const p = (x, y, w, h, c) => descentPixel(ctx, x, y, w, h, c);
  const poly = (points, color) => descentPoly(ctx, points, color);
  const settle = finaleHeartEase(0, 2.6, t),
    y = Math.round(lerp(33, 255, settle));
  const glow = ctx.createRadialGradient(319, y - 44, 1, 320, y - 35, 155);
  glow.addColorStop(0, '#ffbd774e');
  glow.addColorStop(1, '#ffb86e00');
  ctx.fillStyle = glow;
  ctx.fillRect(162, 0, 316, 359);

  for (const x of [269, 371]) {
    p(x - 2, 19, 5, Math.max(0, y - 124), '#1e2325');
    for (let i = 22; i < y - 104; i += 7) {
      p(x - 3, i, 7, 5, '#4d5043');
      p(x - 1, i + 1, 2, 3, '#938867');
    }
  }

  ctx.save();
  ctx.translate(320, y);
  poly(
    [
      [-90, -4],
      [-90, -98],
      [-67, -109],
      [67, -109],
      [90, -98],
      [90, -4],
      [69, 15],
      [-69, 15],
    ],
    '#191d26'
  );
  poly(
    [
      [-81, -5],
      [-81, -94],
      [-67, -102],
      [66, -102],
      [81, -94],
      [81, -5],
      [67, 8],
      [-67, 8],
    ],
    '#534f42'
  );
  p(-75, -89, 150, 79, '#28282b');
  p(-73, -86, 146, 77, '#594737');
  p(-70, -83, 140, 60, '#774d35');
  for (let i = 0; i < 4; i++) {
    const row = -83 + i * 15;
    p(-68, row, 136, 2, '#55382f');
    p(-68, row + 2, 136, 1, '#9c724d5b');
  }
  poly(
    [
      [-88, -12],
      [-73, -28],
      [71, -28],
      [87, -12],
      [69, 5],
      [-68, 5],
    ],
    '#977548'
  );
  poly(
    [
      [-74, -12],
      [-62, -24],
      [65, -24],
      [77, -12],
      [65, -1],
      [-65, -1],
    ],
    '#b29263'
  );
  p(-76, -13, 152, 2, '#e5bb79');
  p(-80, -95, 160, 6, '#7b684e');
  p(-78, -95, 156, 2, '#d5ac73');
  p(-80, -90, 4, 80, '#a99163');
  p(76, -90, 4, 80, '#a99163');
  p(-74, -92, 4, 78, '#4d493b');
  p(70, -92, 4, 78, '#4d493b');
  p(-63, -105, 126, 3, '#b89769');
  p(-17, -108, 34, 22, '#282930');
  p(-15, -106, 30, 17, '#876949');
  p(-13, -104, 26, 13, '#373234');
  p(-12, -104, 24, 1, '#c99d66');
  for (let i = 0; i < 5; i++) p(-10 + i * 5, -100, 2, 5, i % 2 ? '#a37356' : '#e6b778');
  if (y > 53) {
    descentLamp(ctx, 0, -60, t, true, 0.74);
    const floorY = -20;
    for (let i = 0; i < 6; i++) {
      const fx = -57 + i * 23,
        fy = floorY - (i % 3) * 6;
      p(fx - 7, fy + 4, 14, 2, '#49332c');
      descentSmallFlame(ctx, fx, fy, t + i, 0.63 + (i % 3) * 0.15);
    }
  }
  p(-93, -8, 186, 4, '#3a302c');
  p(-85, -7, 170, 1, '#dec38b');
  p(-70, 8, 139, 3, '#695138');
  ctx.restore();

  for (const x of [149, 491]) {
    const spill = ctx.createRadialGradient(x, 185, 1, x, 185, 70);
    spill.addColorStop(0, '#fcca7858');
    spill.addColorStop(1, '#e2a96e00');
    ctx.fillStyle = spill;
    ctx.fillRect(x - 70, 115, 140, 140);
    descentLamp(ctx, x, 202, t + x * 0.01, true, 0.96);
  }
  descentArtEmber(ctx, 384, 310, t, 1.15);
  descentWick(ctx, 413, 288, t, 1);
  for (let i = 0; i < 25; i++) {
    const x = 82 + finaleHeartRandom(i, 77) * 476,
      y = 40 + ((finaleHeartRandom(i, 192) * 270 + (!save.motion ? t * (6 + (i % 3)) : 0)) % 270);
    p(x, y, i % 7 === 0 ? 2 : 1, 1, i % 3 ? '#f8cd9055' : '#eec187a0');
  }
}

function drawFinaleHeart(ctx, step, t) {
  if (step === 3) drawFinaleLift(ctx, t);
  else drawFinaleRelease(ctx, step, t);
}
