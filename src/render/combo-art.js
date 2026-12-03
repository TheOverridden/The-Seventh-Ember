function comboPolygon(ctx, points, fill, stroke) {
  ctx.beginPath();
  points.forEach(([x, y], i) =>
    i ? ctx.lineTo(Math.round(x), Math.round(y)) : ctx.moveTo(Math.round(x), Math.round(y))
  );
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
function comboBlade(ctx, x, y, r, a, ice = false) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(a);
  const points = [];
  for (let i = 0; i < 24; i++) {
    const angle = (i * TAU) / 24,
      rr = ice ? (i % 2 ? r * 0.55 : r * 1.2) : i % 3 === 0 ? r : i % 3 === 1 ? r * 0.72 : r * 0.85;
    points.push([Math.cos(angle) * rr, Math.sin(angle) * rr]);
  }
  comboPolygon(ctx, points, ice ? '#648ca9' : '#9c6a3f', '#1d1723');
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * TAU) / 6);
    ctx.fillStyle = ice ? '#cceaf6' : '#e3b779';
    ctx.fillRect(-1, -r * 0.77, 2, Math.max(2, r * 0.2));
    ctx.fillStyle = ice ? '#355d7a' : '#62412d';
    ctx.fillRect(2, -r * 0.72, 1, Math.max(2, r * 0.17));
    ctx.restore();
  }
  ctx.strokeStyle = ice ? '#e6faff' : '#ffe1a0';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.35, Math.sin(a) * r * 0.35);
    ctx.lineTo(Math.cos(a + 0.2) * r * 0.78, Math.sin(a + 0.2) * r * 0.78);
    ctx.stroke();
  }
  comboPolygon(
    ctx,
    [
      [-5, -3],
      [0, -7],
      [5, -3],
      [5, 3],
      [0, 7],
      [-5, 3],
    ],
    '#1d1723',
    ice ? '#b3eaff' : '#efbe71'
  );
  ctx.restore();
}
function comboMoth(ctx, x, y, a, t, fire = false) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(a);
  const wing = 4 + Math.sin(t * 16) * 3;
  comboPolygon(
    ctx,
    [
      [-1, 0],
      [-wing - 5, -7],
      [-wing - 8, -3],
      [-wing - 4, 3],
      [-3, 5],
    ],
    fire ? '#ec9d54' : '#d5d3b7',
    '#645d55'
  );
  comboPolygon(
    ctx,
    [
      [1, 0],
      [wing + 5, -7],
      [wing + 8, -3],
      [wing + 4, 3],
      [3, 5],
    ],
    fire ? '#ffe0a0' : '#fbefc9',
    '#645d55'
  );
  ctx.fillStyle = '#fff8dc';
  ctx.fillRect(-2, -5, 4, 12);
  ctx.fillStyle = fire ? '#d3653b' : '#978b67';
  ctx.fillRect(-1, -3, 2, 8);
  ctx.fillRect(-4, -9, 2, 4);
  ctx.fillRect(2, -9, 2, 4);
  for (const side of [-1, 1]) {
    ctx.fillStyle = fire ? '#b85a36' : '#8f8c75';
    ctx.fillRect(Math.round(side * (wing + 2)) - 1, -3, 2, 3);
    ctx.fillStyle = fire ? '#ffe9ac' : '#fff7d5';
    ctx.fillRect(Math.round(side * (wing + 4)), -5, 2, 1);
    ctx.fillRect(Math.round(side * (wing + 1)), 1, 1, 1);
    ctx.fillStyle = fire ? '#f7bb72' : '#bbb898';
    ctx.fillRect(side * 4, -3, 1, 3);
  }
  ctx.restore();
}
function comboCrescentArt(ctx, r, eclipsed = false, blood = false) {
  if (eclipsed) {
    ctx.fillStyle = '#14101fee';
    ctx.beginPath();
    ctx.arc(-4, 0, r * 0.85, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#796292';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-4, 0, r * 1.25, r * 0.38, -0.4, 0, TAU);
    ctx.stroke();
  }
  const points = [];
  for (let i = 0; i <= 10; i++) {
    const a = -1.35 + i * 0.27;
    points.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  for (let i = 10; i >= 0; i--) {
    const a = -1.35 + i * 0.27;
    points.push([Math.cos(a) * (r - 6) - 6, Math.sin(a) * (r - 6)]);
  }
  comboPolygon(ctx, points, eclipsed ? '#afa0d4' : blood ? '#ffb3a0' : '#f9e4b3', '#272033');
  ctx.strokeStyle = eclipsed ? '#eee8ff' : blood ? '#ffdfbe' : '#fff7db';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r - 2, -1.25, 1.25);
  ctx.stroke();
  ctx.fillStyle = eclipsed ? '#78668f' : blood ? '#c17872' : '#bea175';
  for (const a of [-0.83, 0.28, 0.85]) {
    const x = Math.round(Math.cos(a) * (r - 4)),
      y = Math.round(Math.sin(a) * (r - 4));
    ctx.fillRect(x, y, 2, 2);
    ctx.fillStyle = eclipsed ? '#d9cfea' : blood ? '#ffd1b4' : '#fff0c5';
    ctx.fillRect(x, y - 1, 1, 1);
  }
}
const COMBO_SIGILS = {
  frost: [
    '#47809b',
    '#91d5e8',
    '#e4fbf7',
    [
      [
        [0, -16],
        [5, -6],
        [2, 3],
        [-3, 6],
        [-6, -4],
      ],
      [
        [-9, -3],
        [-4, 5],
        [-4, 13],
        [-12, 8],
        [-14, 1],
      ],
      [
        [10, 0],
        [13, 8],
        [7, 14],
        [0, 12],
        [2, 7],
      ],
    ],
  ],
  storm: [
    '#5c4985',
    '#af9de7',
    '#fff0b2',
    [
      [
        [5, -16],
        [-12, 3],
        [-4, 4],
        [-8, 16],
        [13, -4],
        [5, -4],
        [9, -13],
      ],
      [
        [-10, -10],
        [-5, -7],
        [-9, -2],
        [-15, -2],
      ],
    ],
  ],
  stone: [
    '#544051',
    '#a77d71',
    '#f8b679',
    [
      [
        [-16, 3],
        [-9, -12],
        [-2, -14],
        [-1, -6],
        [-6, 0],
        [-2, 7],
        [-7, 14],
        [-14, 11],
      ],
      [
        [2, -11],
        [10, -9],
        [16, 3],
        [14, 12],
        [3, 15],
        [-2, 9],
        [3, 1],
        [1, -2],
        [5, -6],
      ],
    ],
  ],
  tide: [
    '#214c66',
    '#488fa1',
    '#c6eee1',
    [
      [
        [-16, 6],
        [-11, 12],
        [-1, 13],
        [12, 9],
        [16, -3],
        [13, -13],
        [6, -15],
        [0, -10],
        [1, -5],
        [6, -7],
        [9, -5],
        [7, 0],
        [1, 4],
        [-6, 5],
        [-12, 2],
      ],
      [
        [-16, -5],
        [-11, -8],
        [-6, -5],
        [-9, -1],
        [-14, -2],
      ],
    ],
  ],
  moon: [
    '#564970',
    '#ab94c1',
    '#fff2c9',
    [
      [
        [4, -16],
        [-3, -9],
        [-5, -1],
        [-2, 5],
        [5, 8],
        [15, 3],
        [11, 11],
        [5, 15],
        [-6, 14],
        [-13, 7],
        [-15, 0],
        [-11, -9],
        [-4, -14],
      ],
      [
        [9, -12],
        [11, -7],
        [16, -5],
        [11, -3],
        [9, 2],
        [7, -3],
        [2, -5],
        [7, -7],
      ],
    ],
  ],
  blade: [
    '#654253',
    '#bb8c66',
    '#ffda91',
    [
      [
        [0, -16],
        [5, -11],
        [12, -12],
        [11, -6],
        [16, 0],
        [10, 5],
        [12, 12],
        [5, 11],
        [0, 16],
        [-5, 10],
        [-12, 12],
        [-10, 5],
        [-16, 0],
        [-10, -6],
        [-12, -12],
        [-5, -10],
      ],
    ],
  ],
  meteor: [
    '#753b41',
    '#db7754',
    '#ffdd9b',
    [
      [
        [-13, 12],
        [-16, 5],
        [-10, -2],
        [1, -8],
        [0, -4],
        [15, -16],
        [11, -3],
        [15, -5],
        [7, 6],
        [1, 15],
        [-7, 16],
      ],
    ],
  ],
  moth: [
    '#65546e',
    '#b49b7e',
    '#f8e6b3',
    [
      [
        [-2, -1],
        [-7, -12],
        [-15, -14],
        [-17, -6],
        [-11, 0],
        [-15, 4],
        [-11, 11],
        [-4, 9],
      ],
      [
        [2, -1],
        [7, -12],
        [15, -14],
        [17, -6],
        [11, 0],
        [15, 4],
        [11, 11],
        [4, 9],
      ],
      [
        [0, -7],
        [3, -3],
        [3, 7],
        [0, 12],
        [-3, 7],
        [-3, -3],
      ],
    ],
  ],
  stitch: [
    '#465786',
    '#a0a7d3',
    '#fcdeb1',
    [
      [
        [-13, 7],
        [1, -12],
        [3, -11],
        [-11, 9],
      ],
      [
        [1, -12],
        [14, 5],
        [12, 7],
        [-1, -10],
      ],
      [
        [-11, 7],
        [13, 5],
        [13, 8],
        [-11, 10],
      ],
      [
        [2, -15],
        [6, -10],
        [2, -6],
        [-2, -10],
      ],
      [
        [-13, 4],
        [-8, 8],
        [-13, 13],
        [-17, 9],
      ],
      [
        [13, 1],
        [17, 6],
        [13, 11],
        [9, 6],
      ],
    ],
  ],
  prism: [
    '#534571',
    '#a58ebf',
    '#f6e9d3',
    [
      [
        [0, -16],
        [10, -6],
        [13, 3],
        [0, 16],
        [-13, 3],
        [-10, -6],
      ],
      [
        [-13, -7],
        [-8, -10],
        [-11, -3],
        [-15, -2],
      ],
      [
        [13, 8],
        [11, 14],
        [6, 16],
        [10, 11],
      ],
    ],
  ],
};
const COMBO_SIGIL_COLORS = {
  thermalShock: ['#81565b', '#abd9f2', '#ffb06e'],
  stormglass: ['#416674', '#92c5df', '#e0fbff'],
  magmaFault: ['#6d2f38', '#df704a', '#ffe2a4'],
  permafrost: ['#3a597c', '#a4d9f2', '#ebfafd'],
  bloodMoon: ['#822e45', '#e5797e', '#ffe2bc'],
  eclipse: ['#483757', '#9788c9', '#e1d8f7'],
  sawfire: ['#733845', '#d77853', '#ffe197'],
  iceHalo: ['#3a587f', '#a0c7e6', '#e9fbff'],
  cinderMoths: ['#70404e', '#e58f5b', '#ffe3a3'],
};
const COMBO_SIGIL_VARIANTS = {
  thermalShock: [
    [
      [-15, 12],
      [-15, 5],
      [-7, -8],
      [-7, -1],
      [-1, -4],
      [-1, 4],
      [-7, 14],
    ],
    [
      [5, -16],
      [13, -7],
      [12, 2],
      [5, 12],
      [1, 6],
      [6, -2],
      [1, -7],
    ],
  ],
  icebreaker: [
    [
      [-16, -7],
      [-13, -12],
      [12, -9],
      [16, -4],
      [11, 2],
      [-4, 1],
      [-6, 15],
      [-12, 15],
      [-10, 0],
      [-16, -2],
    ],
    [
      [10, 7],
      [15, 12],
      [10, 16],
      [6, 12],
    ],
  ],
  glacier: [
    [
      [-17, 10],
      [-11, -3],
      [-7, 0],
      [1, -16],
      [8, -10],
      [17, 10],
      [12, 15],
      [-12, 15],
    ],
    [
      [-15, -9],
      [-12, -12],
      [-8, -9],
      [-12, -6],
    ],
  ],
  whiteout: [
    [
      [-16, -10],
      [4, -13],
      [13, -9],
      [16, -2],
      [12, 3],
      [-6, 4],
      [-9, 1],
      [10, -2],
      [8, -6],
      [-14, -6],
    ],
    [
      [-15, 6],
      [-1, 8],
      [10, 6],
      [7, 12],
      [-5, 15],
      [-12, 12],
    ],
  ],
  stormglass: [
    [
      [-2, -16],
      [11, -10],
      [16, 2],
      [6, 14],
      [0, 6],
      [-7, 15],
      [-15, 5],
      [-12, -8],
    ],
    [
      [-3, -8],
      [-6, 0],
      [-1, 0],
      [-4, 8],
      [7, -4],
      [2, -4],
      [5, -9],
    ],
  ],
  forkedStorm: [
    [
      [-1, -16],
      [7, -15],
      [2, -5],
      [8, -4],
      [5, 0],
      [16, 7],
      [16, 12],
      [5, 6],
      [0, 14],
      [-5, 15],
      [-3, 2],
      [-10, 8],
      [-16, 7],
      [-8, -3],
      [-7, -8],
    ],
  ],
  ballLightning: [
    [
      [0, -14],
      [9, -11],
      [13, -2],
      [10, 9],
      [1, 14],
      [-9, 11],
      [-14, 3],
      [-11, -8],
    ],
    [
      [-13, -10],
      [-9, -14],
      [-10, -17],
      [-16, -15],
      [-14, -12],
      [-17, -10],
    ],
    [
      [13, 5],
      [17, 10],
      [14, 11],
      [16, 15],
      [10, 12],
    ],
  ],
  thunderquake: [
    [
      [-17, 9],
      [-11, 3],
      [-7, 8],
      [-3, 5],
      [2, 9],
      [7, 5],
      [12, 7],
      [17, 4],
      [16, 14],
      [-15, 14],
    ],
    [
      [3, -16],
      [10, -15],
      [5, -9],
      [11, -7],
      [-4, 6],
      [-3, -3],
      [-9, -4],
    ],
  ],
  rupture: [
    [
      [-16, 4],
      [-9, -5],
      [-1, 6],
      [4, -1],
      [15, 6],
      [16, 13],
      [-16, 14],
    ],
    [
      [-8, -6],
      [-10, -12],
      [-5, -15],
      [-4, -8],
    ],
    [
      [5, -4],
      [4, -12],
      [10, -16],
      [11, -9],
    ],
  ],
  permafrost: [
    [
      [-14, -5],
      [-8, -13],
      [-1, -7],
      [6, -14],
      [15, -6],
      [14, 1],
      [-14, 1],
    ],
    [
      [-16, 5],
      [16, 5],
      [12, 13],
      [5, 14],
      [1, 10],
      [-5, 14],
      [-13, 12],
    ],
  ],
  undertow: [
    [
      [-17, -2],
      [-7, -8],
      [5, -8],
      [13, -14],
      [17, -14],
      [13, -3],
      [2, 0],
      [-3, 4],
      [4, 7],
      [12, 6],
      [15, 10],
      [6, 14],
      [-5, 12],
      [-12, 6],
    ],
  ],
  eclipse: [
    [
      [0, -16],
      [9, -13],
      [15, -6],
      [16, 3],
      [10, 12],
      [2, 16],
      [-6, 14],
      [-13, 8],
      [-16, 0],
      [-13, -9],
      [-7, -14],
    ],
  ],
  iceHalo: [
    [
      [-4, -15],
      [0, -18],
      [4, -15],
      [3, -8],
      [-3, -8],
    ],
    [
      [10, -11],
      [16, -10],
      [17, -5],
      [10, -3],
      [7, -6],
    ],
    [
      [10, 3],
      [17, 5],
      [16, 10],
      [10, 11],
      [7, 6],
    ],
    [
      [-3, 8],
      [3, 8],
      [4, 15],
      [0, 18],
      [-4, 15],
    ],
    [
      [-10, 3],
      [-7, 6],
      [-10, 11],
      [-16, 10],
      [-17, 5],
    ],
    [
      [-17, -5],
      [-16, -10],
      [-10, -11],
      [-7, -6],
      [-10, -3],
    ],
  ],
  meteorSwarm: [
    [
      [-15, 1],
      [-9, -3],
      [-4, -13],
      [-2, -7],
      [-6, 3],
      [-11, 7],
      [-15, 6],
    ],
    [
      [-7, 10],
      [2, 4],
      [14, -12],
      [13, -3],
      [7, 8],
      [0, 15],
      [-6, 15],
    ],
    [
      [10, 13],
      [12, 8],
      [17, 4],
      [17, 9],
      [14, 15],
    ],
  ],
  impactCrater: [
    [
      [-17, 3],
      [-12, -1],
      [-5, 5],
      [4, 5],
      [12, -2],
      [17, 3],
      [14, 11],
      [8, 14],
      [-10, 14],
      [-15, 9],
    ],
    [
      [-6, 1],
      [-9, -7],
      [-7, -13],
      [-2, -7],
    ],
    [
      [-2, 1],
      [2, -10],
      [9, -16],
      [8, -7],
      [3, 2],
    ],
  ],
  extinction: [
    [
      [1, -17],
      [6, -7],
      [15, -13],
      [12, -3],
      [18, 2],
      [9, 5],
      [11, 15],
      [2, 10],
      [-5, 17],
      [-7, 7],
      [-17, 5],
      [-10, -2],
      [-14, -12],
      [-4, -8],
    ],
  ],
  soulLantern: [
    [
      [-5, -11],
      [-3, -17],
      [4, -17],
      [7, -11],
      [5, -8],
      [5, -13],
      [2, -15],
      [-2, -15],
      [-3, -9],
    ],
    [
      [-7, -9],
      [7, -9],
      [11, -4],
      [11, 9],
      [6, 13],
      [-6, 13],
      [-11, 9],
      [-11, -4],
    ],
    [
      [-17, 2],
      [-13, -3],
      [-13, 5],
    ],
    [
      [17, 2],
      [13, -3],
      [13, 5],
    ],
  ],
  hearthguard: [
    [
      [0, -16],
      [14, -11],
      [13, 3],
      [8, 11],
      [0, 16],
      [-8, 12],
      [-13, 4],
      [-14, -11],
    ],
  ],
  echoChamber: [
    [
      [-16, -8],
      [-10, -13],
      [-5, -12],
      [-12, -4],
      [-12, 5],
      [-5, 13],
      [-10, 14],
      [-16, 9],
    ],
    [
      [16, -8],
      [10, -13],
      [5, -12],
      [12, -4],
      [12, 5],
      [5, 13],
      [10, 14],
      [16, 9],
    ],
    [
      [0, -10],
      [6, -1],
      [3, 7],
      [0, 10],
      [-5, 4],
      [-6, -1],
    ],
  ],
  stormstep: [
    [
      [-14, 4],
      [-9, 3],
      [-2, -9],
      [5, -8],
      [2, 1],
      [12, 1],
      [15, 5],
      [12, 10],
      [-15, 10],
      [-17, 7],
    ],
    [
      [8, -16],
      [14, -15],
      [10, -10],
      [15, -9],
      [6, -2],
      [7, -8],
      [4, -8],
    ],
  ],
  trailOfGlass: [
    [
      [-16, 11],
      [-8, 11],
      [-3, 1],
      [-14, 5],
    ],
    [
      [-4, 8],
      [5, 6],
      [13, -6],
      [1, -2],
    ],
    [
      [6, 11],
      [15, 9],
      [17, -1],
      [11, 2],
    ],
    [
      [-5, 0],
      [1, -9],
      [-1, -15],
      [-10, -6],
    ],
  ],
  cageOfStars: [
    [
      [0, -17],
      [3, -14],
      [0, -11],
      [-3, -14],
    ],
    [
      [-14, -6],
      [-10, -9],
      [-7, -6],
      [-10, -2],
    ],
    [
      [14, -6],
      [10, -9],
      [7, -6],
      [10, -2],
    ],
    [
      [-14, 8],
      [-10, 4],
      [-7, 8],
      [-10, 12],
    ],
    [
      [14, 8],
      [10, 4],
      [7, 8],
      [10, 12],
    ],
    [
      [0, 11],
      [3, 15],
      [0, 18],
      [-3, 15],
    ],
  ],
};
const comboSigilCache = new Map();

function drawCinderwheelFlame(ctx, x, y, a, scale = 1) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(a);
  ctx.scale(scale, scale);
  comboPolygon(
    ctx,
    [
      [-14, 0],
      [-8, -3],
      [-9, -6],
      [-2, -5],
      [2, -8],
      [7, -6],
      [10, -1],
      [7, 5],
      [2, 7],
      [-3, 5],
      [-7, 6],
      [-5, 2],
    ],
    '#301c27'
  );
  comboPolygon(
    ctx,
    [
      [-12, 0],
      [-4, -3],
      [-6, -5],
      [2, -4],
      [4, -6],
      [8, -3],
      [8, 2],
      [4, 5],
      [-1, 4],
      [-6, 4],
      [-3, 1],
    ],
    '#d45e3e'
  );
  comboPolygon(
    ctx,
    [
      [-5, 0],
      [1, -2],
      [4, -5],
      [7, -2],
      [6, 2],
      [3, 4],
    ],
    '#ffbd70'
  );
  ctx.fillStyle = '#fff1bf';
  ctx.fillRect(3, -2, 3, 3);
  ctx.restore();
}
function shadeComboSigil(canvas, family) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const image = ctx.getImageData(0, 0, w, w);
  const data = image.data;
  const old = new Uint8ClampedArray(data);
  const warm = ['meteor', 'blade', 'stone'].includes(family);
  for (let y = 1; y < w - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = (y * w + x) * 4;
      if (old[i + 3] < 170) continue;
      const exposed = old[i - w * 4 + 3] < 85;
      const facing = old[i + 7] < 85;
      const fleck = (x * 11 + y * 17) % 31 === 0;
      const tone = exposed ? 19 : facing ? -13 : fleck ? 11 : 0;
      data[i] += tone + (tone > 0 && warm ? 5 : 0);
      data[i + 1] += tone;
      data[i + 2] += tone + (tone > 0 && !warm ? 5 : 0);
    }
  }
  ctx.putImageData(image, 0, 0);
  return canvas;
}

