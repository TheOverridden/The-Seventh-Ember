const crownDeathArt = new WeakMap();

function crownTime(t, begin, end) {
  return Math.max(0, Math.min(1, (t - begin) / (end - begin)));
}

function crownEase(u) {
  return u * u * (3 - 2 * u);
}

function crownSurface(draw, density = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = Math.round(224 * density);
  const c = canvas.getContext('2d');
  c.translate(canvas.width / 2, canvas.height / 2);
  c.scale(density, density);
  draw(c);
  return canvas;
}

function crownMask(c, points) {
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
}

function crownCut(image, polygons) {
  const pieces = polygons.map((points) =>
    crownSurface((c) => {
      crownMask(c, points);
      c.clip();
      c.drawImage(image, -112, -112, 224, 224);
    })
  );
  const rest = crownSurface((c) => {
    c.drawImage(image, -112, -112, 224, 224);
    c.globalCompositeOperation = 'destination-out';
    for (const points of polygons) {
      crownMask(c, points);
      c.fill();
    }
  });
  return { rest, pieces };
}

function crownPart(c, image, px, py, dx, dy, angle = 0, height = 1) {
  c.save();
  c.translate(Math.round(px + dx), Math.round(py + dy));
  c.rotate(angle);
  c.scale(1, height);
  c.drawImage(image, -112 - px, -112 - py, 224, 224);
  c.restore();
}

