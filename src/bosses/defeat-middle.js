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
    const tilt = ease(t, .12, .53);
    const lift = ease(t, .24, .78);
    const dock = ease(t, .57, .92);
    const p = s.pose;
    const y = -47 * lift + 14 * dock;
    const pose = {
      ...p,
      ring: p.ring.map((a, i) => a + tilt * (i % 2 ? -1 : 1) * (0.52 + i * 0.23)),
      tilt: p.tilt.map((v, i) => lerp(v, 13 + i * 2, tilt)),
      plates: lerp(p.plates, 8, lift),
      iris: lerp(p.iris, 10, tilt),
      lens: lerp(p.lens, -8, dock),
      focus: lerp(p.focus, 0, dock),
      recoil: lerp(p.recoil, 0, lift),
    };
    const rise = ease(t, .27, .8);
    if (rise) {
      const feet = [[-72,41],[-49,32],[-25,39],[0,30],[23,39],[53,31],[72,41]];
      path(c, feet, "#435263", 2);
      for (let i = 0; i < feet.length; i++) {
        const [x, ground] = feet[i];
        const u = ease(t,.26+i*.031,.64+i*.039);
        if (!u) continue;
        const ly = ground - (10 + (i % 2) * 29) * u;
        shape(c, [[x-5,ground],[x-7,ly],[x,ly-7],[x+6,ly],[x+4,ground]], "#304852");
        path(c, [[x-3,ground],[x-3,ly],[x,ly-6],[x+4,ly]], "#8ebdc8", 2);
        if (dock > i * 0.07) path(c, [[x,ly-4],[x*.57, y-8],[0,y-11]], "#b0dee6", 1);
      }
    }
    c.save();
    c.translate(0, Math.round(y));
    c.rotate(tilt * .72 - dock * .12);
    c.scale(1 - .24 * dock, 1 - .24 * dock);
    astronomerBodyParts(c, b, pose);
    c.restore();
    if (dock) {
      const altitude = y - 51 * dock;
      path(c, [[-39,y],[0,altitude],[39,y],[0,y+17],[-39,y]], "#cee7e6", 1.5);
      star(c, 0, altitude, 4 + dock * 2, "#e8ecdc");
    }
  }

  function scribe(c, s, b, t) {
    const p = s.pose;
    const kneel = ease(t, .08, .33);
    const write = span(t, .25, .69);
    const roll = ease(t, .68, .99);
    const scroll = Math.round(-74 + 151 * write);
    const y = 40;
    const back = -24 * kneel - 11 * roll;
    if (kneel) {
      const pageWidth = Math.round(152 * kneel);
      shape(c, [[-76,y-19],[-76+pageWidth,y-11],[-76+pageWidth,y+20],[-76,y+15]], "#60473d");
      shape(c, [[-73,y-18],[-73+pageWidth,y-15],[-73+pageWidth,y+15],[-73,y+12]], "#cfad83");
      for (let i = 0; i < write * 16; i++) {
        const x = -67 + i * 8.6, yy = y + (i % 3) * 4 - 5;
        path(c, [[x,yy],[x+2,yy-7],[x+5,yy-5],[x+4,yy+4],[x+7,yy+1]], "#803d50", 2);
      }
      const end = -74 + 148 * roll;
      shape(c, [[end-7,y-20],[end+6,y-21],[end+7,y+14],[end+1,y+21],[end-7,y+17]], "#7b5444");
      path(c, [[end-3,y-15],[end+3,y-16],[end+3,y+14]], "#efc99d", 2);
    }
    const pose = {
      ...p,
      fold: lerp(p.fold, 20, kneel),
      leaves: p.leaves.map((v,i) => lerp(v, 9 * Math.sin(i * 1.2) * (1 - roll), kneel)),
      spread: lerp(p.spread, -5, roll),
      shoulder: lerp(p.shoulder, 8, kneel),
      quillX: lerp(p.quillX, scroll - back, kneel),
      quillY: lerp(p.quillY, y - 3 - 10 * roll, kneel),
    };
    c.save();
    c.translate(Math.round(back), Math.round(16 * kneel + 20 * roll));
    c.rotate(-.18 * kneel + .35 * roll);
    c.scale(1 - .5 * roll, 1 - .63 * roll);
    c.globalAlpha *= 1 - ease(t,.86,.99);
    scribeBodyParts(c, b, pose);
    c.restore();
    if (roll > .36) {
      const x = -74 + 148 * roll;
      shape(c, [[x-7,y-1],[x+2,y-7],[x+9,y-1],[x+2,y+7]], "#892e46");
      star(c,x+2,y-1,2,"#ebae93");
    }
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
    const lift = ease(t, 0.28, 1);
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
    if (t < 1) {
      c.save();
      c.translate(Math.round(65 * lift), Math.round(-p.lift + brace * 8 - lift * 98));
      c.scale(1 - lift * .76, 1 - lift * .76);
      c.globalAlpha *= 1 - ease(t,.66,1);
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