function buildComboSigil(family, id) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 38;
  const pen = canvas.getContext('2d');
  pen.translate(19, 19);
  if (id === 'cinderwheel') {
    for (let i = 0; i < 3; i++) {
      const a = (i * TAU) / 3 - Math.PI / 2;
      for (let j = 4; j > 0; j--) {
        const angle = a - j * 0.16;
        pen.fillStyle = j > 2 ? '#743a42' : '#e08350';
        pen.fillRect(Math.round(Math.cos(angle) * 12), Math.round(Math.sin(angle) * 12), 2, 2);
      }
      drawCinderwheelFlame(pen, Math.cos(a) * 12, Math.sin(a) * 12, a + Math.PI / 2, 0.55);
    }
    comboPolygon(
      pen,
      [
        [0, -6],
        [4, -1],
        [3, 4],
        [0, 6],
        [-4, 2],
        [-3, -2],
      ],
      '#e79a54'
    );
    pen.fillStyle = '#fff1c2';
    pen.fillRect(-1, 0, 2, 3);
    return canvas;
  }
  if (id === 'collapsedSun') {
    comboPolygon(
      pen,
      [
        [-8, -8],
        [4, -11],
        [11, -3],
        [9, 8],
        [0, 12],
        [-10, 6],
      ],
      '#282130',
      '#bc6891'
    );
    comboPolygon(
      pen,
      [
        [-17, 7],
        [-11, 1],
        [3, -4],
        [14, -10],
        [17, -7],
        [8, 0],
        [-4, 6],
        [-13, 9],
      ],
      '#f2a468'
    );
    pen.fillStyle = '#ffe3a1';
    pen.fillRect(9, -9, 5, 2);
    pen.fillStyle = '#d97571';
    pen.fillRect(-6, -12, 2, 2);
    return canvas;
  }
  const [shade, mid, light, base] = COMBO_SIGILS[family] || COMBO_SIGILS.prism,
    palette = COMBO_SIGIL_COLORS[id] || [shade, mid, light],
    paths = COMBO_SIGIL_VARIANTS[id] || base;
  if (id === 'cageOfStars') {
    comboPolygon(
      pen,
      [
        [0, -14],
        [11, -6],
        [11, 8],
        [0, 15],
        [-11, 8],
        [-11, -6],
      ],
      null,
      palette[1]
    );
    comboPolygon(
      pen,
      [
        [0, -14],
        [5, 1],
        [0, 15],
        [-5, 1],
      ],
      null,
      palette[0]
    );
  }
  for (const points of paths) {
    comboPolygon(pen, points, palette[0], '#251c2a');
    const cx = points.reduce((x, point) => x + point[0], 0) / points.length,
      cy = points.reduce((y, point) => y + point[1], 0) / points.length;
    comboPolygon(
      pen,
      points.map(([px, py]) => [lerp(cx, px, 0.73), lerp(cy, py, 0.76) - 1]),
      palette[1]
    );
    const [tx, ty] = points.reduce((top, p) => (p[1] < top[1] ? p : top));
    pen.fillStyle = palette[2];
    pen.fillRect(Math.round(lerp(cx, tx, 0.56)) - 1, Math.round(lerp(cy, ty, 0.66)), 3, 2);
  }
  if (id === 'eclipse') {
    comboPolygon(
      pen,
      [
        [-1, -12],
        [8, -10],
        [13, -3],
        [12, 6],
        [7, 11],
        [-2, 11],
        [-8, 6],
        [-11, -1],
        [-8, -8],
      ],
      '#211829'
    );
    pen.fillStyle = palette[2];
    pen.fillRect(10, -8, 3, 3);
  } else if (id === 'soulLantern' || id === 'hearthguard') {
    comboPolygon(
      pen,
      [
        [2, -8],
        [1, -2],
        [5, -4],
        [7, 2],
        [4, 7],
        [-3, 7],
        [-6, 3],
        [-5, -1],
        [-2, 0],
      ],
      '#694553'
    );
    comboPolygon(
      pen,
      [
        [0, -2],
        [3, 2],
        [2, 5],
        [-2, 5],
        [-3, 2],
      ],
      palette[2]
    );
  } else if (id === 'ballLightning') {
    comboPolygon(
      pen,
      [
        [2, -9],
        [-6, 1],
        [-1, 1],
        [-3, 9],
        [7, -2],
        [2, -2],
      ],
      palette[2]
    );
  } else if (id === 'extinction') {
    comboPolygon(
      pen,
      [
        [0, -7],
        [3, -2],
        [9, 0],
        [3, 3],
        [0, 9],
        [-3, 3],
        [-9, 0],
        [-3, -2],
      ],
      palette[2]
    );
  } else if (
    (family === 'blade' && id !== 'iceHalo') ||
    (family === 'prism' && id !== 'echoChamber')
  ) {
    comboPolygon(
      pen,
      [
        [0, -7],
        [5, 0],
        [0, 7],
        [-5, 0],
      ],
      '#231b2a',
      palette[2]
    );
    pen.fillStyle = palette[2];
    pen.fillRect(-1, -1, 2, 2);
  }
  return canvas;
}
function drawComboEmblem(ctx, family, x, y, size = 38, id) {
  const key = family + ':' + (id || '');
  if (!comboSigilCache.has(key)) comboSigilCache.set(key, shadeComboSigil(buildComboSigil(family, id), family));
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(
    comboSigilCache.get(key),
    Math.round(x - size / 2),
    Math.round(y - size / 2),
    size,
    size
  );
  ctx.restore();
}
const synergyDrawBullets = drawBullets;
drawBullets = function (ctx) {
  const bullets = G.bullets;
  if (!bullets.some((b) => b.comboArt)) return synergyDrawBullets(ctx);
  G.bullets = bullets.filter((b) => !b.comboArt);
  try {
    synergyDrawBullets(ctx);
  } finally {
    G.bullets = bullets;
  }
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const pressure = combatVisualPressure(),
    tailAlpha = combatVisualAlpha('trail');
  for (let index = 0; index < bullets.length; index++) {
    const b = bullets[index];
    if (b.comboArt) {
      if (!combatVisualVisible(b.x, b.y, 76)) continue;
      const a = Math.atan2(b.vy, b.vx);
      const tail = combatVisualAllowance('trail', index, bullets.length);
      ctx.save();
      ctx.translate(Math.round(b.x), Math.round(b.y));
      ctx.rotate(a);
      if (b.comboArt === 'whiteout') {
        comboPolygon(ctx, [[-12,-5],[-5,-11],[15,-2],[11,3],[-2,9],[-10,4]], '#80c9e3', '#223a56');
        comboPolygon(ctx, [[-9,-5],[-4,-9],[14,-2],[-2,2]], '#effcff');
        comboPolygon(ctx, [[-2,2],[14,-2],[10,3],[-2,8]], '#6ba4d2');
        if (tail) {
          ctx.globalAlpha *= tailAlpha;
          const trails = [[-25,-12,12],[-41,1,16],[-29,11,10]];
          for (const [x,y,w] of trails) {
            ctx.fillStyle = '#b5e4f592';
            ctx.fillRect(x,y,w,2);
            ctx.fillStyle = '#ebfaff';
            ctx.fillRect(x+w+4,y,3,2);
          }
        }
      } else if (b.comboArt === 'hailstone') {
        if (tail) {
          ctx.globalAlpha = tailAlpha;
          ctx.fillStyle = '#a2d7ec44';
          ctx.fillRect(-30, -3, 25, 6);
          ctx.globalAlpha = 1;
        }
        comboPolygon(
          ctx,
          [
            [-15, -5],
            [-4, -8],
            [15, 0],
            [-4, 8],
            [-15, 5],
          ],
          '#89b9d0',
          '#23374a'
        );
        comboPolygon(
          ctx,
          [
            [-11, -2],
            [-3, -5],
            [15, 0],
            [-4, 2],
          ],
          '#e5faff'
        );
      } else if (b.comboArt === 'moonShard' || b.comboArt === 'eclipse') {
        if (tail) {
          ctx.globalAlpha = 0.35 * tailAlpha;
          ctx.translate(-12, 0);
          comboCrescentArt(ctx, b.r + 5, b.eclipsed);
          ctx.translate(12, 0);
          ctx.globalAlpha = 1;
        }
        comboCrescentArt(ctx, b.r + 5, b.eclipsed, blessingComboActive('bloodMoon'));
        ctx.fillStyle = b.eclipsed ? '#c9baf3' : '#ead5a3';
        ctx.fillRect(-18, -2, 6, 4);
      } else if (b.comboArt === 'gearstorm' || b.comboArt === 'sawfire') {
        ctx.rotate(-a);
        if (b.comboArt === 'sawfire' && tail) {
          ctx.globalAlpha = tailAlpha;
          ctx.fillStyle = '#d8853b88';
          ctx.fillRect(-20, -7, 28, 14);
          ctx.globalAlpha = 1;
        }
        comboBlade(ctx, 0, 0, 16, G.t * 10, false);
      } else if (b.comboArt === 'moonSplinter')
        comboPolygon(
          ctx,
          [
            [-9, -3],
            [13, 0],
            [-9, 3],
            [-5, 0],
          ],
          '#ffd1b4',
          '#ae5546'
        );
      else if (b.comboArt === 'echoChamber') {
        for (let i = tail && pressure < 0.6 ? 2 : 0; i >= 0; i--) {
          ctx.globalAlpha = i ? (1 - i * 0.3) * tailAlpha : 1;
          ctx.save();
          ctx.translate(-i * 16, (i % 2 ? 1 : -1) * i * 4);
          comboPolygon(
            ctx,
            [
              [-10, 0],
              [-2, -6],
              [13, 0],
              [-2, 6],
            ],
            '#e7d5a0',
            '#2d253c'
          );
          ctx.fillStyle = '#fff5db';
          ctx.fillRect(-1, -2, 7, 4);
          ctx.restore();
        }
      } else {
        ctx.strokeStyle = '#c3b3df';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-42, -9);
        ctx.lineTo(-9, -3);
        ctx.moveTo(-42, 9);
        ctx.lineTo(-9, 3);
        ctx.stroke();
        comboPolygon(
          ctx,
          [
            [-22, 0],
            [-7, -9],
            [28, 0],
            [-7, 9],
          ],
          '#bbacd7',
          '#2d253c'
        );
        comboPolygon(
          ctx,
          [
            [-7, -7],
            [28, 0],
            [-7, 2],
          ],
          '#fff5db'
        );
        for (const side of [-1, 1])
          comboPolygon(
            ctx,
            [
              [-22, side * 10],
              [-14, side * 16],
              [7, side * 8],
            ],
            '#aa95c6',
            '#e6d4f0'
          );
      }
      ctx.restore();
    }
  }
  ctx.restore();
};
function comboFaultArt(c, f, u, pressure) {
  c.rotate(f.a);
  const reach = Math.min(1, u) * f.reach;
  const molten = f.variant === 'magma';
  const charged = f.variant === 'thunder';
  const branch = f.variant === 'rupture';
  if (molten) {
    const stride = pressure > 0.58 ? 30 : 22;
    for (let x = 0, i = 0; x < reach; x += stride, i++) {
      const w = Math.min(stride + 8, reach - x);
      const y = Math.sin(i * 1.08) * 9;
      const end = Math.sin((i + 1) * 1.08) * 9;
      comboPolygon(c, [[x,y-10],[x+w*.5,y-7],[x+w,end-9],[x+w,end+7],[x+w*.56,y+11],[x,y+9]], "#4f2428", "#2c1b22");
      comboPolygon(c, [[x,y-4],[x+w*.43,y-2],[x+w,end-4],[x+w,end+3],[x+w*.54,y+4],[x,y+5]], "#e86132");
      comboPolygon(c, [[x,y],[x+w*.54,y+2],[x+w,end-1],[x+w,end+1],[x+w*.51,y+4],[x,y+2]], "#ffd17c");
      if ((i % 2 === 0 || reach - x < 36) && !save.motion) {
        const lift = 6 + Math.round(((f.age * 31 + i * 7) % 25));
        c.fillStyle = i % 3 ? "#ffb653" : "#ffdf99";
        c.fillRect(Math.round(x + w * .34),Math.round(y-lift),3,3);
        c.fillRect(Math.round(x + w * .81),Math.round(y+lift*.65),2,2);
      }
    }
    return;
  }
  if (branch) {
    const stride = pressure > .58 ? 44 : 33;
    for (let x = 5, i = 0; x < reach; x += stride, i++) {
      const side = i % 2 ? -1 : 1;
      const w = Math.min(stride, reach-x);
      const spread = f.branch ? 14 : 23;
      const raise = Math.min(1, (reach-x)/stride);
      comboPolygon(c, [[x-4,0],[x+w*.3,-spread*.64],[x+w,-6],[x+w,5],[x+w*.3,spread*.6]], "#121520");
      comboPolygon(c, [[x,0],[x+w*.3,side*spread*raise],[x+w*.68,side*(spread-5)*raise],[x+w,2],[x+w*.48,8*side]], "#444456", "#232630");
      comboPolygon(c, [[x,0],[x+w*.3,side*spread*raise],[x+w*.68,side*(spread-5)*raise],[x+w*.32,side*(spread-6)*raise]], "#a7a2aa");
      comboPolygon(c, [[x+w*.18,-3],[x+w*.54,-side*12*raise],[x+w*.82,-4],[x+w*.47,0]], "#686577");
    }
    return;
  }
  const crest = charged ? '#d9d4ff' : '#d4b88a';
  const step = pressure > 0.58 ? 23 : 15;
  c.beginPath();
  c.moveTo(0, 0);
  for (let x = 4, i = 0; x < reach; x += step, i++)
    c.lineTo(Math.round(x), Math.round(Math.sin(i * 1.8) * 6));
  c.lineTo(reach, Math.sin(reach / step * 1.8) * 6);
  c.strokeStyle = '#17141a';
  c.lineWidth = 10;
  c.lineJoin = 'bevel';
  c.stroke();
  c.strokeStyle = charged ? '#8076c2' : '#8d795c';
  c.lineWidth = 2;
  c.stroke();
  for (let x = 4, i = 0; x < reach; x += step, i++) {
    const width = Math.min(step + 2, reach - x);
    const side = i % 2 ? -1 : 1;
    const y = Math.round(Math.sin(i * 1.8) * 6);
    const h = Math.max(3, (f.branch ? 10 : 14) - (reach - x) * 0.055);
    comboPolygon(c, [[x-4,y], [x+width*.42,y+side*(h+4)], [x+width+4,y+side*7], [x+width,y-4]], '#221b23');
    comboPolygon(c, [[x,y], [x+width*.45,y+side*h], [x+width,y+side*5], [x+width-3,y-1]], '#9e8a6d');
    comboPolygon(c, [[x,y-1], [x+width*.48,y+side*(h-3)], [x+width,y+side*4], [x+width-3,y-2]], crest);
    if (charged && i % 3 === 0) {
      c.strokeStyle = '#cdc5ff';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 6, y - side * 8);
      c.lineTo(x + 3, y - side * 14);
      c.lineTo(x + 10, y - side * (18 + Math.round(5 * u)));
      c.stroke();
    }
    c.fillStyle = '#342933';
    c.fillRect(Math.round(x+width*.47),y-1, Math.max(2,Math.round(width*.35)), 3);
    if (reach - x < 54) {
      c.fillStyle = '#e9cfa6';
      c.fillRect(Math.round(x+width*.37), Math.round(y-side*h*(0.8+u)), 3, 2);
    }
  }
}

