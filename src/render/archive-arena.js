function prepareGuardianArena(bosses, archive = false) {
  const old = G.world,
    source = old.exit,
    fromX = source.cx * TILE + TILE / 2,
    fromY = source.cy * TILE + TILE / 2,
    W = 23,
    H = 21,
    room = { x: 3, y: 3, w: 17, h: 15, cx: 11, cy: 10 },
    grid = new Uint8Array(W * H),
    shade = new Uint8Array(W * H),
    deco = new Uint8Array(W * H),
    torches = [];
  for (let y = room.y; y < room.y + room.h; y++)
    for (let x = room.x; x < room.x + room.w; x++) {
      const i = y * W + x;
      grid[i] = 1;
      shade[i] = (x * 13 + y * 7) % 4;
    }
  for (const side of [-1, 1])
    for (const offset of [-5, -1, 3, 6])
      torches.push({
        x: (room.cx + side * 9) * TILE + TILE / 2,
        y: (room.cy + offset) * TILE + TILE / 2,
        s: (offset + 5) * 0.71 + (side + 1) * 0.5,
      });
  G.world = {
    W,
    H,
    grid,
    shade,
    deco,
    rooms: [room],
    exit: room,
    region: old.region,
    lateKey: old.lateKey,
    pi: 0,
    pal: PALETTES[0],
    torches,
    props: [],
    fixtures: [],
    lateFixtures: [],
    hollowDecor: [],
    lateDecor: [],
    hazards: [],
    lateHazards: [],
    arenaDoors: [],
    lateDoors: [],
    specialEncounters: [],
    secretRoom: null,
    restingFlame: null,
    sealed: false,
    wardCleared: false,
    lateCleared: false,
    reveal: new Uint8Array(W * H),
    mmDirty: true,
    layout: archive ? 'archive-vault' : 'rush-chamber',
    bossRushArena: true,
    archiveArena: archive,
  };
  const toX = room.cx * TILE + TILE / 2,
    toY = room.cy * TILE + TILE / 2;
  for (const b of bosses) {
    b.x += toX - fromX;
    b.y += toY - fromY;
    if (b.bs) {
      b.bs.targetX = b.x;
      b.bs.targetY = b.y;
    }
  }
  if (G.portal) {
    G.portal.x = archive ? (room.x + room.w - 3.5) * TILE : toX;
    G.portal.y = archive ? (room.y + room.h - 2.2) * TILE : room.y * TILE + TILE / 2;
    G.portal.active = false;
  }
}

const archiveArenaArt = new WeakMap();

function archiveStoneArch(ctx, x, y, width, height, outer, inner) {
  const half = width / 2;
  comboPolygon(
    ctx,
    [
      [x - half, y],
      [x - half, y - height + 20],
      [x - half + 12, y - height + 5],
      [x, y - height - 3],
      [x + half - 12, y - height + 5],
      [x + half, y - height + 20],
      [x + half, y],
    ],
    outer
  );
  comboPolygon(
    ctx,
    [
      [x - half + 7, y - 5],
      [x - half + 7, y - height + 22],
      [x, y - height + 5],
      [x + half - 7, y - height + 22],
      [x + half - 7, y - 5],
    ],
    inner,
    '#715943'
  );
}

