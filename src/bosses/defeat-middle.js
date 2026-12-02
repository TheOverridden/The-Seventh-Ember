var { captureGuardianDeathMiddle, drawGuardianDeathMiddle } = (() => {
  const poses = new WeakMap();
  const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  function ease(t, a, b) {
    const u = span(t, a, b);
    return u * u * (3 - 2 * u);
  }
  function path(c, points, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i
        ? c.lineTo(Math.round(x) + 0.5, Math.round(y) + 0.5)
        : c.moveTo(Math.round(x) + 0.5, Math.round(y) + 0.5)
    );
    c.stroke();
  }
  function shape(c, points, color) {
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(Math.round(x), Math.round(y)) : c.moveTo(Math.round(x), Math.round(y))
    );
    c.closePath();
    c.fill();
  }
  function star(c, x, y, size, color) {
    const s = Math.round(size);
    c.fillStyle = color;
    c.fillRect(Math.round(x) - s, Math.round(y), s * 2 + 1, 2);
    c.fillRect(Math.round(x), Math.round(y) - s, 2, s * 2 + 1);
  }

  function astronomer(c, s, b, t) {
    const align = ease(t, 0.06, 0.43),
      incline = ease(t, 0.22, 0.52),
      stop = ease(t, 0.69, 0.97);
    const p = s.pose;
    const phase = align;
    const pose = {
      ...p,
      ring: p.ring.map((a, i) => {
        const lock = ease(t, 0.06 + 0.095 * i, 0.32 + 0.092 * i);
        const target = (i - 1) * 0.17 - stop * 0.3;
        return a + Math.atan2(Math.sin(target - a), Math.cos(target - a)) * lock;
      }),
      tilt: p.tilt.map((v, i) => lerp(v, 7 + i * 3, phase)),
      plates: lerp(p.plates, -9, align),
      iris: lerp(p.iris, 5, align),
      lens: lerp(p.lens, 0, align),
      focus: lerp(p.focus, 0.42, align),
      recoil: lerp(p.recoil, 0, align),
      open: lerp(p.open, 0, stop),
    };
    const x = -13 * incline,
      y = 19 * stop;
    const beam = ease(t, 0.4, 0.54) * (1 - 0.58 * ease(t, 0.8, 0.98));
    if (beam > 0) {
      c.save();
      c.globalAlpha *= beam;
      shape(
        c,
        [
          [x - 6, y - 8],
          [-62, -116],
          [77, -116],
          [x + 6, y - 8],
        ],
        '#86c6d42d'
      );
      path(
        c,
        [
          [x - 5, y - 5],
          [-58, -114],
        ],
        '#c1e1dd',
        1.5 * beam
      );
      path(
        c,
        [
          [x + 5, y - 5],
          [73, -114],
        ],
        '#91c1c8',
        1.5 * beam
      );
      c.restore();
    }
    const dock = ease(t, 0.75, 1);
    if (dock) {
      shape(
        c,
        [
          [x - 36, 49],
          [x - 25, 38],
          [x + 29, 38],
          [x + 35, 49],
          [x + 24, 54],
          [x - 23, 54],
        ],
        '#25323c'
      );
      path(
        c,
        [
          [x - 32, 48],
          [x - 23, 41],
          [x + 27, 41],
          [x + 31, 47],
        ],
        '#7ca5ae',
        2
      );
    }
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.rotate(-incline * 0.18);
    astronomerBodyParts(c, b, pose);
    c.restore();
  }

  function scribe(c, s, b, t) {
    const p = s.pose;
    const lay = ease(t, 0.12, 0.36),
      write = span(t, 0.32, 0.73),
      close = ease(t, 0.72, 0.98);
    const nibX = lerp(-49, 57, write),
      nibY = 46 + Math.sin(write * 6 * Math.PI) * 3;
    const lean = lay * (1 - close * 0.56);
    const bodyX = -23 * lean + 24 * close;
    const dip = Math.sin(write * Math.PI * 7) * Math.sin(write * Math.PI);

    const pose = {
      ...p,
      fold: lerp(p.fold, 9 + 5 * close, lay),
      leaves: p.leaves.map((v, i) => lerp(v, Math.sin(i) * 2 + close * 3, lay)),
      spread: lerp(p.spread, 1, lay),
      shoulder: lerp(p.shoulder, 4, lay),
      quill: lerp(p.quill, 0.5 + dip * 0.23 + close * 0.37, lay),
      quillX: lerp(p.quillX, nibX - bodyX, lay),
      quillY: lerp(p.quillY, nibY - 11 + dip * 4 - close * 29, lay),
    };
    c.save();
    c.translate(Math.round(bodyX), Math.round(-3 * lay - 9 * close));
    c.rotate(-0.09 * lean + 0.19 * close);
    scribeBodyParts(c, b, pose);
    c.restore();
  }

  function bladeRegent(c, s, b, t) {
    const salute = ease(t, 0.07, 0.32);
    const turn = ease(t, 0.32, 0.52),
      step = span(t, 0.49, 0.96);
    const x = s.side * step * 158,
      y = -22 * step;
    const curtainX = s.side * 108;
    if (step) {
      const u = ease(t, 0.47, 0.66),
        front = curtainX + s.side * 14;
      shape(
        c,
        [
          [curtainX - s.side * 16, -45],
          [front, -41],
          [front, 43],
          [curtainX - s.side * 17, 43],
        ],
        '#201827'
      );
      shape(
        c,
        [
          [curtainX - 18 * u, -45],
          [curtainX + 19 * u, -45],
          [curtainX + 15 * u, -38],
          [curtainX + 11 * u, 47],
          [curtainX + 2 * u, 42],
          [curtainX - 16 * u, 47],
        ],
        '#61334e'
      );
      path(
        c,
        [
          [curtainX - 14 * u, -42],
          [curtainX - 9 * u, -12],
          [curtainX - 13 * u, 41],
        ],
        '#ad6c82',
        2
      );
      path(
        c,
        [
          [curtainX - 20, -45],
          [curtainX + 20, -45],
        ],
        '#b99268',
        3
      );
    }
    c.save();
    c.beginPath();
    c.rect(s.side > 0 ? -170 : -92, -140, 262, 290);
    c.clip();
    c.translate(Math.round(x), Math.round(y - Math.abs(Math.sin(step * Math.PI * 5)) * 3));
    c.rotate(s.side * (-0.12 * salute + 0.12 * turn));
    let frame = s.frame;
    if (t > 0.16 && t < 0.45) frame = salute > 0.76 ? 3 : 1;
    else if (t >= 0.45) frame = [0, 1, 6, 0][Math.floor(step * 17) % 4];
    drawRegentRefinedBody(c, b, frame);
    c.restore();
    if (t > 0.63) {
      path(
        c,
        [
          [curtainX - 17, 44],
          [curtainX, 47],
          [curtainX + 16, 43],
        ],
        '#bc8a76'
      );
      c.fillStyle = '#bd9175';
      c.fillRect(curtainX - 2, -43, 4, 7);
    }
  }

  function bellRegent(c, s, b, t) {
    const lift = ease(t, 0.1, 0.36),
      rest = ease(t, 0.65, 0.91);
    const beats = [0.34, 0.48, 0.61];
    const arm = beats.reduce((v, at) => v + Math.sin(Math.PI * span(t, at, at + 0.13)), 0);
    c.save();
    c.translate(-s.side * 13 * rest, Math.round(-10 * lift + 12 * rest));
    c.translate(0, 34);
    c.rotate(s.side * (0.23 * arm - 0.085 * lift - 0.07 * rest));
    c.translate(0, -34);
    drawRegentRefinedBody(
      c,
      b,
      t < 0.15 ? s.frame : rest > 0.82 ? 0 : arm > 0.52 ? 4 : lift > 0.65 ? 2 : 1
    );
    c.restore();
    for (let i = 0; i < beats.length; i++) {
      const q = span(t, beats[i], beats[i] + 0.42);
      if (!q || q >= 1) continue;
      c.save();
      c.globalAlpha *= Math.sin(q * Math.PI);
      const w = 12 + q * (54 + i * 16),
        y = -14 + i * 10;
      c.translate(s.side * 14, 0);
      path(
        c,
        [
          [-w, y - 7],
          [-w - 9 * q, y + 1],
          [-w, y + 10],
        ],
        i === 1 ? '#e8c49f' : '#a99ac9',
        2
      );
      path(
        c,
        [
          [w, y - 7],
          [w + 9 * q, y + 1],
          [w, y + 10],
        ],
        i === 1 ? '#e8c49f' : '#a99ac9',
        2
      );
      c.restore();
    }
  }

  function seraph(c, s, b, t) {
    const p = s.pose;
    const brace = ease(t, 0.02, 0.19);
    const lift = ease(t, 0.28, 0.88);
    const beat = span(t, 0.11, 0.76) * Math.PI * 4.6;
    const wing = Math.sin(beat) * (1 - lift);
    const pose = {
      ...p,
      shoulder: lerp(p.shoulder, -0.35, brace) - wing * 0.62,
      elbow: lerp(p.elbow, -0.16, brace) + wing * 0.72,
      fan: lerp(p.fan, 0.17, brace) + wing * 0.22,
      fold: lerp(p.fold, 0.18, brace) + lift * 0.51,
      release: lerp(p.release, 0, brace),
      roll: lerp(p.roll, 0.11, brace) - lift * 0.2,
      crouch: lerp(p.crouch, 5, brace) - lift * 5,
      tail: lerp(p.tail, -2, brace),
      head: lerp(p.head, -5, brace),
      halo: p.halo + lift * 0.25,
    };
    if (t < 0.91) {
      c.save();
      c.beginPath();
      c.rect(-170, -170, 340, 300);
      c.clip();
      c.translate(Math.round(39 * lift), Math.round(-p.lift + brace * 8 - lift * 208));
      c.scale(1 - lift * 0.25, 1 - lift * 0.25);
      seraphBodyParts(c, b, pose);
      c.restore();
    }
    const gust = Math.sin(Math.PI * span(t, 0.21, 0.58));
    if (gust)
      for (let i = 0; i < 6; i++) {
        const x = (i % 2 ? 1 : -1) * (18 + (i + 1) * gust * 11),
          y = 22 + i * 2;
        path(
          c,
          [
            [x, y],
            [x * 1.31, y + 3],
          ],
          i % 2 ? '#8994b6' : '#c2ceda'
        );
      }
  }

  function captureGuardianDeathMiddle(d) {
    const b = d.boss;
    if (poses.has(d)) return;
    if (d.id === 'astronomer') poses.set(d, { pose: astronomerBodyPose(b) });
    else if (d.id === 'scribe') poses.set(d, { pose: scribeBodyPose(b) });
    else if (d.id === 'seraph') poses.set(d, { pose: seraphBodyPose(b) });
    else if (d.id === 'regents')
      poses.set(d, { frame: regentBodyFrame(b), side: Math.cos(b.bs?.a || 0) < 0 ? -1 : 1 });
  }

  function drawGuardianDeathMiddle(c, d, t) {
    captureGuardianDeathMiddle(d);
    const state = poses.get(d);
    if (!state) return false;
    const actor = d.boss;
    const draw =
      d.id === 'regents'
        ? actor.twinRole === 'blade'
          ? bladeRegent
          : bellRegent
        : { astronomer, scribe, seraph }[d.id];
    draw(c, state, actor, t);
    return true;
  }
  return { captureGuardianDeathMiddle, drawGuardianDeathMiddle };
})();
