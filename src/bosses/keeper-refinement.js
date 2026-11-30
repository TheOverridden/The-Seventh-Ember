const KEEPER_BODY_FRAMES = [
  [0, 0, 0],
  [1, 0.018, 1],
  [2, 0.032, 2],
  [1, 0.018, 1],
  [0, 0, 0],
  [-1, -0.018, -1],
  [-2, -0.032, -2],
  [-1, -0.018, -1],
];
const KEEPER_BODY_SURFACE = document.createElement('canvas');
KEEPER_BODY_SURFACE.width = KEEPER_BODY_SURFACE.height = 144;

const keeperCradleAttack = encounterAttack;
encounterAttack = function (b) {
  const s = b.bs;
  if (b.bossKey !== 'keeper' || b.hp > b.max * 0.5 || ((s.cycle || 0) + 1) % 5 !== 0)
    return keeperCradleAttack(b);
  s.cycle++;
  s.kind = 'cinderCradle';
  s.mode = 'windup';
  s.t = s.duration = 0.8;
  s.elapsed = 0;
  s.total = s.phase > 1 ? 5.3 : 5.8;
  s.a = Math.atan2(G.player.y - b.y, G.player.x - b.x);
  s.events = [];
  s.lungeLeft = 0;
  s.lungeAt = 0;
  s.hit = false;
  s.targetX = G.player.x;
  s.targetY = G.player.y;
  scheduleBoss(b, 0.85, 'keeperInlay', { parity: 0, a: s.a });
  scheduleBoss(b, 1.65, 'keeperInlay', { parity: 1, a: s.a });
  scheduleBoss(b, 2.6, 'ring', { a: s.a, n: 22 });
  scheduleBoss(b, 3.45, 'ring', { a: s.a + (s.cycle % 2 ? 0.7 : -0.7), n: 22 });
};

const keeperCradleEvent = executeBossEvent;
executeBossEvent = function (b, event) {
  if (b.bossKey !== 'keeper' || event.kind !== 'keeperInlay') return keeperCradleEvent(b, event);
  const arena = arenaBounds(),
    radius = Math.min(230, (arena.right - arena.left) * 0.33, (arena.bottom - arena.top) * 0.33);
  for (let i = event.parity; i < 10; i += 2) {
    const a = event.a + (i * TAU) / 10,
      point = midArenaPoint(b.x + Math.cos(a) * radius, b.y + Math.sin(a) * radius, 36);
    midHazard(b, 'beamSegment', {
      x: point.x,
      y: point.y,
      x2: b.x + Math.cos(a) * 26,
      y2: b.y + Math.sin(a) * 26,
      delay: 0.48,
      life: 0.38,
      width: 9,
      damageMul: 0.7,
      color: '#efc986',
      sound: 'midLens',
    });
  }
};

function keeperBodyPose(b) {
  const s = b.bs || {},
    clock = save.motion ? 0 : G.tAll,
    frame = (clock * 3.5) % 8,
    i = Math.floor(frame),
    u = smoothBoss(frame - i),
    f = KEEPER_BODY_FRAMES[i],
    next = KEEPER_BODY_FRAMES[(i + 1) % 8],
    idle = f.map((v, j) => v + (next[j] - v) * u),
    wind = s.mode === 'windup' ? smoothBoss(clamp(1 - s.t / Math.max(0.01, s.duration), 0, 1)) : 0,
    elapsed = s.elapsed || 0;
  let fold = wind * 0.35,
    ring = clock * 0.12,
    core = idle[2];
  if (s.kind === 'cinderCradle' && s.total) {
    fold =
      elapsed < 0.8
        ? wind
        : elapsed < 2.3
          ? 1
          : 1 - smoothBoss(clamp((elapsed - 2.3) / 0.55, 0, 1));
    ring = (s.a || 0) + (elapsed < 2.3 ? 0 : (elapsed - 2.3) * 0.24);
    core = elapsed < 2.3 ? -3 : Math.max(0, 1 - Math.abs(elapsed - 2.6) / 0.35) * 6;
  } else if (s.mode === 'shift') {
    fold = Math.sin(clamp(1 - s.t / 1.5, 0, 1) * Math.PI) * 0.8;
  } else if (s.kind === 'fracture') fold += Math.max(0, 1 - Math.abs(elapsed - 1.55) / 0.45) * 0.55;
  else if (s.kind === 'lastLight') ring += wind * 0.38;
  return { fold, ring, idle, core };
}

