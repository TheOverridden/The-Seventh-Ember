const crownDeathArt = new WeakMap();

function crownTime(t, begin, end) {
  return clamp((t - begin) / (end - begin), 0, 1);
}

function crownEase(u) {
  return u * u * (3 - 2 * u);
}

function crownShadow(c, x, y, rx, ry, alpha) {
  c.save();
  c.globalAlpha *= alpha;
  c.fillStyle = '#101018';
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, TAU);
  c.fill();
  c.restore();
}

function traceStone(c, points) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
}

function prepareTyrantRubble(b) {
  const sprite = document.createElement('canvas');
  sprite.width = 168;
  sprite.height = 160;
  const c = sprite.getContext('2d');
  c.translate(84, 96);
  drawTyrantArt(c, b);
  const left = [
    [-30, -93],
    [-26, -26],
    [-31, -19],
    [-26, -9],
    [-31, 3],
    [-27, 15],
    [-31, 36],
  ];
  const right = [
    [27, -93],
    [28, -24],
    [33, -15],
    [26, -5],
    [31, 7],
    [27, 24],
    [34, 36],
  ];
  const cross = [left[3], [-17, -14], [-12, -8], [-3, -14], [9, -10], [14, -15], right[2]];
  const throughLegs = [[-84, 36], left.at(-1), [-3, 33], [12, 38], right.at(-1), [84, 34]];
  const pieces = [
    {
      shape: [...throughLegs.slice(0, 3), [-3, 62], [-84, 62]],
      pivot: [-27, 44],
      land: [-41, 46],
      lift: 2,
      times: [0.16, 0.38],
      turn: -0.49,
      flatten: 0.93,
    },
    {
      shape: [...throughLegs.slice(2), [84, 62], [-3, 62]],
      pivot: [28, 44],
      land: [54, 49],
      lift: 2,
      times: [0.21, 0.43],
      turn: 0.48,
      flatten: 0.92,
    },
    {
      shape: [[-84, -93], ...left, [-84, 36]],
      pivot: [-41, -12],
      land: [-53, 37],
      lift: 4,
      times: [0.2, 0.59],
      turn: -1.37,
      flatten: 0.79,
    },
    {
      shape: [...right, [84, 34], [84, -93]],
      pivot: [43, -13],
      land: [49, 40],
      lift: 2,
      times: [0.27, 0.66],
      turn: 1.55,
      flatten: 0.76,
    },
    {
      shape: [
        left[0],
        ...right.slice(0, 2),
        ...cross.slice().reverse(),
        ...left.slice(1, 3).reverse(),
      ],
      pivot: [-1, -29],
      land: [22, 35],
      lift: 4,
      times: [0.34, 0.79],
      turn: 1.35,
      flatten: 0.63,
    },
    {
      shape: [
        ...cross,
        ...right.slice(3),
        ...throughLegs.slice(2, 4).reverse(),
        ...left.slice(4).reverse(),
      ],
      pivot: [0, 14],
      land: [-11, 34],
      lift: 1,
      times: [0.21, 0.55],
      turn: -0.32,
      flatten: 0.43,
    },
  ];
  return {
    sprite,
    pieces,
    seams: [left.slice(1), right.slice(1), cross, throughLegs.slice(1, -1)],
  };
}

function tyrantStoneDust(c, t, x, y, start, finish, range) {
  const u = crownTime(t, start, finish);
  if (u === 0 || u === 1) return;
  c.save();
  c.globalAlpha *= (1 - u) * 0.74;
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const dx = side * ((i % 6) + u * range * (0.48 + (i % 5) * 0.13));
    const dy = -Math.sin(Math.PI * u) * (4 + (i % 4) * 4);
    c.fillStyle = ['#b9947a', '#866652', '#51424a'][i % 3];
    c.fillRect(Math.round(x + dx), Math.round(y + dy), 2 + (i % 3), 2);
  }
  c.restore();
}

function drawTyrantChips(c, t, seams) {
  for (let i = 0; i < 24; i++) {
    const side = i % 2 ? 1 : -1;
    const at = 0.19 + (i % 11) * 0.038;
    if (t < at) continue;
    const path = seams[i % seams.length];
    const [sx, sy] = path[(i * 3 + 1) % path.length];
    const u = crownTime(t, at, at + 0.22 + (i % 3) * 0.036);
    const x = lerp(sx, side * (8 + ((i * 31) % 68)), u);
    const y = lerp(sy, 44 + ((i * 19) % 13), u * u) - Math.sin(Math.PI * u) * (3 + (i % 6));
    const w = 2 + (i % 5);
    const h = 2 + (i % 4);
    c.fillStyle = ['#3a3037', '#513c3a', '#6d5044'][i % 3];
    c.fillRect(Math.round(x), Math.round(y), w, h);
    c.fillStyle = ['#6d5260', '#916c54', '#c09371'][i % 3];
    c.fillRect(Math.round(x) + 1, Math.round(y) - 1, w - 1, 1);
  }
}