function comboWaveArt(c, f, age, pressure, alpha) {
  const back = f.max > 0.85 && age > 0.85;
  const radius = f.radius * clamp(back ? 2 - age / 0.85 : age / 0.85, 0, 1);
  if (radius < 3) return;
  const ice = blessingComboActive('permafrost');
  const colors = ice ? ['#3d6887','#81bbd8','#e9faff'] : ['#335b62','#509f9b','#cdeed5'];
  const flow = save.motion ? 0 : age * (back ? -2.3 : 2.6);
  const count = pressure > 0.55 ? 13 : 24;
  c.save();
  c.globalAlpha = alpha * 0.28;
  c.strokeStyle = colors[ice ? 0 : 1];
  c.lineWidth = 5;
  c.beginPath();
  c.arc(0, 0, Math.max(2, radius - 7), 0, TAU);
  c.stroke();
  c.restore();
  for (let i = 0; i < count; i++) {
    const a = (i * TAU) / count;
    const span = (radius * Math.PI) / count;
    const crest = 4 + 4 * Math.sin(i * 1.4 + flow * 3) ** 2;
    c.save();
    c.rotate(a);
    c.translate(radius, 0);
    c.globalAlpha = alpha * 0.64;
    comboPolygon(c, [[-crest,-span],[-2,-span-1],[crest,0],[1,span+1],[-crest,span*.7],[-crest*1.8,-3]], colors[0]);
    c.globalAlpha = alpha * 0.88;
    comboPolygon(c, [[-2,-span],[3,-span*.64],[crest,0],[1,span],[-3,span*.55],[2,1]], colors[1]);
    comboPolygon(c, ice ? [[1,-span],[crest+5,-3],[crest/2,span*.4],[3,1]] :
      [[0,-span*.65],[5,-span*.29],[crest,0],[4,span*.35],[3,0]], colors[2]);
    if (i % 3 === 0) {
      c.fillStyle = colors[2];
      c.fillRect(Math.round(crest + 5), Math.round(span / 2), 2, 2);
    }
    c.restore();
  }
}