function keeperPlate(ctx, color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

function drawKeeperVane(ctx, p, phase, i) {
  const a = p.ring + (i * TAU) / 8,
    parity = i % 2 ? 1 : -1,
    radius = 18 + phase * 2 + p.idle[0] - p.fold * 6,
    heat = phase === 2 || p.fold > 0.5,
    outer = i % 2 ? '#bb8a4e' : '#795749';
  ctx.save();
  ctx.rotate(a);
  ctx.translate(radius, 0);
  ctx.rotate(parity * (p.idle[1] + p.fold * 0.35));
  keeperPlate(ctx, '#17121b', [
    [-4, -8],
    [21, -15],
    [42, -11],
    [47, -5],
    [47, 5],
    [41, 12],
    [19, 15],
    [-4, 7],
  ]);
  keeperPlate(ctx, outer, [
    [0, -6],
    [22, -12],
    [41, -8],
    [44, -4],
    [44, 4],
    [39, 9],
    [18, 12],
    [0, 6],
  ]);
  keeperPlate(ctx, '#432d35', [
    [1, 0],
    [22, -5],
    [43, -4],
    [43, 3],
    [39, 9],
    [18, 12],
    [1, 6],
  ]);
  keeperPlate(ctx, phase === 2 ? '#912f28' : '#392629', [
    [14, -3],
    [25, -7],
    [40, -5],
    [38, 3],
    [21, 7],
    [12, 4],
  ]);
  keeperPlate(ctx, heat ? '#ed9950' : '#c59b68', [
    [17, -1],
    [25, -4],
    [37, -4],
    [35, -1],
    [22, 4],
    [17, 4],
  ]);
  keeperPlate(ctx, i % 2 ? '#ddaf69' : '#9b7457', [
    [0, -6],
    [22, -12],
    [41, -8],
    [39, -6],
    [22, -9],
    [4, -4],
  ]);
  ctx.fillStyle = '#554037';
  ctx.fillRect(4, -4, 5, 8);
  ctx.fillStyle = '#b78a56';
  ctx.fillRect(6, -3, 2, 6);
  ctx.fillRect(40, -2, 2, 4);
  ctx.fillStyle = heat ? '#ffda8b' : '#ba996e';
  ctx.fillRect(26, -3, 6, 2);
  ctx.fillRect(21, 1, 3, 1);
  if (phase > 0) {
    keeperPlate(ctx, '#46252d', [
      [28, -9],
      [30, -5],
      [28, -1],
      [31, 2],
      [29, 6],
      [26, 9],
      [28, 5],
      [28, 2],
      [25, -1],
      [27, -5],
    ]);
    if (phase === 2) {
      ctx.fillStyle = '#e47a41';
      ctx.fillRect(29, -6, 1, 3);
      ctx.fillRect(28, 3, 1, 3);
    }
  }
  ctx.restore();
}

function drawKeeperFace(ctx, p, phase, exposed, hit) {
  const light = exposed ? '#fff9de' : phase === 2 ? '#ffce83' : '#ffe6ad',
    door = Math.round(2 + p.fold * 6 + Math.max(0, p.core) * 0.6),
    lift = Math.round(p.idle[0] * 0.6);

  ctx.save();
  ctx.translate(0, lift);
  keeperPlate(ctx, '#16131b', [
    [-10, -42],
    [10, -42],
    [25, -28],
    [34, -12],
    [35, 19],
    [26, 31],
    [13, 35],
    [0, 43],
    [-13, 35],
    [-26, 31],
    [-35, 19],
    [-34, -12],
    [-25, -28],
  ]);
  keeperPlate(ctx, '#80604e', [
    [-10, -39],
    [10, -39],
    [23, -26],
    [30, -12],
    [30, 18],
    [23, 27],
    [11, 33],
    [0, 40],
    [-11, 33],
    [-23, 27],
    [-30, 18],
    [-30, -12],
    [-23, -26],
  ]);
  keeperPlate(ctx, '#4a3336', [
    [-9, -35],
    [9, -35],
    [21, -24],
    [27, -9],
    [27, 18],
    [16, 29],
    [0, 37],
    [-16, 29],
    [-27, 18],
    [-27, -9],
    [-21, -24],
  ]);
  keeperPlate(ctx, '#b7905d', [
    [-10, -39],
    [10, -39],
    [23, -26],
    [26, -20],
    [18, -23],
    [7, -34],
    [-7, -34],
    [-18, -23],
    [-26, -20],
    [-23, -26],
  ]);
  keeperPlate(ctx, '#261d29', [
    [-9, -26],
    [9, -26],
    [19, -15],
    [23, -6],
    [18, 9],
    [0, 22],
    [-18, 9],
    [-23, -6],
    [-19, -15],
  ]);
  keeperPlate(ctx, '#1b1520', [
    [-14, 12],
    [-4, 14],
    [0, 18],
    [4, 14],
    [14, 12],
    [15, 24],
    [7, 30],
    [0, 34],
    [-7, 30],
    [-15, 24],
  ]);

  ctx.fillStyle = '#574137';
  ctx.fillRect(-4, -34, 8, 6);
  ctx.fillStyle = '#d6aa6c';
  ctx.fillRect(-3, -33, 6, 2);
  ctx.fillStyle = '#4f393b';
  ctx.fillRect(-12, 24, 24, 3);
  ctx.fillStyle = '#906744';
  ctx.fillRect(-8, 27, 16, 2);
  ctx.fillStyle = '#b38955';
  ctx.fillRect(-3, 31, 6, 2);
  ctx.fillStyle = '#f0c684';
  ctx.fillRect(-2, -32, 4, 1);

  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    keeperPlate(ctx, '#6d5050', [
      [12, -30],
      [22, -22],
      [29, -10],
      [29, 12],
      [24, 21],
      [21, 20],
      [23, 10],
      [23, -9],
      [18, -21],
    ]);
    keeperPlate(ctx, '#a87c4f', [
      [24, -9],
      [28, -9],
      [28, 8],
      [25, 17],
      [22, 19],
      [24, 13],
    ]);
    keeperPlate(ctx, '#d8ab6a', [
      [5, -24],
      [15, -23],
      [22, -16],
      [17, -13],
      [10, -16],
      [6, -18],
    ]);
    keeperPlate(ctx, '#94624a', [
      [10, -16],
      [17, -13],
      [20, -12],
      [17, -6],
      [7, -11],
    ]);
    keeperPlate(ctx, light, [
      [5, -17],
      [11, -15],
      [17, -12],
      [16, -10],
      [10, -11],
      [6, -13],
    ]);
    ctx.fillStyle = '#17141a';
    for (const y of [-9, -3, 3, 9]) ctx.fillRect(25, y, 3, 2);
    ctx.fillStyle = hit ? '#f5cf94' : '#8a654c';
    ctx.fillRect(21, -21, 2, 2);
    ctx.fillRect(21, 12, 2, 3);
    ctx.fillRect(17, 24, 3, 2);
    if (phase > 0) {
      const crack = phase === 2 ? '#ee8551' : '#77514c';
      keeperPlate(ctx, crack, [
        [23, -25],
        [22, -18],
        [25, -14],
        [22, -9],
        [24, -4],
        [21, -7],
        [23, -14],
        [20, -18],
      ]);
    }
    ctx.restore();
  }

  keeperPlate(ctx, '#b4824f', [
    [0, -13],
    [11, -3],
    [9, 9],
    [0, 16],
    [-9, 9],
    [-11, -3],
  ]);
  keeperPlate(ctx, '#1c1721', [
    [0, -10],
    [8, -2],
    [7, 7],
    [0, 13],
    [-7, 7],
    [-8, -2],
  ]);
  keeperPlate(ctx, phase === 2 ? '#ba4f35' : '#a2643e', [
    [0, -door - 1],
    [6, -1],
    [5, 8],
    [0, 11],
    [-5, 8],
    [-6, -1],
  ]);
  keeperPlate(ctx, light, [
    [0, -door],
    [3, -1],
    [3, 5],
    [0, 8],
    [-3, 5],
    [-3, -1],
  ]);
  ctx.fillStyle = '#fff7d7';
  ctx.fillRect(-1, -2, 2, 5);
  ctx.restore();
}