function drawTyrantFall(c, d, t) {
  let ruin = crownDeathArt.get(d);
  if (!ruin) {
    ruin = prepareTyrantRubble(d.boss);
    crownDeathArt.set(d, ruin);
  }
  const buckle = crownEase(crownTime(t, 0.05, 0.25));
  const lean = 0.06 * Math.sin(Math.PI * crownTime(t, 0.05, 0.51));
  const split = 1 - crownTime(t, 0.17, 0.39);
  crownShadow(c, 0, 48, 46 + buckle * 21, 11, 0.57);
  c.save();
  c.imageSmoothingEnabled = false;
  if (t < 0.16) c.drawImage(ruin.sprite, -84, -96);
  else {
    for (const { shape, pivot, land, times, lift, turn, flatten } of ruin.pieces) {
      const u = crownTime(t, ...times);
      const fall = u * u;
      const slide = crownEase(u);
      const recoil = Math.sin(Math.PI * crownTime(t, times[1], times[1] + 0.12));
      c.save();
      c.translate(
        Math.round(lerp(pivot[0] + (pivot[1] - 45) * lean, land[0], slide)),
        Math.round(
          lerp(pivot[1] + 4 * buckle, land[1], fall) - lift * Math.sin(Math.PI * u) - recoil * 1.5
        )
      );
      c.rotate(lean * (1 - u) + turn * slide);
      c.scale(1 - slide * 0.04, lerp(1, flatten, slide));
      c.translate(-pivot[0], -pivot[1]);
      traceStone(c, shape);
      c.closePath();
      c.clip();
      c.drawImage(ruin.sprite, -84, -96);
      c.restore();
    }
  }
  c.restore();
  for (const [i, seam] of ruin.seams.entries()) {
    const extend = crownTime(t, 0.045 + i * 0.021, 0.16 + i * 0.023);
    if (extend === 0 || split === 0) continue;
    const tip = Math.round(extend * (seam.length - 1));
    c.save();
    c.globalAlpha *= split;
    traceStone(c, seam.slice(0, 2 + tip));
    c.lineWidth = 3.5;
    c.strokeStyle = '#151218';
    c.stroke();
    c.translate(1, -1);
    traceStone(c, seam.slice(0, 2 + tip));
    c.lineWidth = 1.3;
    c.strokeStyle = '#c09272';
    c.stroke();
    c.restore();
  }
  drawTyrantChips(c, t, ruin.seams);
  tyrantStoneDust(c, t, -42, 47, 0.35, 0.58, 23);
  tyrantStoneDust(c, t, -9, 49, 0.54, 0.84, 49);
  tyrantStoneDust(c, t, 43, 51, 0.65, 0.92, 29);
  tyrantStoneDust(c, t, 21, 44, 0.78, 0.98, 27);
}