function comboMeteorRock(c, r, u) {
  const rock = [[-r,-r*.21],[-r*.66,-r*.76],[r*.06,-r],[r*.73,-r*.64],[r,r*.06],[r*.64,r*.73],[-r*.22,r*.87],[-r*.81,r*.44]];
  comboPolygon(c,rock,'#762f31','#e99a59');
  comboPolygon(c,[rock[0],rock[1],rock[2],[r*.35,-r*.25],[-r*.12,r*.18]],'#cc653d');
  comboPolygon(c,[rock[4],rock[5],rock[6],[-r*.1,r*.23],[r*.42,r*.12]],'#3b2a30');
  const seams = [[rock[1],[-r*.22,-r*.14],[r*.1,-r*.31],[r*.2,r*.19],rock[5]],
    [rock[4],[r*.42,r*.05],[r*.21,r*.2],[-r*.34,r*.22],rock[7]]];
  c.lineJoin = 'miter';
  for (const branch of seams) {
    c.beginPath();
    for (const [i,[x,y]] of branch.entries()) i ? c.lineTo(x,y) : c.moveTo(x,y);
    c.strokeStyle = '#ff8e4b';
    c.lineWidth = r > 18 ? 4 : 2;
    c.stroke();
    c.strokeStyle = '#ffe1a0';
    c.lineWidth = 1;
    c.stroke();
  }
  c.fillStyle = '#ffd58b';
  for (let i=0;i<7;i++) {
    const a = i*2.399 + u;
    const spread = (r + 3 + (i%3) * 6);
    c.fillRect(Math.round(Math.cos(a)*spread),Math.round(Math.sin(a)*spread - 8),i%2+1,2);
  }
}