function drawKeeperArt(ctx, b) {
  const p = keeperBodyPose(b),
    phase = b.bs?.phase || 0,
    outer = 48 + phase * 4 - p.fold * 12,
    shift = b.bs?.mode === 'shift',
    hit = !save.motion && (b.hitT || 0) > 0.08;
  ctx.save();
  ctx.rotate(-p.ring * 0.48);
  ctx.strokeStyle = '#241c26';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, outer, 0, TAU);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4 + 0.14;
    ctx.strokeStyle = i % 2 ? '#735447' : '#9c714e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, outer, a, a + 1.12);
    ctx.stroke();
  }
  for (let j = 0; j < 16; j++) {
    ctx.save();
    ctx.rotate((j * TAU) / 16 + 0.18);
    ctx.fillStyle = j % 4 ? '#bd9364' : '#efb871';
    ctx.fillRect(outer - 2, -1, j % 4 ? 4 : 7, 2);
    ctx.restore();
  }
  ctx.restore();

  for (let i = 0; i < 8; i++) drawKeeperVane(ctx, p, phase, i);
  drawKeeperFace(ctx, p, phase, (b.bs?.exposed || 0) > 0, hit);
  if (shift || phase === 2) {
    const age = save.motion ? 0.4 : G.tAll * 0.7;
    ctx.save();
    ctx.fillStyle = '#f2ac65';
    for (let i = 0; i < 8; i++) {
      const a = i * 2.4 + age,
        k = (age + i * 0.13) % 1,
        r = outer + 4 + k * 15;
      ctx.globalAlpha = (1 - k) * 0.7;
      ctx.fillRect(Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r), 2, 2);
    }
    ctx.restore();
  }
}