function crownShadow(c, x, y, rx, ry, alpha) {
  c.save();
  c.globalAlpha *= alpha;
  c.fillStyle = '#100e17';
  c.beginPath();
  c.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function crownImpact(c, x, y, t, width) {
  if (t <= 0 || t >= 1) return;
  c.save();
  c.globalAlpha *= (1 - t) * 0.88;
  for (let i = 0; i < 12; i++) {
    const side = i % 2 ? 1 : -1;
    const dx = side * (3 + (i % 6) * 2 + t * (width + (i % 5) * 5));
    const dy = -(5 + (i % 4) * 4) * 4 * t * (1 - t);
    c.fillStyle = i % 3 ? '#b39068' : '#f3cd8a';
    c.fillRect(Math.round(x + dx), Math.round(y + dy), i % 4 ? 3 : 5, 2);
  }
  c.restore();
}

function prepareTyrantDeath(b) {
  const image = crownSurface((c) => drawTyrantArt(c, b), 0.7);
  const left = [
    [-90, -51],
    [-35, -51],
    [-35, -16],
    [-31, -10],
    [-34, 18],
    [-34, 36],
    [-90, 36],
  ];
  const crown = [
    [-34, -89],
    [35, -89],
    [35, -53],
    [20, -53],
    [20, -33],
    [13, -27],
    [-14, -27],
    [-20, -33],
    [-20, -53],
    [-34, -53],
  ];
  return crownCut(image, [
    left,
    left.map(([x, y]) => [-x, y]),
    crown,
    [
      [-88, 36],
      [0, 36],
      [0, 80],
      [-88, 80],
    ],
    [
      [0, 36],
      [88, 36],
      [88, 80],
      [0, 80],
    ],
  ]);
}

function drawTyrantFall(c, art, t) {
  const buckle = crownEase(crownTime(t, 0.08, 0.39));
  const slam = crownTime(t, 0.25, 0.5);
  const settle = crownTime(t, 0.5, 0.68);
  const drop = slam * slam * 21 - 4.5 * Math.sin(settle * Math.PI);
  crownShadow(c, 0, 48, 45 + 18 * buckle, 9, 0.54);
  c.save();
  c.globalAlpha *= 1 - 0.25 * crownEase(crownTime(t, 0.52, 0.76));
  for (let j = 0; j < 2; j++) {
    const side = 2 * j - 1;
    crownPart(c, art.pieces[3 + j], side * 29, 46, side * 9 * buckle, 0, side * 0.24 * buckle);
  }
  crownPart(c, art.rest, 0, 28, 3 * buckle, drop, 0.12 * buckle, 1 - buckle * 0.32);
  for (let j = 0; j < 2; j++) {
    const side = 2 * j - 1;
    const u = crownEase(crownTime(t, 0.1 + j * 0.1, 0.45 + j * 0.1));
    crownPart(c, art.pieces[j], side * 43, 29, side * 10 * u, 11 * u, side * 1.17 * u);
  }
  c.restore();
  const fly = crownTime(t, 0.16, 0.69);
  const bounce = crownTime(t, 0.69, 0.83);
  const x = fly * 61 + bounce * 9;
  const y = 94 * fly - 61 * (4 * fly * (1 - fly)) - 9 * Math.sin(bounce * Math.PI);
  c.save();
  c.globalAlpha *= 1 - 0.28 * crownEase(crownTime(t, 0.72, 0.88));
  crownPart(c, art.pieces[2], 0, -47, x, y, -fly * 1.72 + bounce * 0.25);
  c.restore();
  crownImpact(c, 4, 46, crownTime(t, 0.5, 0.79), 34);
  crownImpact(c, 62, 51, crownTime(t, 0.69, 0.91), 13);
}

function prepareKeeperDeath(b) {
  const pose = keeperBodyPose(b);
  const phase = b.bs?.phase || 0;
  const vanes = Array.from({ length: 8 }, (_, i) =>
    crownSurface((c) => drawKeeperVane(c, pose, phase, i), 0.82)
  );
  const face = crownSurface((c) => drawKeeperFace(c, pose, phase, !!b.bs?.exposed, false), 0.82);
  return { pose, phase, vanes, face };
}

function drawKeeperFall(c, art, t) {
  const ring = art.pose.ring;
  const outer = 48 + art.phase * 4 - art.pose.fold * 12;
  const unlock = crownEase(crownTime(t, 0.02, 0.43));
  crownShadow(c, 0, 30, 48 + 11 * unlock, 13, 0.5 * (1 - crownTime(t, 0.8, 1)));
  c.save();
  c.globalAlpha *= 1 - crownTime(t, 0.16, 0.48);
  c.rotate(-ring * 0.48 + unlock * 0.16);
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8 + unlock * (i % 2 ? 0.04 : -0.04);
    c.strokeStyle = i % 4 ? '#775746' : '#d3a46b';
    c.lineWidth = i % 4 ? 2 : 3;
    c.beginPath();
    c.arc(0, 0, outer + unlock * 6, a, a + 0.37 - unlock * 0.23);
    c.stroke();
  }
  c.restore();
  for (let i = 0; i < 8; i++) {
    const rotate = crownEase(crownTime(t, 0.03, 0.54));
    const a = ring + (i * Math.PI) / 4 + rotate * 0.55;
    const delay = ((i * 3) % 8) * 0.026;
    const p = crownTime(t, 0.08 + delay, 0.51 + delay);
    const s = crownEase(p);
    const original = ring + (i * Math.PI) / 4;
    const px = Math.cos(original) * 42,
      py = Math.sin(original) * 42;
    const dx = Math.cos(a) * (42 + 42 * s) - px;
    const dy = Math.sin(a) * (42 - s * 19) + s * 19 - py;
    c.save();
    c.globalAlpha *= 1 - crownEase(crownTime(t, 0.71 + delay / 2, 0.97));
    crownPart(c, art.vanes[i], px, py, dx, dy, (i % 2 ? 1 : -1) * 0.68 * s, 1 - 0.6 * s);
    c.restore();
  }
  const open = crownEase(crownTime(t, 0.21, 0.59));
  const fall = crownTime(t, 0.37, 0.65);
  c.save();
  c.globalAlpha *= 1 - crownEase(crownTime(t, 0.69, 0.94));
  const half = art.face.width / 2;
  for (const side of [-1, 1]) {
    c.save();
    c.translate(side * 13 * open, 31 * fall * fall);
    c.rotate(side * 0.39 * open);
    c.scale(1, 1 - 0.52 * fall);
    c.drawImage(
      art.face,
      side < 0 ? 0 : half,
      0,
      half,
      art.face.height,
      side < 0 ? -112 : 0,
      -112,
      112,
      224
    );
    c.restore();
  }
  c.restore();
  for (let i = 0; i < 6; i++) {
    const u = crownTime(t, 0.26 + i * 0.045, 0.8 + i * 0.035);
    if (u <= 0 || u >= 1) continue;
    const lane = (i % 2 ? 1 : -1) * (14 + Math.floor(i / 2) * 10);
    const x = Math.round(lane * Math.sin(Math.PI * u * 0.84) + u * (i - 2.5) * 4);
    const y = Math.round(3 - u * (77 + (i % 3) * 9));
    c.save();
    c.globalAlpha *= Math.min(1, u * 10, (1 - u) * 7);
    c.fillStyle = '#ac5f3d';
    c.fillRect(x - 3, y - 1, 7, 4);
    c.fillStyle = '#efae60';
    c.fillRect(x - 2, y - 4, 5, 7);
    c.fillRect(x, y - 7, 2, 5);
    c.fillStyle = '#fff1b3';
    c.fillRect(x, y - 2, 2, 4);
    c.fillStyle = '#d28c55';
    c.fillRect(x - Math.sign(lane) * 2, y + 8, 2, 3);
    c.restore();
  }
}