function drawKeeperFall(c, d, t) {
  const b = d.boss;
  let start = crownDeathArt.get(d);
  if (!start) {
    start = keeperBodyPose(b);
    crownDeathArt.set(d, start);
  }
  const prime = crownEase(crownTime(t, 0.04, 0.32)),
    iris = crownEase(crownTime(t, 0.26, 0.64));
  const latch = crownEase(crownTime(t, 0.61, 0.83)),
    live = Math.sin(Math.PI * crownTime(t, 0.6, 0.94));
  const phase = b.bs?.phase || 0,
    angle = d.exitAngle || 0;
  const p = {
    ...start,
    idle: [
      start.idle[0] + iris * 16,
      lerp(start.idle[1], 0.31, iris),
      lerp(start.idle[2], 0, latch),
    ],
    ring: lerp(start.ring, angle + TAU * 0.125, prime) + iris * 0.7,
    fold: lerp(start.fold, 0.13, iris),
    core: lerp(start.core, 0, latch),
  };
  const collapse = crownEase(crownTime(t, .43, .88));
  const y = 29 * collapse;
  c.save();
  c.translate(0, Math.round(y));
  c.rotate(-.21 * collapse);
  c.scale(1 + collapse * .08, 1 - collapse * .55);
  const rx = 46 + phase * 3 + iris * 20,
    ry = 46 + phase * 3 - iris * 10;
  crownShadow(c, 0, 29, 44 + iris * 14, 11, 0.53);
  c.strokeStyle = '#271e25';
  c.lineWidth = 6;
  c.beginPath();
  c.ellipse(0, 0, rx, ry, 0, 0, TAU);
  c.stroke();
  for (let i = 0; i < 8; i++) {
    const a = p.ring + (i * Math.PI) / 4;
    c.strokeStyle = i % 2 ? '#795548' : '#c59668';
    c.lineWidth = i % 2 ? 1.5 : 2.5;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, a, a + 0.43);
    c.stroke();
  }
  for (let i = 0; i < 8; i++) {
    c.save();
    c.scale(1, 1 - 0.34 * iris);
    drawKeeperVane(c, p, phase, i);
    c.restore();
  }
  if (iris < 1) {
    c.save();
    c.beginPath();
    c.rect(-37, -41, 74, (1 - iris) * 82);
    c.clip();
    drawKeeperFace(c, p, phase, !!b.bs?.exposed, false);
    c.restore();
  }
  if (iris) {
    c.save();
    c.rotate(angle);
    for (let i = 0; i < 3; i++) {
      const r = 7 + iris * (5 + i * 7);
      c.strokeStyle = ['#ffe2a7', '#d69157', '#936045'][i];
      c.lineWidth = i === 0 ? 2 : 1;
      c.strokeRect(-r, -r * 0.57, r * 2, r * 1.14);
    }
    c.fillStyle = live > 0.1 ? '#fff3c2' : '#d8a06c';
    c.fillRect(-4, -4, 8, 8);
    if (latch) {
      c.strokeStyle = '#e6a265';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(12, 0);
      c.lineTo(54 * latch + 12, 0);
      c.lineTo(84 * latch, 10 * latch);
      c.stroke();
      c.fillStyle = '#f4c784';
      c.fillRect(84 * latch - 2, 10 * latch - 2, 4, 4);
    }
    c.restore();
  }
  c.restore();
  const drop = crownEase(crownTime(t, .71, 1));
  if (drop) {
    const x = Math.round(Math.cos(angle) * 74 * drop);
    const height = Math.round(32 - 27 * Math.sin(drop * Math.PI));
    crownShadow(c, x, 37, 8, 3, .58);
    c.fillStyle = "#965831";
    c.fillRect(x - 6, height + 1, 12, 6);
    c.fillStyle = "#ecc188";
    c.fillRect(x - 4, height, 8, 4);
    c.fillStyle = "#fff4c2";
    c.fillRect(x - 2, height - 2, 4, 5);
  }
}

function drawUncountedFall(c, d, t) {
  const b = d.boss;
  let frame = crownDeathArt.get(d);
  if (frame === undefined) {
    frame = unrecordedBodyFrame(b);
    crownDeathArt.set(d, frame);
  }
  const look = crownEase(crownTime(t, 0.04, 0.28));
  const close = crownEase(crownTime(t, 0.35, 0.66));
  const pose = UNRECORDED_MASK_FRAMES[frame].map((v, i) =>
    lerp(lerp(v, UNRECORDED_MASK_FRAMES[5][i], look), UNRECORDED_MASK_FRAMES[0][i], close)
  );
  const open = crownEase(crownTime(t, 0.08, 0.37));
  const pass = crownEase(crownTime(t, 0.32, 0.8));
  const seal = crownEase(crownTime(t, 0.77, 0.98));
  const x = 77,
    y = -15;
  const edges = open * (1 - seal);
  if (edges) {
    const h = 58 * edges,
      w = 34 * edges;
    c.fillStyle = '#161323';
    c.strokeStyle = '#9d81aa';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y - h);
    c.lineTo(x + w, y - 15);
    c.lineTo(x + w * 0.72, y + h * 0.68);
    c.lineTo(x, y + h);
    c.lineTo(x - w * 0.72, y + h * 0.68);
    c.lineTo(x - w, y - 15);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = '#6aa5ac';
    c.beginPath();
    c.moveTo(x - 6, y - 0.8 * h);
    c.lineTo(x - w * 0.64, y - 15);
    c.lineTo(x - w * 0.46, y + h * 0.47);
    c.stroke();
  }
  if (pass < 1) {
    c.save();
    c.beginPath();
    c.rect(-153, -160, 223 + edges * 18, 320);
    c.clip();
    c.translate(
      Math.round(pass * 129),
      Math.round(pass * y - 8 * Math.sin(look * Math.PI) * (1 - pass))
    );
    c.rotate(0.24 * look + 0.1 * pass);
    c.scale(1 - pass * 0.39, 1 - pass * 0.34);
    drawUnrecordedBodyParts(c, b, frame, pose, save.motion ? 0 : (d.time || 0) + t * 0.86);
    c.restore();
  }
  if (edges) {
    c.strokeStyle = '#c4a2c8';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, y - 58 * edges);
    c.lineTo(x + 34 * edges, y - 15);
    c.lineTo(x + 24 * edges, y + 39 * edges);
    c.lineTo(x, y + 58 * edges);
    c.stroke();
    c.fillStyle = '#e3d2d2';
    c.fillRect(x - 1, y - 58 * edges, 3, 3);
    const curl = crownEase(crownTime(t, 0.69, 0.99));
    for (let i = 0; i < 5; i++) {
      const strand = (i - 2) * 5 * edges,
        a = (i - 2) * 0.08 + curl * 0.68;
      const py = y - 20 * edges + i * 9 * edges;
      c.strokeStyle = i % 2 ? '#68567b' : '#b291c1';
      c.lineWidth = i === 2 ? 2 : 1;
      c.beginPath();
      c.moveTo(x - strand, py);
      c.lineTo(x + Math.cos(a) * 26 * edges, py + Math.sin(a) * 16 * edges);
      c.stroke();
    }
  }
}