const keeperArtBody = drawLateBossBody;
drawLateBossBody = function (ctx, b) {
  if (b.bossKey !== 'keeper') return keeperArtBody(ctx, b);
  const x = KEEPER_BODY_SURFACE.getContext('2d');
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, 144, 144);
  x.save();
  x.translate(72, 72);
  x.scale(0.82, 0.82);
  drawKeeperArt(x, b);
  x.restore();
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  const size = 144 / 0.82;
  ctx.drawImage(
    KEEPER_BODY_SURFACE,
    Math.round(b.x - size / 2),
    Math.round(b.y - size / 2),
    size,
    size
  );
  ctx.restore();
};

const keeperEnemyArt = drawLateEnemy;
drawLateEnemy = function (ctx, e) {
  if (e.bossKey !== 'keeper') return keeperEnemyArt(ctx, e);
  ctx.fillStyle = '#09080dbd';
  ctx.beginPath();
  ctx.ellipse(e.x, e.y + 30, 48, 15, 0, 0, TAU);
  ctx.fill();
  glowImg('gold', e.x, e.y, 118, e.bs?.phase === 2 ? 0.3 : 0.17);
  drawLateBossBody(ctx, e);
};

const drawOtherKeeperMechanisms = drawMechanism;
drawMechanism = function (ctx, e) {
  if (e.mechanism !== 'anchor') return drawOtherKeeperMechanisms(ctx, e);
  const x = Math.round(e.x),
    y = Math.round(e.y),
    turn = save.motion ? 0 : Math.sin(e.phase * 2) * 0.23;
  ctx.save();
  ctx.translate(x, y);
  keeperPlate(ctx, '#17141c', [
    [-20, -14],
    [19, -14],
    [23, 5],
    [18, 19],
    [-18, 19],
    [-23, 5],
  ]);
  keeperPlate(ctx, '#604440', [
    [-17, -11],
    [17, -11],
    [19, 4],
    [15, 15],
    [-15, 15],
    [-19, 4],
  ]);
  ctx.fillStyle = '#997452';
  ctx.fillRect(-13, 11, 26, 3);
  ctx.fillStyle = '#413143';
  ctx.fillRect(-13, 14, 26, 3);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    keeperPlate(ctx, '#ad8054', [
      [7, -13],
      [14, -15],
      [19, -9],
      [18, 7],
      [13, 11],
      [10, 9],
      [12, -4],
    ]);
    ctx.fillStyle = '#deb780';
    ctx.fillRect(14, -10, 3, 9);
    ctx.fillStyle = '#d48251';
    ctx.fillRect(13, 3, 3, 3);
    ctx.restore();
  }
  ctx.save();
  ctx.rotate(turn);
  keeperPlate(ctx, '#261d29', [
    [-6, -18],
    [6, -18],
    [11, -9],
    [8, 5],
    [0, 11],
    [-8, 5],
    [-11, -9],
  ]);
  keeperPlate(ctx, '#b8754f', [
    [-4, -15],
    [4, -15],
    [8, -8],
    [4, 3],
    [0, 7],
    [-4, 3],
    [-8, -8],
  ]);
  keeperPlate(ctx, '#f6b46e', [
    [-3, -12],
    [3, -12],
    [5, -7],
    [3, 1],
    [0, 4],
    [-3, 1],
    [-5, -7],
  ]);
  ctx.fillStyle = '#fff1c7';
  ctx.fillRect(-1, -10, 2, 10);
  ctx.restore();
  ctx.fillStyle = '#17141c';
  ctx.fillRect(-20, 26, 40, 3);
  ctx.fillStyle = '#e1b278';
  ctx.fillRect(-20, 26, Math.round(40 * clamp(e.hp / e.max, 0, 1)), 3);
  ctx.restore();
};