function prepareUncountedDeath(b) {
  const frame = unrecordedBodyFrame(b);
  const [gap, brow, leftTilt, rightTilt, jaw] = UNRECORDED_MASK_FRAMES[frame];
  const image = crownSurface((c) => drawUnrecordedBodyParts(c, b, frame), 0.7);
  const cheek = [
    [1, -25],
    [20, -21],
    [17, 20],
    [3, 14],
    [-3, -16],
  ];
  const masks = [
    [
      [-22, -18 + brow],
      [0, -38 + brow],
      [22, -18 + brow],
      [14, -7 + brow],
      [-14, -7 + brow],
    ],
    ...[-1, 1].map((side) => {
      const a = side < 0 ? leftTilt : rightTilt;
      return cheek.map(([x, y]) => [
        side * (8 + gap) + Math.cos(a) * x * side - Math.sin(a) * y,
        Math.sin(a) * x * side + Math.cos(a) * y,
      ]);
    }),
    [
      [-19, 12 + jaw],
      [-23, 26 + jaw],
      [0, 42 + jaw],
      [23, 26 + jaw],
      [19, 12 + jaw],
      [0, 19 + jaw],
    ],
  ];
  return {
    image,
    masks: crownCut(image, masks).pieces,
    axis: b.bs.counterweight?.axis,
    clock: save.motion ? 0 : G.tAll,
  };
}

function drawUncountedFall(c, art, t) {
  const part = crownEase(crownTime(t, 0.05, 0.44));
  const drawIn = crownEase(crownTime(t, 0.45, 0.83));
  c.save();
  c.globalAlpha *= crownTime(t, 0.025, 0.13) * (1 - crownTime(t, 0.7, 0.9));
  for (let i = 0; i < 3; i++) {
    const a = (art.axis !== undefined ? art.axis : art.clock * (i % 2 ? -0.55 : 0.42)) + i * 2.1;
    c.save();
    c.rotate(a + (i % 2 ? 1 : -1) * (part * 0.36 + drawIn * 1.28));
    const r = (48 + i * 11) * (1 + part * 0.17) * (1 - 0.97 * drawIn);
    const h = (19 + i * 7) * (1 - part * 0.82) * (1 - drawIn * 0.8);
    c.strokeStyle = i === 2 ? '#d9a9e0' : i ? '#548f9a' : '#8ad6ce';
    c.lineWidth = i === 2 ? 2.2 : 1.5;
    const start = i * 0.95 + part * 0.7;
    c.beginPath();
    c.ellipse(0, 0, r, h, 0, start, start + 6.27 * (1 - drawIn * 0.72));
    c.stroke();
    for (let j = 0; j < 3; j++) {
      const q = start + (j * Math.PI * 2) / 3;
      c.fillStyle = j === i ? '#e6dcb9' : '#8acac8';
      c.fillRect(Math.round(Math.cos(q) * r) - 2, Math.round(Math.sin(q) * h) - 2, 4, 4);
    }
    c.restore();
  }
  c.restore();
  const pivots = [
    [0, -22],
    [-20, -4],
    [20, -4],
    [0, 29],
  ];
  for (let i = 0; i < 4; i++) {
    const [x, y] = pivots[i];
    const u = crownEase(crownTime(t, 0.06 + i * 0.026, 0.47 + i * 0.015));
    const end = crownEase(crownTime(t, 0.5 + i * 0.02, 0.79 + i * 0.018));
    c.save();
    c.globalAlpha *= crownTime(t, 0.025, 0.13) * (1 - end);
    c.scale(1 - end * 0.82, 1 - end * 0.82);
    crownPart(
      c,
      art.masks[i],
      x,
      y,
      x * 1.03 * u,
      y * 0.7 * u,
      (i % 2 ? 1 : -1) * u * 0.4 + end * 0.35
    );
    c.restore();
  }
  c.save();
  c.globalAlpha *= 1 - crownTime(t, 0.025, 0.13);
  c.drawImage(art.image, -112, -112, 224, 224);
  c.restore();
  const pinch = Math.sin(crownTime(t, 0.62, 0.91) * Math.PI);
  const glow = crownTime(t, 0.045, 0.17) * (1 - crownTime(t, 0.9, 1));
  c.save();
  c.globalAlpha *= glow;
  c.fillStyle = '#6597a5';
  c.fillRect(-2, -7 - pinch * 4, 4, 14 + pinch * 8);
  c.fillStyle = '#deb9e3';
  c.fillRect(-5 - pinch * 14, -1, 10 + pinch * 28, 2);
  c.fillStyle = '#edf8df';
  c.fillRect(-2, -2, 4, 4);
  c.restore();
}