function prepareCrucibleDeath(d) {
  const b = d.boss,
    clock = save.motion ? 0 : b.crucible.step;
  const bob = save.motion ? 0 : Math.sin(clock * 3.2) * 2;
  const exposed = hearthGuardianExposed(b);
  return {
    pose: d.cruciblePose || hearthGuardianPose(b, clock, exposed, bob),
    bob,
    phase: b.phase,
    opening: exposed ? 4 : 0,
    heat: Math.floor(clock * 7) % 4,
  };
}
function drawCrucibleFall(c, art, t) {
  const plant = crownEase(crownTime(t, 0.11, 0.28));
  const cool = crownEase(crownTime(t, 0.79, 0.99));
  const from = art.pose;
  const contacts = [0.48, 0.64, 0.77];
  const bx = lerp(from.bodyX, 0, plant);
  const by = lerp(from.bodyY + art.bob, 0, plant);
  crownShadow(c, 0, 39, 57, 8, 0.5);
  for (const side of [-1, 1]) {
    const base = side * (44 + plant * 9),
      knee = side * (34 + plant * 6);
    hearthGuardianLink(c, side * 20 + bx, by + 6, knee, 14, '#424334', 12);
    hearthGuardianLink(c, knee, 14, base, 34, '#647658', 10);
    hearthGuardianLink(c, knee, 14, base, 34, '#a3a074', 3);
    c.fillStyle = '#2a302a';
    c.fillRect(base - 14, 31, 29, 12);
    c.fillStyle = '#b3aa7b';
    c.fillRect(base - 13, 32, 26, 3);
  }
  c.save();
  c.translate(Math.round(bx), Math.round(by));
  const open = Math.round(lerp(art.opening, 4, plant) * (1 - cool));
  c.drawImage(crucibleBodyFrame(art.phase, open, art.heat), -57, -117);
  c.restore();
  for (let i = 0; i < from.satellites.length; i++) {
    const p = from.satellites[i],
      side = i % 2 ? 1 : -1;
    const grip = crownEase(crownTime(t, 0.06 + i * 0.03, 0.34 + i * 0.03));
    const hits = contacts.slice(i % 2, i % 2 ? 2 : 3).filter((_, j) => j % 2 === 0);
    let raise = 0,
      thrust = 0;
    for (const at of hits) {
      const wind = crownTime(t, at - 0.13, at - 0.035) * (1 - crownTime(t, at - 0.035, at + 0.003));
      const fall = crownTime(t, at - 0.055, at) * (1 - crownTime(t, at, at + 0.055));
      raise = Math.max(raise, wind);
      thrust = Math.max(thrust, fall);
    }
    const x = lerp(p.x, side * (58 - 34 * thrust), grip);
    const y = lerp(p.y, 19 - 40 * raise + 21 * thrust, grip);
    const rotation =
      p.rotation +
      hearthGuardianAngle(side * (-0.25 + 1.04 * raise - 0.51 * thrust), p.rotation) * grip;
    hearthGuardianLink(c, bx + side * 29, by - 15, side * 49, by - 6 + thrust * 19, '#797855', 5);
    hearthGuardianLink(c, side * 49, by - 6 + thrust * 19, x, y, '#a19160', 4);
    hearthGuardianHammer(c, x, y, rotation, raise > 0.3, HEARTH_CRUCIBLE_PALETTE);
  }
}

function drawGuardianDeathCrown(c, d, t) {
  if (d.id === 'tyrant') drawTyrantFall(c, d, t);
  else if (d.id === 'keeper') drawKeeperFall(c, d, t);
  else if (d.id === 'uncounted') drawUncountedFall(c, d, t);
  else if (d.id === 'trialGuardian') {
    let art = crownDeathArt.get(d);
    if (!art) {
      art = prepareCrucibleDeath(d);
      crownDeathArt.set(d, art);
    }
    drawCrucibleFall(c, art, t);
  } else return false;
  return true;
}