function buildArchiveArena(w) {
  const canvas = document.createElement('canvas');
  canvas.width = w.W * TILE;
  canvas.height = w.H * TILE;
  const ctx = canvas.getContext('2d');
  const r = w.exit;
  const left = r.x * TILE,
    right = (r.x + r.w) * TILE;
  const top = r.y * TILE,
    bottom = (r.y + r.h) * TILE;
  const cx = (left + right) / 2,
    cy = (top + bottom) / 2 + 8;
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  };
  ctx.imageSmoothingEnabled = false;
  rect(0, 0, canvas.width, canvas.height, '#090d13');
  rect(left - 28, top - 54, right - left + 56, bottom - top + 86, '#151d23');
  rect(left - 15, top - 46, right - left + 30, bottom - top + 61, '#253035');
  rect(left - 10, top - 42, right - left + 20, bottom - top + 54, '#11181f');
  for (let y = top; y < bottom; y += 16) {
    for (let x = left; x < right; x += 32) {
      const hash = ((((x * 19) ^ (y * 37)) >>> 3) * 7) % 23;
      rect(
        x,
        y,
        Math.min(right - x - 1, 31),
        Math.min(bottom - y - 1, 15),
        ['#232d2f', '#293335', '#263135', '#283034'][hash % 4]
      );
      rect(x + 2, y + 1, 21 + (hash % 6), 1, '#384640');
      if (hash % 3 === 0) rect(x + 8, y + 8, 2 + (hash % 9), 1, '#50605a50');
    }
  }
  for (const side of [-1, 1]) {
    const x = side < 0 ? left : right - 4;
    rect(x, top, 4, bottom - top, '#ad8b55');
    rect(x + side * 5, top, 2, bottom - top, '#6a563f');
    rect(x - side * 9, top + 12, 2, bottom - top - 24, '#6d8d7b75');
  }
  for (const y of [top, bottom - 5]) {
    rect(left, y, right - left, 5, '#423c28');
    rect(left + 4, y + 1, right - left - 8, 1, '#bc9a62');
  }
  for (let bay = -3; bay <= 3; bay++) {
    const x = cx + bay * 71;
    archiveStoneArch(ctx, x, top + 27, 65, 63, '#464333', '#161e25');
    rect(x - 31, top + 21, 62, 5, '#a08657');
    rect(x - 26, top + 26, 53, 3, '#272b29');
    for (let shelf = 0; shelf < 2; shelf++) {
      const y = top - 10 + shelf * 17;
      rect(x - 22, y + 8, 44, 2, '#836844');
      for (let book = 0; book < 7; book++) {
        const h = 6 + ((book * 5 + bay ** 2 * 3 + shelf) % 10);
        const dx = x - 20 + 6 * book;
        rect(dx, y + 8 - h, 4, h, ['#5f5945', '#48635a', '#5e4144', '#877151'][(book + shelf) % 4]);
        rect(dx + 1, y + 8 - h + 2, 1, 2, '#cdae70');
      }
    }
  }
  for (const side of [-1, 1]) {
    const wall = side < 0 ? left : right;
    const inner = wall - side * 8;
    for (const y of [top + 64, cy, bottom - 75]) {
      comboPolygon(
        ctx,
        [
          [wall, y - 33],
          [inner, y - 26],
          [inner, y + 25],
          [wall, y + 33],
          [wall + side * 19, y + 20],
          [wall + side * 19, y - 20],
        ],
        '#192124',
        '#47534a'
      );
      for (let j = 0; j < 5; j++) {
        const by = y - 21 + j * 10;
        rect(inner - 2, by, 4, 5, j % 2 ? '#687265' : '#a28a58');
        rect(inner - 2, by + 5, 4, 1, '#11191e');
      }
      rect(wall + side * 8 - 2, y - 17, 4, 34, '#736753');
      rect(wall + side * 14 - 1, y - 14, 2, 27, '#8c8a71');
    }
  }
  for (const x of [left + 26, right - 26]) {
    for (const y of [top + 36, bottom - 24]) {
      comboPolygon(
        ctx,
        [
          [x - 11, y - 6],
          [x - 6, y - 11],
          [x + 6, y - 11],
          [x + 11, y - 6],
          [x + 11, y + 6],
          [x + 6, y + 11],
          [x - 6, y + 11],
          [x - 11, y + 6],
        ],
        '#263236',
        '#857450'
      );
      rect(x - 3, y - 3, 6, 6, '#595643');
      rect(x - 2, y - 2, 4, 4, '#ac9763');
    }
  }
  comboPolygon(
    ctx,
    [
      [cx, cy - 138],
      [cx + 151, cy],
      [cx, cy + 138],
      [cx - 151, cy],
    ],
    '#1b262d',
    '#7e7254'
  );
  comboPolygon(
    ctx,
    [
      [cx, cy - 124],
      [cx + 137, cy],
      [cx, cy + 124],
      [cx - 137, cy],
    ],
    '#263539',
    '#566d62'
  );
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12;
    const x = cx + Math.cos(a) * 67;
    const y = cy + Math.sin(a) * 64;
    comboPolygon(
      ctx,
      [
        [cx, cy],
        [x - 6, y - 3],
        [x, y],
        [x + 6, y + 3],
      ],
      null,
      '#6383737d'
    );
    rect(x - 2, y - 2, 4, 4, '#b59b6c');
  }
  comboPolygon(
    ctx,
    [
      [cx - 28, cy - 14],
      [cx - 4, cy - 10],
      [cx + 28, cy - 14],
      [cx + 28, cy + 15],
      [cx, cy + 22],
      [cx - 28, cy + 15],
    ],
    '#48564d',
    '#a48b60'
  );
  for (let i = 0; i < 4; i++) {
    rect(cx - 22, cy - 9 + i * 5, 15 + i, 1, '#acb09f9e');
    rect(cx + 7, cy - 9 + i * 5, 15 + i, 1, '#acb09f9e');
  }
  rect(cx - 1, cy - 10, 2, 30, '#c5af7e');
  return canvas;
}