function prepareCrucibleDeath(d) {
  const b = d.boss,
    clock = save.motion ? 0 : b.crucible.step;
  const bob = save.motion ? 0 : Math.sin(clock * 3.2) * 2;
  const exposed = hearthGuardianExposed(b);
  const pose = d.cruciblePose || hearthGuardianPose(b, clock, exposed, bob);
  return {
    pose,
    bob,
    phase: b.phase,
    heat: Math.floor(clock * 7) % 4,
    opening: exposed
      ? Math.round(
          4 * (b.crucible.mode === 'recover' ? smoothBoss(clamp(b.crucible.t / 0.22, 0, 1)) : 1)
        )
      : 0,
  };
}

function drawCrucibleFall(c, art, t) {
  const fold = crownEase(crownTime(t, 0.15, 0.52));
  const quenched = crownEase(crownTime(t, 0.59, 0.85));
  const dismount = crownEase(crownTime(t, 0.29, 0.61));
  const bx = art.pose.bodyX + 8 * dismount,
    by = art.pose.bodyY + art.bob + 25 * dismount;
  c.save();
  c.globalAlpha *= 1 - 0.22 * crownEase(crownTime(t, 0.8, 1));
  crownShadow(c, 0, 39, 54, 8, 0.55);
  for (const side of [-1, 1]) {
    const knee = side * (39 + fold * 9);
    hearthGuardianLink(c, side * 23, -4 + 20 * fold, knee, 9 + 17 * fold, '#19231f', 14);
    hearthGuardianLink(c, knee, 9 + 17 * fold, side * 49, 31, '#19231f', 12);
    hearthGuardianLink(c, side * 23, -4 + 20 * fold, knee, 9 + 17 * fold, '#899367', 7);
    hearthGuardianLink(c, knee, 9 + 17 * fold, side * 49, 31, '#65765a', 7);
    c.fillStyle = '#b2a574';
    c.fillRect(knee - 5, 5 + 17 * fold, 10, 3);
    c.fillStyle = '#243329';
    c.fillRect(side * 49 - 15, 30, 31, 12);
    c.fillStyle = '#839071';
    c.fillRect(side * 49 - 13, 31, 26, 7);
    c.fillStyle = '#d1b783';
    c.fillRect(side * 49 - 12, 31, 24, 2);
  }
  const hammers = art.pose.satellites;
  function hammer(i) {
    const p = hammers[i],
      side = p.x < 0 ? -1 : 1;
    const u = crownTime(t, 0.055 + i * 0.088, 0.38 + i * 0.088);
    const impact = crownTime(t, 0.38 + i * 0.088, 0.58 + i * 0.088);
    const clock = crownTime(t, 0.3, 0.82) * 3;
    const strike =
      (i % 2 ? Math.max(0, 1 - Math.abs(clock - 1.9)) : Math.max(0, 1 - Math.abs(clock - 1))) ** 2;
    const x = p.x + (side * 49 - p.x) * u - side * strike * 36;
    const y =
      p.y + (Math.max(31, p.y + 6) - p.y) * u * u - 28 * strike + 8 * Math.sin(impact * Math.PI);
    if (u < 0.7) {
      c.save();
      c.globalAlpha *= 1 - crownTime(u, 0.3, 0.7);
      const kx = (p.x * 0.3 + x) / 2,
        ky = (p.y * 0.45 - 25 + y) / 2 + 17 * u;
      hearthGuardianLink(c, p.x * 0.3, p.y * 0.45 - 25, kx, ky, '#81734e', 4);
      hearthGuardianLink(c, kx, ky, x, y, '#81734e', 4);
      c.restore();
    }
    const landing = side < 0 ? -Math.PI + 0.14 : -0.14;
    const rotation = p.rotation + hearthGuardianAngle(landing, p.rotation) * crownEase(u);
    hearthGuardianHammer(c, x, y, rotation, p.raised && u < 0.55, HEARTH_CRUCIBLE_PALETTE);
    crownImpact(c, x, y + 9, impact, 12);
  }
  for (let i = 0; i < hammers.length; i++) if (Math.sin(hammers[i].a) < 0) hammer(i);
  c.save();
  c.translate(Math.round(bx), Math.round(by));
  c.rotate(dismount * 0.2);
  c.scale(1, 1 - dismount * 0.26);
  const open = Math.round(art.opening + (4 - art.opening) * fold - 4 * quenched);
  c.drawImage(crucibleBodyFrame(art.phase, open, art.heat), -57, -117);
  c.restore();
  for (let i = 0; i < hammers.length; i++) if (Math.sin(hammers[i].a) >= 0) hammer(i);
  const pour = crownTime(t, 0.3, 0.54) * (1 - crownTime(t, 0.62, 0.79));
  if (pour > 0) {
    c.fillStyle = '#be653b';
    for (let i = 0; i < 10; i++) {
      const x = Math.round(bx + 6 + i * 0.9),
        y = Math.round(by - 19 + i * 5);
      c.fillRect(x, y, Math.max(1, Math.round(5 * pour)), Math.max(1, Math.round(6 * pour)));
    }
    c.fillStyle = '#ffe2a2';
    c.fillRect(
      Math.round(bx + 7),
      Math.round(by - 19),
      Math.max(1, Math.round(2 * pour)),
      10 * pour
    );
  }
  const pool = crownEase(crownTime(t, 0.41, 0.68));
  if (pool) {
    const px = Math.round(bx + 13),
      py = 45;
    c.fillStyle = quenched > 0.85 ? '#704934' : '#ae633d';
    c.fillRect(px - pool * 12, py - 1, pool * 32, 4);
    c.fillRect(px - pool * 5, py + 3, pool * 20, 2);
    c.fillStyle = quenched > 0.8 ? '#a87548' : '#f5b667';
    c.fillRect(px - pool * 7, py, pool * 20, 2);
  }
  c.restore();
}

function drawGuardianDeathCrown(c, d, t) {
  const id = d.id;
  if (
    id !== 'tyrant' &&
    id !== 'keeper' &&
    id !== 'uncounted' &&
    id !== 'trialGuardian' &&
    id !== 'crucible'
  )
    return false;
  let art = crownDeathArt.get(d);
  if (!art) {
    if (id === 'tyrant') art = prepareTyrantDeath(d.boss);
    else if (id === 'keeper') art = prepareKeeperDeath(d.boss);
    else if (id === 'uncounted') art = prepareUncountedDeath(d.boss);
    else art = prepareCrucibleDeath(d);
    crownDeathArt.set(d, art);
  }
  c.save();
  c.imageSmoothingEnabled = false;
  if (id === 'tyrant') drawTyrantFall(c, art, t);
  else if (id === 'keeper') drawKeeperFall(c, art, t);
  else if (id === 'uncounted') drawUncountedFall(c, art, t);
  else drawCrucibleFall(c, art, t);
  c.restore();
  return true;
}