function drawKeeperBeam(ctx, length, width, active, warning, age) {
  if (active) {
    ctx.fillStyle = '#9f452a68';
    ctx.fillRect(0, -width, length, width * 2);
    ctx.fillStyle = '#e57e46';
    ctx.fillRect(0, -Math.ceil(width * 0.45), length, Math.ceil(width * 0.45) * 2);
    ctx.fillStyle = '#fff2c8';
    ctx.fillRect(0, -1, length, 2);
    for (let x = 18; x < length - 29; x += 36) {
      const offset = Math.round((age * 36 + x * 0.2) % 23);
      ctx.fillStyle = '#fff9e4';
      ctx.fillRect(x + offset, -2, 6, 2);
    }
  } else {
    ctx.globalAlpha *= 0.42 + warning * 0.46;
    ctx.fillStyle = '#c29863';
    for (let x = 0; x < length; x += 24) {
      ctx.fillRect(x, -1, Math.min(8, length - x), 2);
      if (x + 12 < length) {
        ctx.fillRect(x + 10, -5, 2, 3);
        ctx.fillRect(x + 10, 2, 2, 3);
      }
    }
  }
}

const keeperDrawHazard = drawLateHazard;
drawLateHazard = function (ctx, h) {
  const b = G.boss;
  if (!h.authored || b?.bossKey !== 'keeper' || h.ownerUid !== b.uid)
    return keeperDrawHazard(ctx, h);
  const active = h.phase === 'active',
    warning = clamp(1 - h.t / (h.delay || 0.8), 0, 1),
    age = save.motion ? 0 : h.age || 0,
    width = h.width || 9;
  ctx.save();
  if (G.world.sealed && G.world.exit) {
    const arena = G.world.exit;
    ctx.beginPath();
    ctx.rect(arena.x * TILE, arena.y * TILE, arena.w * TILE, arena.h * TILE);
    ctx.clip();
  }
  ctx.translate(h.x, h.y);
  if (h.type === 'annulus') {
    const r = h.radius || 20;
    ctx.strokeStyle = active ? '#bd604686' : '#a38761';
    ctx.lineWidth = active ? width * 2 : 1;
    ctx.globalAlpha = active ? 1 : 0.4 + warning * 0.4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();
    if (active) {
      ctx.strokeStyle = '#ffcd82';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = active ? '#ffe5b8' : '#b18859';
    for (let i = 0; i < 12; i++) {
      const a = (i * TAU) / 12 + age * 0.22;
      ctx.fillRect(Math.round(Math.cos(a) * r) - 2, Math.round(Math.sin(a) * r) - 2, 4, 4);
    }
  } else if (h.type === 'rotor' || h.type === 'sweep' || h.type === 'glyph') {
    const arms = h.type === 'rotor' ? h.arms || 2 : 1;
    for (let i = 0; i < arms; i++) {
      ctx.save();
      ctx.rotate(h.a + (i * TAU) / arms);
      drawKeeperBeam(ctx, h.len || 300, width, active, warning, age);
      ctx.restore();
    }
  } else if (h.type === 'beamSegment') {
    ctx.rotate(Math.atan2(h.y2 - h.y, h.x2 - h.x));
    const length = Math.hypot(h.x2 - h.x, h.y2 - h.y);
    ctx.fillStyle = active ? '#ffdc96' : '#9e805d';
    ctx.fillRect(-3, -3, 6, 6);
    drawKeeperBeam(ctx, length, width, active, warning, age);
  } else {
    ctx.restore();
    return keeperDrawHazard(ctx, h);
  }
  ctx.restore();
};

const keeperDefeatArt = new WeakMap();
const keeperFinishBoss = killBoss;
killBoss = function (b) {
  if (b.bossKey === 'keeper' && G.floor === 50 && G.run && !G.run.infinite && !isGuardianMode())
    keeperDefeatArt.set(G.world, { x: b.x, y: b.y, begin: G.tAll, angle: keeperBodyPose(b).ring });
  return keeperFinishBoss(b);
};

function drawKeeperArenaInset(ctx, released) {
  const { cx, cy, left, right, top, bottom } = arenaBounds(),
    rx = Math.min(cx - left, right - cx) - 17,
    ry = Math.min(cy - top, bottom - cy) - 17;
  if (rx < 48 || ry < 48) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#30252c';
  ctx.lineWidth = 1;
  keeperPlate(ctx, '#281d2578', [
    [0, -ry],
    [rx * 0.76, -ry * 0.72],
    [rx, 0],
    [rx * 0.76, ry * 0.72],
    [0, ry],
    [-rx * 0.76, ry * 0.72],
    [-rx, 0],
    [-rx * 0.76, -ry * 0.72],
  ]);
  ctx.stroke();
  ctx.strokeStyle = '#6f574153';
  ctx.lineWidth = 2;
  for (let n = 0; n < 2; n++) {
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * (0.67 + n * 0.05), ry * (0.58 + n * 0.05), 0, 0, TAU);
    ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i * TAU) / 7,
      x = Math.round(Math.cos(a) * rx * 0.84),
      y = Math.round(Math.sin(a) * ry * 0.8);
    ctx.strokeStyle = '#513f3e7c';
    ctx.beginPath();
    ctx.moveTo(x * 0.38, y * 0.38);
    ctx.lineTo(x * 0.8, y * 0.8);
    ctx.stroke();
    ctx.fillStyle = '#2b212c';
    ctx.fillRect(x - 8, y - 6, 16, 12);
    ctx.fillStyle = '#725344';
    ctx.fillRect(x - 7, y - 4, 14, 2);
    ctx.fillStyle = released ? '#d5a463' : '#5d4c47';
    ctx.fillRect(x - 3, y - 1, 6, 3);
    ctx.fillStyle = '#181620';
    ctx.fillRect(x - 6, y + 3, 12, 2);
  }
  ctx.restore();
}

