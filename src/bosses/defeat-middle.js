var { captureGuardianDeathMiddle, drawGuardianDeathMiddle } = (() => {
  const density = 0.7;
  const half = 105;
  const states = new WeakMap();
  let surface;

  function sheet() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = half * 2;
    return canvas;
  }

  function painter(canvas) {
    const c = canvas.getContext('2d');
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.setTransform(density, 0, 0, density, half, half);
    c.imageSmoothingEnabled = false;
    return c;
  }

  function stamp(c, image) {
    c.drawImage(
      image,
      -half / density,
      -half / density,
      image.width / density,
      image.height / density
    );
  }

  function progress(t, start, end) {
    return Math.min(1, Math.max(0, (t - start) / (end - start)));
  }

  function ease(t, start, end) {
    const u = progress(t, start, end);
    return u * u * (3 - 2 * u);
  }

  function ellipse(c, x, y, rx, ry, color) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fill();
  }

  function star(c, x, y, size, color) {
    if (size < 1) return;
    c.fillStyle = color;
    c.fillRect(Math.round(x - size), Math.round(y), Math.round(size * 2 + 1), 1.5);
    c.fillRect(Math.round(x), Math.round(y - size), 1.5, Math.round(size * 2 + 1));
  }

  function focusedLens(initial, u) {
    return {
      ...initial,
      ring: initial.ring.map(
        (a, i) => a + Math.atan2(Math.sin((i - 1) * 0.56 - a), Math.cos((i - 1) * 0.56 - a)) * u
      ),
      tilt: initial.tilt.map((h, i) => h + (6 + i * 1.6 - h) * u),
      plates: initial.plates * (1 - u),
      iris: initial.iris + (2 - initial.iris) * u,
      focus: initial.focus * (1 - u),
      recoil: initial.recoil * (1 - u),
      open: initial.open * (1 - u),
    };
  }

  function breakGlass(b, pose) {
    const image = sheet();
    const c = painter(image);
    astronomerBodyParts(c, b, pose);
    const pieces = [];
    const count = 10;
    for (let i = 0; i < count; i++) {
      const edge = (n) =>
        (n * Math.PI * 2) / count + 0.18 + Math.sin(((n * Math.PI * 2) / count) * 3) * 0.13;
      const a = edge(i),
        z = edge(i + 1),
        angle = (a + z) / 2;
      const part = sheet();
      const ink = painter(part);
      ink.beginPath();
      ink.moveTo(1, 0);
      ink.lineTo(Math.cos(a + 0.09) * 18, Math.sin(a + 0.09) * 18);
      ink.lineTo(Math.cos(a) * 107, Math.sin(a) * 107);
      ink.lineTo(Math.cos(z) * 107, Math.sin(z) * 107);
      ink.lineTo(Math.cos(z + 0.09) * 18, Math.sin(z + 0.09) * 18);
      ink.closePath();
      ink.clip();
      stamp(ink, image);
      pieces.push({ part, angle, x: Math.cos(angle) * 27, y: Math.sin(angle) * 16 });
    }
    return pieces;
  }

  function astronomer(c, s, b, t) {
    const align = ease(t, 0, 0.32);
    const motion = save.motion ? 0.58 : 1;
    if (t < 0.32) {
      astronomerBodyParts(c, b, focusedLens(s.pose, align));
    } else {
      if (!s.glass) s.glass = breakGlass(b, focusedLens(s.pose, 1));
      s.glass.forEach(({ part, angle, x, y }, i) => {
        const fall = progress(t, 0.32, 0.71 + (i % 3) * 0.035);
        const flight = Math.sin(fall * Math.PI);
        const skid = ease(t, 0.32, 0.84);
        const lift = 52 + ((i * 7) % 43);
        const dx = Math.cos(angle) * (23 + (i % 4) * 13) * skid * motion;
        const dy = -lift * fall - flight * (12 + (i % 4) * 6) * motion;
        c.save();
        c.globalAlpha *= 1 - ease(t, 0.74 + (i % 3) * 0.025, 0.98);
        c.translate(x + dx, y + dy);
        c.scale(1 - 0.83 * ease(t, 0.44, 0.78), 1 - 0.83 * ease(t, 0.44, 0.78));
        c.rotate((i % 2 ? -1 : 1) * (0.3 + (i % 3) * 0.22) * skid);
        c.translate(-x, -y);
        stamp(c, part);
        c.restore();
      });
    }

    const flash = Math.sin(progress(t, 0.24, 0.4) * Math.PI);
    star(c, 0, 0, flash * (save.motion ? 4 : 12), '#fff5ca');
    for (let i = 0; i < 7; i++) {
      const u = progress(t, 0.34 + (i % 3) * 0.014, 0.7 + (i % 4) * 0.035);
      if (!u || u === 1) continue;
      const a = 3.35 + i * 0.44;
      const x = Math.cos(a) * (17 + u * 50) * motion;
      const y = Math.sin(a) * (15 + u * 38) * motion - 55 * u * u;
      star(c, x, y, 3 * Math.sin(Math.PI * u), i % 2 ? '#9cd5db' : '#eae5bd');
    }
    const pin = Math.sin(progress(t, 0.4, 0.93) * Math.PI);
    star(c, 0, -9 * ease(t, 0.42, 0.84), pin * 4.2, '#fff0c4');
  }

  function leaf(c, x, y, w, h, turn, index) {
    c.save();
    c.translate(x, y);
    c.rotate(turn);
    const tan = index % 2 ? '#dac6a0' : '#b8a68f';
    scribePaperPolygon(
      c,
      [
        [-w, -h],
        [w - 3, -h],
        [w, -h + 3],
        [w, h],
        [2, h - 1],
        [-w, h],
      ],
      tan,
      '#5a4953',
      1.3
    );
    c.fillStyle = '#f1deb5';
    c.fillRect(-w + 1, -h + 1, w * 1.4, 1.3);
    c.fillRect(w - 3, -h + 1, 2, Math.min(3, h));
    if (h > 3) {
      c.fillStyle = '#7d6770';
      for (let row = 0; row < 3; row++)
        c.fillRect(
          -w + 2,
          -h + 3 + row * h * 0.42,
          Math.max(2, w * 1.35 - ((row + index) % 3) * 2),
          1
        );
    }
    c.restore();
  }

  function scribe(c, s, b, t) {
    const close = ease(t, 0.02, 0.39),
      submerge = ease(t, 0.25, 0.53);
    const blot = ease(t, 0.05, 0.55) * (1 - ease(t, 0.76, 1));
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 9;
      ellipse(c, x, 34 + (i % 3) * 2, (10 + (i % 2) * 9) * blot, (3 + (i % 3)) * blot, '#221b2a');
    }
    if (t < 0.57) {
      const initial = s.pose;
      const pose = {
        ...initial,
        shoulder: initial.shoulder + close * 5,
        fold: initial.fold + (23 - initial.fold) * close,
        spread: initial.spread * (1 - close),
        quill: initial.quill + (0.64 - initial.quill) * close,
        quillX: initial.quillX + close * 6,
        quillY: initial.quillY + close * 12,
        leaves: initial.leaves.map((v, i) => v + Math.sin(i * 0.9 + t * 9) * close * 3),
      };
      c.save();
      c.beginPath();
      c.rect(-115, -110, 230, 149);
      c.clip();
      c.translate(close * -5, 38);
      c.rotate(-close * 0.16);
      c.scale(1 - close * 0.15, 1 - submerge * 0.73);
      c.translate(0, -38 + submerge * 108);
      scribeBodyParts(c, b, pose);
      c.restore();
    }
    for (let i = 0; i < 7; i++) {
      const release = 0.18 + i * 0.05;
      const u = progress(t, release, 0.68 + i * 0.032);
      if (!u) continue;
      const dir = i % 2 ? 1 : -1;
      const arc = Math.sin(u * Math.PI),
        drift = ease(u, 0, 1);
      const x = -27 + i * 8 + dir * (21 + i * 4) * drift + dir * Math.sin(u * Math.PI * 2) * 6;
      const y = 17 + (i % 3) * 4 + 11 * drift - arc * (save.motion ? 12 : 23 + (i % 3) * 6);
      c.save();
      c.globalAlpha *= ease(u, 0, 0.1) * (1 - ease(t, 0.86, 1));
      leaf(
        c,
        x,
        y,
        5 + (i % 3),
        2 + (7 + (i % 3)) * (1 - drift) * (0.2 + 0.8 * Math.abs(Math.cos(u * 5 + i))),
        dir * (arc * 0.65 + drift * 0.14),
        i
      );
      c.restore();
    }
    const drops = progress(t, 0.52, 0.78);
    if (drops > 0 && drops < 1) {
      c.fillStyle = '#b39ba3';
      c.fillRect(13, 9 + drops * drops * 25, 2, 3);
      c.fillStyle = '#342432';
      c.fillRect(15, 10 + drops * drops * 25, 1.5, 3);
    }
  }

  function captureRegent(s, b) {
    const blade = b.twinRole === 'blade';
    const duet = b.bs?.duet;
    const facing =
      duet?.kind === 'handover'
        ? Math.atan2(duet.relayBy - duet.relayAy, duet.relayBx - duet.relayAx) +
          (blade ? 0 : Math.PI) +
          (duet.clock >= 2.76 ? Math.PI : 0)
        : b.bs?.duetDash?.left > 0
          ? b.bs.duetDash.a
          : b.bs?.a || 0;
    s.side = Math.cos(facing) < 0 ? -1 : 1;
    const frame = regentBodyFrame(b);
    const [hx, hy, headX, headY, turn] = (blade ? REGENT_BLADE_FRAMES : REGENT_BELL_FRAMES)[frame];
    s.body = sheet();
    const body = painter(s.body);
    drawRegentRefinedBody(body, b, frame);
    const mask = sheet();
    const m = painter(mask);
    m.scale(s.side, 1);
    m.translate(hx, hy);
    m.rotate(turn);
    m.translate(headX, headY);
    for (let i = -2; i <= 2; i++) m.fillRect(i * 7 - 3, -43 - Math.abs(i) * 3, 6, 14);
    m.fillRect(-17, -34, 34, 7);
    const crownY = headY - 38;
    s.cx = (hx + Math.cos(turn) * headX - Math.sin(turn) * crownY) * s.side;
    s.cy = hy + Math.sin(turn) * headX + Math.cos(turn) * crownY;
    s.crown = sheet();
    const crown = painter(s.crown);
    stamp(crown, s.body);
    crown.globalCompositeOperation = 'destination-in';
    stamp(crown, mask);
    body.globalCompositeOperation = 'destination-out';
    stamp(body, mask);
  }

  function regents(c, s, b, t) {
    if (!s.body) captureRegent(s, b);
    const blade = b.twinRole === 'blade';
    const bow = ease(t, 0.05, blade ? 0.32 : 0.55),
      sink = ease(t, blade ? 0.3 : 0.58, blade ? 0.72 : 0.88);
    const bend = (y) => Math.min(1, Math.max(0, (32 - y) / 63));
    const bendX = (y) => s.side * (blade ? 27 * bow + 28 * sink : 8 * bow) * bend(y) ** 1.4;
    const bendY = (y) => y + (blade ? 11 * bow + 35 * sink : 7 * bow + 42 * sink) * bend(y);
    c.save();
    c.globalAlpha *= 1 - ease(t, blade ? 0.43 : 0.63, blade ? 0.72 : 0.91);
    for (let row = half - 45; row < half + 35; row += 2) {
      const y = (row - half) / density,
        bottom = y + 2 / density;
      c.drawImage(
        s.body,
        0,
        row,
        half * 2,
        2,
        -half / density + bendX(y),
        bendY(y),
        (half * 2) / density,
        Math.max(0.8, bendY(bottom) - bendY(y)) + 0.18
      );
    }
    c.restore();
    const slip = progress(t, 0.3, 0.68),
      arc = Math.sin(slip * Math.PI);
    const kneel = ease(Math.min(t, 0.3), 0.01, 0.42);
    const x =
      s.cx +
      s.side * (blade ? 21 * kneel + 25 * ease(slip, 0, 1) : 6 * kneel + 4 * ease(slip, 0, 1));
    const top = bendY(s.cy);
    const y = t < 0.3 ? bendY(s.cy) : top + (35 - top) * slip ** 2 - arc * (save.motion ? 4 : 11);
    const rock = Math.sin(progress(t, 0.68, 0.87) * Math.PI * 2) * (1 - ease(t, 0.68, 0.87));
    c.save();
    c.globalAlpha *= blade ? 1 - ease(t, 0.67, 0.89) : 1;
    c.translate(x, y);
    c.rotate(s.side * (slip * 0.32 + rock * 0.15));
    c.translate(-s.cx, -s.cy);
    stamp(c, s.crown);
    c.restore();
    const ring = progress(t, 0.67, 0.9);
    if (ring > 0 && ring < 1) {
      c.save();
      c.globalAlpha *= (1 - ring) * 0.62;
      c.strokeStyle = b.twinRole === 'blade' ? '#ca9491' : '#c3aad2';
      c.lineWidth = 1.3;
      c.beginPath();
      c.ellipse(x, 42, 5 + ring * 20, 1.5 + ring * 4, 0, 0.12, 2.9);
      c.stroke();
      c.restore();
    }
  }

  function stepSeraphWings(t) {
    return progress(t, 0.16, 0.68) * Math.PI * 4;
  }

  function seraph(c, s, b, t) {
    const lastBeat = ease(t, 0, 0.23),
      land = ease(t, 0.23, 0.59);
    const pose = {
      ...s.pose,
      shoulder: s.pose.shoulder * (1 - lastBeat) - lastBeat * 0.58 + land * 0.83,
      elbow: s.pose.elbow * (1 - lastBeat) - lastBeat * 0.28 + land * 0.71,
      fan: s.pose.fan * (1 - lastBeat) - lastBeat * 0.16 + land * 0.56,
      fold: s.pose.fold * (1 - lastBeat) + land * 0.69,
      release: s.pose.release * (1 - lastBeat),
      roll: s.pose.roll * (1 - lastBeat) + land * 0.09,
      crouch: s.pose.crouch * (1 - lastBeat) + land * 5,
      tail: s.pose.tail * (1 - lastBeat) - land * 6,
      head: s.pose.head * (1 - lastBeat) - lastBeat * 3 + land * 8,
      halo: s.pose.halo * (1 - lastBeat),
    };
    const launch = ease(t, 0.24, 0.78);
    const wingBeat = Math.sin(stepSeraphWings(t)) * (1 - launch);
    pose.shoulder -= wingBeat * 0.4;
    pose.elbow += wingBeat * 0.36;
    const lift = s.pose.lift + lastBeat * 8 + launch * 158;
    if (!s.figure) s.figure = sheet();
    const ink = painter(s.figure);
    ink.translate(0, -lift);
    seraphBodyParts(ink, b, pose);
    const free = ease(t, 0.34, 0.61);
    const relativeHalo = pose.head - 34;
    const haloX = -Math.sin(pose.roll) * relativeHalo;
    const haloY = -lift + pose.crouch + Math.cos(pose.roll) * relativeHalo;
    if (t > 0.34) {
      ink.translate(0, pose.crouch);
      ink.rotate(pose.roll);
      ink.translate(0, relativeHalo);
      ink.rotate(pose.halo);
      ink.globalCompositeOperation = 'destination-out';
      ink.lineWidth = 6;
      ink.beginPath();
      ink.ellipse(0, 0, 22, 8, 0, 0, TAU);
      ink.stroke();
      ink.globalCompositeOperation = 'source-over';
    }
    c.save();
    c.globalAlpha *= 1 - ease(t, 0.68, 0.85);
    stamp(c, s.figure);
    c.restore();
    if (t > 0.34) {
      const ascent = ease(t, 0.34, 0.94);
      c.save();
      c.translate(haloX * (1 - free), haloY * (1 - free) + (-66 - 15 * ascent) * free);
      c.rotate(pose.roll + pose.halo - ascent * 0.25);
      c.scale(1 - ease(t, 0.7, 0.97) * 0.9, 1 - free * 0.63);
      c.globalAlpha *= 1 - ease(t, 0.79, 0.97);
      c.beginPath();
      c.ellipse(0, 0, 22, 8, 0, 0, TAU);
      c.strokeStyle = '#222335';
      c.lineWidth = 4;
      c.stroke();
      c.strokeStyle = '#e0ca95';
      c.lineWidth = 1.7;
      c.stroke();
      c.fillStyle = '#fff1c9';
      c.fillRect(-17, -6, 4, 1.4);
      c.restore();
    }
    for (let i = 0; i < 8; i++) {
      const u = progress(t, 0.22 + Math.floor(i / 2) * 0.041, 0.78 + (i % 4) * 0.046);
      if (!u || u === 1) continue;
      const side = i % 2 ? 1 : -1,
        rank = Math.floor(i / 2);
      const x = side * (40 + rank * 4 + (save.motion ? 9 : 27) * u + Math.sin(u * 5 + rank) * 5);
      const y = -40 + rank * 6 + 84 * u * u - Math.sin(u * Math.PI) * 8;
      c.save();
      c.globalAlpha *= ease(u, 0, 0.11) * (1 - ease(u, 0.76, 1));
      c.translate(x, y);
      c.rotate(side * (-0.62 + Math.sin(u * 5 + rank) * 0.63 + u * 1.35));
      scribePaperPolygon(
        c,
        [
          [-2, -6],
          [1, -8],
          [3, -6],
          [2, 3],
          [-1, 9],
          [-3, 6],
        ],
        rank % 2 ? '#91a1c9' : '#c2cce7',
        '#495271',
        1
      );
      c.fillStyle = '#ecedfa';
      c.fillRect(-1, -5, 1, 9);
      c.restore();
    }
    star(c, 0, -143, Math.sin(progress(t, 0.65, 0.86) * Math.PI) * 7, '#ffeac1');
  }

  const scenes = { astronomer, scribe, regents, seraph };
  const poses = {
    astronomer: (b) => astronomerBodyPose(b),
    scribe: (b) => scribeBodyPose(b),
    seraph: (b) => seraphBodyPose(b),
  };
  function captureGuardianDeathMiddle(d) {
    if (!scenes[d.id] || states.has(d)) return;
    const state = { pose: poses[d.id]?.(d.boss) };
    if (d.id === 'regents') captureRegent(state, d.boss);
    states.set(d, state);
  }
  function drawGuardianDeathMiddle(c, d, t) {
    const scene = scenes[d.id];
    if (!scene) return false;
    captureGuardianDeathMiddle(d);
    if (!surface) surface = sheet();
    const ink = painter(surface);
    scene(ink, states.get(d), d.boss, t);
    c.save();
    c.imageSmoothingEnabled = false;
    stamp(c, surface);
    c.restore();
    return true;
  }
  return { captureGuardianDeathMiddle, drawGuardianDeathMiddle };
})();