function comboDrawField(ctx, f) {
  const age = f.age,
    u = clamp(age / f.max, 0, 1),
    fieldAlpha = combatVisualAlpha('friendly'),
    glowAlpha = combatVisualAlpha('glow'),
    pressure = combatVisualPressure();
  ctx.save();
  ctx.globalAlpha = fieldAlpha;
  ctx.translate(Math.round(f.x), Math.round(f.y));
  if (f.type === 'conductor') {
    if (blessingComboActive('ballLightning')) {
      ctx.fillStyle = '#21172eee';
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#dacdf5';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate(G.t * 2 + (i * TAU) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 8, 0, 0, TAU);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#fff2c5';
      ctx.fillRect(-4, -4, 8, 8);
    } else {
      const charged = save.motion ? 0.5 : 0.45 + 0.55 * Math.sin(age * 8) ** 2;
      comboPolygon(ctx, [[-21,11],[-15,3],[15,3],[21,11],[13,15],[-13,15]], '#312b3b', '#816f8d');
      comboPolygon(ctx, [[-9,8],[-7,-24],[-13,-31],[0,-42],[13,-31],[7,-24],[9,8]], '#574468', '#c4b6dd');
      comboPolygon(ctx, [[0,-38],[9,-30],[3,-23],[3,4],[-3,4],[-3,-23],[-9,-30]], '#2c2241');
      ctx.fillStyle = '#b8a4e0';
      ctx.fillRect(-2,-29,4,32);
      for (let i = 0; i < 4; i++) {
        const y = -18 + i * 6;
        comboPolygon(ctx,[[-11,y-2],[8,y+2],[12,y+5],[-8,y+2]], '#957db7', '#d2c4e2');
      }
      ctx.save();
      ctx.globalAlpha *= charged;
      comboPolygon(ctx, [[-3,-33],[2,-37],[5,-31],[0,-27]], '#fcf2c5');
      for (const side of [-1, 1]) {
        comboPolygon(ctx, [[side*4,-35],[side*20,-40],[side*17,-29],[side*26,-23],[side*14,-24],[side*16,-34]], '#bdb0f4');
      }
      ctx.restore();
      if (blessingComboActive('stormglass'))
        for (const side of [-1, 1])
          comboPolygon(
            ctx,
            [
              [side * 6, 5],
              [side * 20, -16],
              [side * 15, 6],
            ],
            '#9ac9df',
            '#e5faff'
          );
    }
    ctx.strokeStyle = '#e2d8f1';
    ctx.globalAlpha = 0.4 * fieldAlpha;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 10, 24, 8, 0, 0, TAU);
    ctx.stroke();
  } else if (f.type === 'quake') {
    comboFaultArt(ctx, f, u, pressure);
  } else if (f.type === 'wave') {
    comboWaveArt(ctx, f, age, pressure, fieldAlpha);
  } else if (f.type === 'halo') {
    for (let i = 0; i < 3; i++) {
      const a = G.t * 2.8 + (i * TAU) / 3,
        x = Math.cos(a) * 85,
        y = Math.sin(a) * 85;
      ctx.strokeStyle = blessingComboActive('iceHalo') ? '#bedfea44' : '#e0b27644';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 85, a - 0.6, a);
      ctx.stroke();
      comboBlade(ctx, x, y, 21, G.t * 9, blessingComboActive('iceHalo'));
      if (blessingComboActive('sawfire')) {
        ctx.fillStyle = '#ffbf77';
        for (let j = 0; j < 4; j++)
          ctx.fillRect(x - 6 - j * 5, y - 8 + Math.sin(j + G.t * 8) * 6, 4, 7);
      }
    }
  } else if (f.type === 'meteor') {
    ctx.globalAlpha = 0.2 * glowAlpha;
    ctx.fillStyle = '#d09a55';
    ctx.beginPath();
    ctx.ellipse(0, 0, f.radius * 0.6 * (0.5 + u * 0.5), f.radius * 0.25, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = fieldAlpha;
    const lift = (1 - u) * 210,
      dx = (1 - u) * 75;
    ctx.translate(-dx, -lift);
    ctx.rotate(-0.36);
    const r = f.main ? 23 : 15;
    const flame = [[-r,-8],[-r*.47,-39],[-r*.64,-62],[0,-52],[r*.28,-85],[r*.31,-40],[r,-15],[r*.7,4],[-r*.7,5]];
    comboPolygon(ctx,flame,'#b34f397d');
    comboPolygon(ctx,flame.map(([x,y])=>[x*.66,y*.77]),'#f38b489e');
    comboPolygon(ctx,flame.map(([x,y])=>[x*.35,y*.49]),'#f9c978b4');
    comboMeteorRock(ctx,r,u);
  } else if (f.type === 'frost') {
    ctx.globalAlpha = Math.min(0.8, f.t) * fieldAlpha;
    ctx.fillStyle = '#9ccddd22';
    ctx.fillRect(-f.radius * 0.6, -f.radius * 0.45, f.radius * 1.2, f.radius * 0.9);
    for (let i = 0; i < (pressure > 0.55 ? 4 : 7); i++) {
      const a = i * 2.399,
        r = f.radius * (0.25 + (i % 3) * 0.2);
      comboPolygon(
        ctx,
        [
          [Math.cos(a) * r - 6, Math.sin(a) * r + 7],
          [Math.cos(a) * r - 3, Math.sin(a) * r - 16],
          [Math.cos(a) * r + 5, Math.sin(a) * r - 8],
          [Math.cos(a) * r + 7, Math.sin(a) * r + 7],
        ],
        '#789aac',
        '#d5eff8'
      );
    }
  } else if (f.type === 'magma') {
    const r = f.radius;
    ctx.globalAlpha = Math.min(0.7, f.t) * fieldAlpha;
    comboPolygon(
      ctx,
      [
        [-r, 0],
        [-r * 0.5, -r * 0.65],
        [r * 0.4, -r * 0.7],
        [r, 0],
        [r * 0.6, r * 0.5],
        [-r * 0.7, r * 0.4],
      ],
      '#23171bcc',
      '#674433'
    );
    ctx.strokeStyle = '#ee9754';
    ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const a = (i * TAU) / 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * r * 0.5 + 4, Math.sin(a) * r * 0.5);
      ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffe7a5';
    ctx.fillRect(-4, -3, 8, 6);
  } else if (f.type === 'moths') {
    for (let i = 0; i < f.n; i++) {
      const a = G.t * 2 + (i * TAU) / f.n,
        r = 32 + Math.sin(age * 3 + i) * 6;
      comboMoth(
        ctx,
        Math.cos(a) * r,
        Math.sin(a) * r * 0.65 - 18,
        a + 0.8,
        G.t,
        blessingComboActive('cinderMoths')
      );
    }
  }
  ctx.restore();
}
function comboDrawEffect(ctx, f) {
  const u = clamp(1 - f.t / f.max, 0, 1),
    pressure = combatVisualPressure();
  ctx.save();
  ctx.globalAlpha = Math.sin(Math.PI * (0.1 + u * 0.85)) * combatVisualAlpha('impact');
  if (f.type === 'arc' || f.type === 'strand') {
    const dx = f.x2 - f.x,
      dy = f.y2 - f.y,
      len = Math.max(1, Math.hypot(dx, dy));
    ctx.lineJoin = 'miter';
    ctx.strokeStyle = f.type === 'strand' ? '#b7d2e4' : '#8777b6';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    for (let i = 1; i <= 8; i++) {
      const t = i / 8,
        off = i === 8 ? 0 : (i % 2 ? 1 : -1) * (8 + Math.sin(u * 8 + i) * 3);
      ctx.lineTo(
        Math.round(f.x + dx * t - (dy / len) * off),
        Math.round(f.y + dy * t + (dx / len) * off)
      );
    }
    ctx.stroke();
    ctx.strokeStyle = f.color || '#fff5d5';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else if (f.type === 'mothDive') {
    const x = lerp(f.x, f.x2, u),
      y = lerp(f.y, f.y2, u);
    comboMoth(ctx, x, y, Math.atan2(f.y2 - f.y, f.x2 - f.x) + Math.PI / 2, G.t, true);
  } else {
    ctx.translate(f.x, f.y);
    const r = (f.radius || 90) * (0.2 + u * 0.8);
    if (f.type === 'shatter' || f.type === 'icebreaker' || f.type === 'thermalShock') {
      const fragments = pressure > 0.55 ? 6 : 12;
      for (let i = 0; i < fragments; i++) {
        ctx.save();
        ctx.rotate((i * TAU) / fragments + u * 0.3);
        ctx.translate(r, 0);
        const h = 18 * (1 - u) + 5;
        comboPolygon(
          ctx,
          [
            [-h, -4],
            [h, 0],
            [-h, 4],
            [-h / 2, 0],
          ],
          f.type === 'thermalShock' && i % 2 ? '#ffb067' : '#ddf6ff',
          '#7396ac'
        );
        ctx.restore();
      }
      if (f.type === 'thermalShock') {
        const bands = pressure > 0.57 ? 6 : 10;
        for (let i = 0; i < bands; i++) {
          const a = (i * TAU) / bands;
          ctx.save();
          ctx.rotate(a + u * 0.16);
          const split = r * (0.31 + 0.25 * u);
          comboPolygon(ctx, [[0,0],[split,-8],[r*.9,-4],[split*1.36,1],[split,10]], '#ea88596b');
          comboPolygon(ctx, [[split*.55,-2],[split*1.34,-6],[r*.96,0],[split*1.08,5]], '#ffe5b1');
          comboPolygon(ctx, [[split*1.4,3],[r*1.04,0],[r*1.17,8],[split*1.2,9]], '#afd7df');
          ctx.fillStyle = '#edf5e5';
          ctx.fillRect(Math.round(r*1.1),-8,3,3);
          ctx.restore();
        }
      }
    } else if (f.type === 'meteorImpact' || f.type === 'collapsedSun' || f.type === 'soulLantern') {
      const fragments = pressure > 0.55 ? 6 : 10;
      for (let i = 0; i < fragments; i++) {
        ctx.save();
        ctx.rotate((i * TAU) / fragments);
        ctx.translate(r, 0);
        comboPolygon(
          ctx,
          [
            [-18, -7],
            [18 * (1 - u), 0],
            [-18, 7],
            [-8, 0],
          ],
          f.type === 'soulLantern' ? '#f5edbf' : '#fac382',
          '#89583d'
        );
        ctx.restore();
      }
      if (f.type === 'meteorImpact') {
        const heat = r * (0.36 + u * 0.4);
        comboPolygon(ctx, [[-heat,-7],[-heat*.46,-heat*.39],[heat*.42,-heat*.34],[heat,3],[heat*.5,heat*.43],[-heat*.53,heat*.49]], '#6b3733b0');
        const sparks = pressure > 0.55 ? 5 : 9;
        for (let i = 0; i < sparks; i++) {
          ctx.save();
          ctx.rotate(i * 2.39 + 0.23);
          const x = r * (0.35 + (i % 4) * 0.14 + u * 0.23);
          comboPolygon(ctx, [[x*.2,0],[x*.64,-3],[x,0],[x*.73,5],[x*.4,2]], i % 2 ? '#ff9953' : '#ee744a');
          ctx.fillStyle = '#fbe3ae';
          ctx.fillRect(Math.round(x), 0, 3, 2);
          ctx.restore();
        }
      }
      ctx.globalAlpha *= 0.4;
      ctx.strokeStyle = f.type === 'collapsedSun' ? '#d9b3f1' : '#ffdfaa';
      ctx.lineWidth = 7 * (1 - u) + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.55, 0, TAU);
      ctx.stroke();
    } else if (f.type === 'bloodMoon' || f.type === 'eclipse') {
      ctx.rotate(u * 2);
      comboCrescentArt(ctx, r, f.type === 'eclipse', f.type === 'bloodMoon');
    } else if (f.type === 'mothWard') {
      const pts = [];
      for (let i = 0; i < 6; i++)
        pts.push([Math.cos((i * TAU) / 6) * r, Math.sin((i * TAU) / 6) * r]);
      comboPolygon(ctx, pts, null, '#ffebb0');
    } else {
      ctx.strokeStyle = f.color || '#ffdaa0';
      ctx.lineWidth = 4 * (1 - u) + 1;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8;
        ctx.fillStyle = f.color || '#ffeac4';
        ctx.fillRect(Math.cos(a) * r - 3, Math.sin(a) * r - 3, 6, 6);
      }
    }
  }
  ctx.restore();
}
const synergyDrawCombatFX = drawCombatFX;
drawCombatFX = function (ctx) {
  synergyDrawCombatFX(ctx);
  if (!G.player || !G.run) return;
  const s = blessingComboState();
  ctx.save();
  for (const f of s.fields)
    if (combatVisualVisible(f.x, f.y, Math.max(f.radius || 0, f.reach || 0, 270)))
      comboDrawField(ctx, f);
  for (const e of G.enemies)
    if (!e.dead && blessingChilled(e) && combatVisualVisible(e.x, e.y, e.r + 26)) {
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.globalAlpha = e.isBoss ? 0.5 : 0.8;
      for (let i = 0; i < 4; i++) {
        const a = (i * TAU) / 4 + 0.4,
          r = e.r + 6,
          x = Math.cos(a) * r,
          y = Math.sin(a) * r;
        comboPolygon(
          ctx,
          [
            [x - 5, y + 6],
            [x - 2, y - 13],
            [x + 4, y - 8],
            [x + 5, y + 6],
          ],
          '#7292a8',
          '#d9f5ff'
        );
      }
      ctx.restore();
    }
  if (blessingComboActive('cinderwheel')) {
    const p = G.player,
      sparks = save.motion ? 3 : 7,
      opacity = combatVisualAlpha('trail');
    ctx.save();
    for (let i = 0; i < p.orbN; i++) {
      const a = p.orbA + (i / p.orbN) * TAU;
      for (let j = sparks; j > 0; j--) {
        const angle = a - j * 0.08,
          radius = 64 + ((j % 3) - 1) * j,
          width = j < 3 ? 3 : 2;
        ctx.globalAlpha = opacity * (0.86 - j * 0.095);
        ctx.fillStyle = j < 3 ? '#ffc67e' : j < 5 ? '#dd754e' : '#a84c55';
        ctx.fillRect(
          Math.round(p.x + Math.cos(angle) * radius),
          Math.round(p.y + Math.sin(angle) * radius),
          width,
          width
        );
      }
      ctx.globalAlpha = 1;
      drawCinderwheelFlame(ctx, p.x + Math.cos(a) * 64, p.y + Math.sin(a) * 64, a + Math.PI / 2);
    }
    ctx.restore();
  }
  if (blessingComboActive('collapsedSun'))
    for (const f of G.run.cardFields || [])
      if (f.kind === 'blackHole' && combatVisualVisible(f.x, f.y, 110)) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(G.t * 0.65);
        ctx.globalAlpha = combatVisualAlpha('friendly');
        ctx.fillStyle = '#110d19';
        ctx.beginPath();
        ctx.arc(0, 0, 24, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#ffc56f';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 55, 17, -0.35, 0, TAU);
        ctx.stroke();
        const fragments = combatVisualPressure() > 0.55 ? 6 : 12;
        for (let i = 0; i < fragments; i++) {
          const a = (i * TAU) / fragments + G.t,
            r = 65 + (i % 3) * 20;
          ctx.fillStyle = i % 2 ? '#d89654' : '#fff0bc';
          ctx.fillRect(Math.cos(a) * r - 3, Math.sin(a) * r * 0.65 - 2, 6, 4);
        }
        ctx.restore();
      }
  for (let i = 0; i < s.effects.length; i++) {
    const f = s.effects[i],
      reach = Math.max(f.radius || 90, Math.hypot((f.x2 ?? f.x) - f.x, (f.y2 ?? f.y) - f.y));
    if (
      combatVisualVisible(f.x, f.y, reach + 24) &&
      combatVisualAllowance('impact', i, s.effects.length)
    )
      comboDrawEffect(ctx, f);
  }
  ctx.restore();
};