function drawKeeperCooling(ctx, fall) {
  const seconds = save.motion ? 2 : Math.max(0, G.tAll - fall.begin),
    spread = smoothBoss(Math.min(1, seconds / 1.45));
  ctx.save();
  ctx.translate(Math.round(fall.x), Math.round(fall.y));
  ctx.fillStyle = '#160f18a0';
  ctx.beginPath();
  ctx.ellipse(0, 31, 40 + spread * 10, 15, 0, 0, TAU);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a = fall.angle + (i * TAU) / 8,
      distance = 22 + spread * (28 + (i % 3) * 8);
    ctx.save();
    ctx.rotate(a + spread * 0.06 * (i % 2 ? 1 : -1));
    ctx.translate(distance, spread * 7);
    keeperPlate(ctx, '#382832', [
      [-4, -9],
      [9, -5],
      [17, 0],
      [12, 8],
      [-5, 6],
      [-10, 0],
    ]);
    keeperPlate(ctx, '#795745', [
      [-4, -9],
      [9, -5],
      [17, 0],
      [10, 0],
      [2, -5],
      [-5, -5],
    ]);
    ctx.fillStyle = spread > 0.8 ? '#916342' : '#dfa363';
    ctx.fillRect(0, -2, 6, 2);
    ctx.restore();
  }
  ctx.globalAlpha = 0.75;
  ctx.scale(0.7, 0.7);
  drawKeeperFace(ctx, { fold: 1, core: -3, idle: [0] }, 0, false, false);
  ctx.restore();

  if (seconds >= 1.6) return;
  ctx.save();
  ctx.translate(fall.x, fall.y);
  for (let i = 0; i < 28; i++) {
    const a = (i * 2.39996) % TAU,
      v = 19 + (i % 9) * 9,
      x = Math.round(Math.cos(a) * seconds * v),
      y = Math.round(Math.sin(a) * seconds * v - seconds * 21);
    ctx.globalAlpha = (1 - seconds / 1.6) * 0.84;
    ctx.fillStyle = i % 3 ? '#f1a454' : '#ffeaca';
    ctx.fillRect(x, y, i % 6 ? 2 : 4, i % 6 ? 2 : 4);
  }
  ctx.restore();
}

const keeperDrawWorld = drawLateWorld;
drawLateWorld = function (ctx) {
  const heart = G.floor === 50 && G.world?.region === 'late' && !isGuardianMode(),
    fall = heart && keeperDefeatArt.get(G.world);
  if (heart) drawKeeperArenaInset(ctx, fall || G.world.lateCleared);
  keeperDrawWorld(ctx);
  if (fall && G.state !== 'ending') drawKeeperCooling(ctx, fall);
};