function drawArchiveArena(ctx, w = G.world) {
  let art = archiveArenaArt.get(w);
  if (!art) {
    art = buildArchiveArena(w);
    archiveArenaArt.set(w, art);
  }
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(art, 0, 0);
  ctx.restore();
}

const rushBoonArt = {
  heart: ['heart', '#c77b73', '#ffcdb0'],
  fury: ['phoenix', '#b9683e', '#ffc689'],
  focus: ['hour', '#718b99', '#e0ebdb'],
  step: ['feather', '#72967b', '#e0eeae'],
  wells: ['furnace', '#6f83a2', '#aaceea'],
  crown: ['crown', '#aa8054', '#ffe4a9'],
};

function drawRushBoon(id) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 76;
  canvas.className = 'rush-boon-art';
  canvas.setAttribute('aria-hidden', 'true');
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  const [kind, body, edge] = rushBoonArt[id];
  const plate = [
    [14, 4],
    [114, 4],
    [124, 15],
    [124, 60],
    [114, 71],
    [14, 71],
    [4, 60],
    [4, 15],
  ];
  comboPolygon(c, plate, '#16181d', '#785f44');
  comboPolygon(
    c,
    [
      [64, 5],
      [107, 38],
      [64, 70],
      [21, 38],
    ],
    body + '35',
    body
  );
  comboPolygon(
    c,
    [
      [64, 10],
      [98, 38],
      [64, 63],
      [30, 38],
    ],
    '#211b25',
    body + '88'
  );
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = 64 + side * (52 - 3 * i);
      c.fillStyle = i === 1 ? edge : body;
      c.fillRect(x - 2, 19 + i * 17, 4, 2);
      c.fillRect(x - 1, 18 + i * 17, 2, 4);
    }
  }
  c.drawImage(paintBlessingGlyph(kind), 32, 5, 64, 64);
  c.fillStyle = edge;
  c.fillRect(62, 3, 4, 2);
  c.fillRect(62, 69, 4, 2);
  return canvas;
}

const drawDungeonTilesWithRush = drawTiles;
drawTiles = function (ctx) {
  if (G.world?.archiveArena) return drawArchiveArena(ctx);
  return drawDungeonTilesWithRush(ctx);
};

const drawDungeonPortalsWithRush = drawPortalChests;
drawPortalChests = function (ctx) {
  if (G.world?.archiveArena && !G.portal?.active) return;
  return drawDungeonPortalsWithRush(ctx);
};

function drawSealedArchiveCard(canvas, chainsOnly = false) {
  const c = canvas.getContext('2d');
  const w = canvas.width,
    h = canvas.height;
  const cx = w / 2,
    cy = h / 2;
  c.clearRect(0, 0, w, h);
  if (!chainsOnly) {
    c.fillStyle = '#1e1c24';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#11131c';
    c.fillRect(20, 15, w - 40, h - 30);
    archiveStoneArch(c, cx, h - 22, 158, 159, '#343139', '#151922');
  }
  for (const side of [-1, 1]) {
    for (let i = -9; i <= 9; i++) {
      c.save();
      c.translate(cx + i * 22, cy + side * i * 10 + (i % 2) * 2);
      c.rotate(side * 0.42 + (i % 2) * 0.09);
      comboPolygon(
        c,
        [
          [-14, -3],
          [-10, -8],
          [9, -8],
          [14, -3],
          [14, 3],
          [9, 8],
          [-10, 8],
          [-14, 3],
        ],
        '#14151b',
        '#766e6a'
      );
      if (i % 2) {
        c.fillStyle = '#90807b';
        c.fillRect(-7, -4, 14, 2);
      }
      c.restore();
    }
  }
  comboPolygon(
    c,
    [
      [cx - 19, cy - 16],
      [cx, cy - 29],
      [cx + 19, cy - 16],
      [cx + 18, cy + 18],
      [cx, cy + 27],
      [cx - 18, cy + 18],
    ],
    '#262026',
    '#a08058'
  );
  c.fillStyle = '#ae8759';
  c.fillRect(cx - 3, cy - 7, 6, 12);
  c.fillStyle = '#16171c';
  c.fillRect(cx - 2, cy - 2, 4, 10);
}
