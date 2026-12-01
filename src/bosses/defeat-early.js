const earlyGuardianDefeats = (() => {
  const artwork = new WeakMap();
  const unit = (x) => Math.max(0, Math.min(1, x));
  const beat = (t, start, end) => unit((t - start) / (end - start));
  const ease = (t) => t * t * (3 - 2 * t);
  const mix = (a, b, u) => a + (b - a) * u;

  function box(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }

  function star(c, x, y, radius, color) {
    c.fillStyle = color;
    const r = Math.max(1, Math.round(radius));
    for (let j = 1 - r; j < r; j++) {
      const width = Math.max(1, Math.round((r - Math.abs(j)) * 0.61));
      c.fillRect(Math.round(x) - width + 1, Math.round(y) + j, width * 2 - 1, 1);
    }
  }

  function shadow(c, x, y, width, height) {
    c.fillStyle = 'rgba(4, 5, 10, .38)';
    c.beginPath();
    c.ellipse(x, y, width, height, 0, 0, Math.PI * 2);
    c.fill();
  }

  function splitFrame(sprite, frame, count, choose) {
    const sheet = sprite.frames[frame] || sprite.frames[0];
    const width = sheet.width,
      height = sheet.height;
    const source = sheet.getContext('2d').getImageData(0, 0, width, height);
    const layers = Array.from({ length: count }, () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      return { canvas, ctx, image: ctx.createImageData(width, height) };
    });
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (!source.data[i + 3]) continue;
        const index = choose(((x + 0.5) * sprite.W) / width, ((y + 0.5) * sprite.H) / height);
        const target = layers[index].image.data;
        for (let k = 0; k < 4; k++) target[i + k] = source.data[i + k];
      }
    }
    return layers.map(({ canvas, ctx, image }) => {
      ctx.putImageData(image, 0, 0);
      return canvas;
    });
  }

  function armor(b) {
    const pose = wardenPoseFrame(b),
      sprite = SPR['wardenBody_' + pose.pose];
    const frame = Math.max(0, Math.min(sprite.frames.length - 1, pose.frame));
    const [, drop] = WARDEN_POSES[pose.pose][frame];
    const pieces = splitFrame(sprite, frame, 5, (x, y) => {
      if (y < 20 + drop && Math.abs(x - 26) < 8.5) return 4;
      if (y < 35 + drop && y >= 16 + drop && Math.abs(x - 26) > 10) return x < 26 ? 1 : 2;
      return y >= 35 + drop ? 0 : 3;
    });
    const s = b.wb,
      thrown = s.mode === 'reaping' && Number.isFinite(s.castX);
    const weapon = thrown ? wardenReturningGlaivePoint(b, Math.min(1.46, s.castAge || 0)) : null;
    const shieldA = (s.a || 0) + (s.mode === 'windup' && s.kind === 'lunge' ? 0.08 : 0.64);
    const shieldR = s.mode === 'recover' ? 31 : s.mode === 'windup' && s.kind === 'lunge' ? 43 : 36;
    const shield = s.second
      ? null
      : {
          x: Math.cos(shieldA) * shieldR,
          y: Math.sin(shieldA) * shieldR,
          rotation: save.motion ? 0 : G.tAll * 0.08,
        };
    return {
      pieces,
      shield,
      thrown,
      weapon,
      angle: thrown ? s.a + (s.castAge || 0) * Math.PI * 3.3 : (s.visualA ?? s.a ?? 0),
    };
  }

  function warden(c, d, t) {
    let art = artwork.get(d);
    if (!art) artwork.set(d, (art = armor(d.boss)));
    const kneel = ease(beat(t, 0, 0.32)),
      fade = 1 - ease(beat(t, 0.78, 1));
    const hand = beat(t, 0.08, 0.46),
      landing = Math.min(1, hand / 0.76);
    const angle = art.angle,
      facing = Math.cos(angle) >= 0 ? 1 : -1;
    const level = facing > 0 ? 0.08 : Math.PI - 0.08;
    const turn = Math.atan2(Math.sin(level - angle), Math.cos(level - angle));
    c.save();
    c.globalAlpha *= fade;
    shadow(c, 0, 32, 36 + 9 * kneel, 9);
    c.imageSmoothingEnabled = false;
    c.save();
    const tossX = art.thrown ? art.weapon.x - d.x : 0,
      tossY = art.thrown ? art.weapon.y - d.y : -5;
    c.translate(
      tossX + facing * hand * 6,
      tossY + landing * landing * 37 - 6 * Math.sin(Math.PI * beat(hand, 0.76, 1))
    );
    c.rotate(angle + turn * ease(hand));
    if (art.thrown) {
      c.scale(0.44, 0.44);
      c.translate(-80, 0);
    }
    drawWardenGlaive(c, 0, 0, 0, c.globalAlpha);
    c.restore();
    if (art.shield && SPR.wardenShield) {
      const u = ease(beat(t, 0.015, 0.42)),
        shield = SPR.wardenShield;
      c.save();
      c.translate(art.shield.x + 14 * u, mix(art.shield.y, 29, u));
      c.rotate(art.shield.rotation + u * 0.83);
      c.scale(1, 1 - 0.45 * u);
      c.drawImage(shield.frames[0], -shield.W, -shield.H, shield.W * 2, shield.H * 2);
      c.restore();
    }
    const shoulders = beat(t, 0.25, 0.64),
      helmet = beat(t, 0.36, 0.77);
    for (let i = 0; i < art.pieces.length; i++) {
      const side = i === 1 ? -1 : 1,
        u = i === 4 ? helmet : shoulders;
      let x = 0,
        y = 0,
        rotation = 0,
        scale = 1,
        pivotY = 33;
      if (i === 0) scale = 1 - 0.34 * kneel;
      if (i === 1 || i === 2) {
        pivotY = -14;
        x = side * (17 + i * 3) * ease(u);
        y = 12 * kneel + 27 * u * u - Math.sin(Math.PI * u) * 9;
        rotation = side * (0.12 * kneel + u * 0.84);
      }
      if (i === 3) {
        pivotY = 17;
        y = 11 * kneel + 5 * ease(u);
        rotation = 0.16 * kneel + 0.29 * ease(u);
      }
      if (i === 4) {
        pivotY = -35;
        x = -26 * ease(u);
        y = 11 * kneel + 55 * u * u - 14 * Math.sin(Math.PI * u);
        rotation = -0.19 * kneel - 0.94 * ease(u) + 0.14 * Math.sin(Math.PI * beat(t, 0.77, 0.88));
      }
      const pivotX = i === 1 || i === 2 ? side * 27 : 0;
      c.save();
      c.translate(pivotX + x, pivotY + y);
      c.rotate(rotation);
      c.scale(1, scale);
      c.drawImage(art.pieces[i], -57.2 - pivotX, -61.9 - pivotY, 114.4, 107.8);
      c.restore();
    }
    const spark = beat(t, 0.28, 0.94);
    if (spark > 0 && spark < 1) {
      const lift = ease(spark),
        y = 3 - lift * 94,
        x = 8 * Math.sin(lift * Math.PI);
      c.globalAlpha *= Math.min(1, spark * 7) * (1 - beat(spark, 0.73, 1));
      for (let i = 1; i < 5; i++)
        box(c, x + Math.sin(i + lift * 5) * 3, y + i * 4, 2, 3, '#c29b64');
      star(c, x, y, 9 - lift * 3, '#b0824c');
      star(c, x, y, 5.7, '#fff1b4');
    }
    c.restore();
  }

  function flower(b) {
    const s = b.ms,
      sprite = SPR.gardenMatriarch,
      root = SPR.gardenMatriarchRoots;
    const wind = s.mode === 'windup',
      lash = s.mode === 'lash',
      rake = s.mode === 'rake';
    const bank =
      s.mode === 'bloom'
        ? 3
        : wind
          ? 1
          : lash || rake || s.mode === 'rootwake'
            ? 2
            : s.second
              ? 4
              : 0;
    const phase = unit(1 - s.t / Math.max(0.01, s.duration)),
      charge = ease(phase);
    const frame =
      bank * 8 +
      (bank === 0 || bank === 4
        ? save.motion
          ? 0
          : Math.floor((G.tAll * 4 + (b.seed || 0)) % 8)
        : Math.min(7, Math.floor(phase * 8)));
    const f = frame % 8,
      breath = [0, 0, 1, 1, 1, 0, -1, -1][f],
      coil = bank === 1 ? f / 7 : 0;
    const surge = bank === 2 ? [0, 1, 2, 2, 1, 0, -1, -1][f] : 0;
    const opening = bank === 3 ? f / 7 : bank === 4 ? 1 : 0;
    const cx = 29.5 + (bank === 0 || bank === 4 ? [0, 0, 1, 1, 0, 0, -1, -1][f] : surge * 0.45);
    const cy = 11 + coil * 1.5 - (bank === 0 || bank === 4 ? breath * 0.45 : surge * 0.6 - coil);
    const pieces = splitFrame(sprite, frame, 9, (x, y) => {
      const dx = Math.floor(x) - cx,
        dy = Math.floor(y) - cy,
        a = Math.atan2(dy, dx),
        r = Math.hypot(dx, dy);
      if (r < 6.4) return 1;
      if (
        r <
        10 +
          opening * 1.2 -
          coil * 1.1 +
          Math.cos(7 * a + breath * 0.025) * (3.2 + opening * 1.1 - coil * 0.45)
      ) {
        return 2 + ((Math.round((a * 7) / (Math.PI * 2)) + 7) % 7);
      }
      return 0;
    });
    const roots = splitFrame(root, 0, 6, (x, y) => {
      const distance = Math.abs(x - 30);
      let nearest = 0,
        best = Infinity;
      for (let k = 0; k < 3; k++) {
        const along = unit((distance - (9 + k * 2)) / (18 - k * 4));
        const h =
          mix(27 + k * 4, 32 + k * 5 + Math.sin(k * 1.7) * 1.8, along) -
          2 * Math.sin(Math.PI * along);
        if (Math.abs(y - h) < best) {
          best = Math.abs(y - h);
          nearest = k;
        }
      }
      return (x >= 30 ? 3 : 0) + nearest;
    });
    let arms = [
      [-0.86, 64, 15],
      [0.86, 64, -15],
    ];
    if (lash)
      arms = [
        [0, 340 * Math.sin(Math.PI * phase), 24 * Math.sin(Math.PI * 2 * phase)],
        [1.4, 62, -18],
      ];
    else if (rake) {
      const sign = s.followup ? -1 : 1;
      arms = [
        [sign * (-1.05 + 2.1 * phase), 148, sign * 18],
        [-sign * 0.92, 68, -sign * 14],
      ];
    } else if (wind && s.kind === 'lash')
      arms = [
        [-1.25 + 0.56 * charge, 62 * (1 - charge), 22],
        [1.25 - 0.56 * charge, 62 * (1 - charge), -22],
      ];
    else if (wind && s.kind === 'rake')
      arms = [
        [-0.9 - charge * 0.18, 64 + 84 * charge, 18],
        [0.9 + charge * 0.18, 64 + 84 * charge, -18],
      ];
    else if ((wind && ['plant', 'rootwake'].includes(s.kind)) || s.mode === 'rootwake') {
      const length = 62 + 45 * (wind ? charge : 1);
      arms = [
        [-1.3, length, 30],
        [1.3, length, -30],
      ];
    }
    return { pieces, roots, arms, origin: { x: 0, y: -1 }, faceY: -9 + (cy - 24) * 2.15 };
  }

  function matriarch(c, d, t) {
    let art = artwork.get(d);
    if (!art) artwork.set(d, (art = flower(d.boss)));
    const decay = ease(beat(t, 0.16, 0.75)),
      fade = 1 - ease(beat(t, 0.84, 1)),
      width = 129,
      height = 103.2;
    c.save();
    c.imageSmoothingEnabled = false;
    c.globalAlpha *= fade;
    shadow(c, 0, 26, 38 + decay * 9, 11);
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1,
        u = ease(beat(t, 0.13 + ((i * 5) % 6) * 0.065, 0.64 + ((i * 5) % 6) * 0.043));
      const pivotX = side * (19 + (i % 3) * 4),
        pivotY = -2 + (i % 3) * 9;
      c.save();
      c.translate(pivotX, pivotY);
      c.rotate(side * u * 0.3);
      c.scale(1 - u * 0.31, 1 - u * 0.13);
      c.drawImage(art.roots[i], -width / 2 - pivotX, -height / 2 - 9 - pivotY, width, height);
      c.restore();
    }
    for (let i = 0; i < 2; i++) {
      const [angle, length, bend] = art.arms[i],
        u = ease(beat(t, 0.015 + i * 0.1, 0.6 + i * 0.09));
      const a = (d.boss.ms.a || 0) + angle;
      const rest = Math.cos(a) < 0 ? Math.PI - 0.35 : 0.35;
      drawRootArm(
        c,
        art.origin,
        a + Math.atan2(Math.sin(rest - a), Math.cos(rest - a)) * u,
        mix(length, 26, u),
        c.globalAlpha * 0.78 * (1 - u),
        bend * (1 - u) + u * 12
      );
    }
    c.save();
    c.translate(0, 29);
    c.scale(1 + decay * 0.09, 1 - decay * 0.52);
    c.drawImage(art.pieces[0], -width / 2, -height / 2 - 38, width, height);
    c.restore();
    c.save();
    c.translate(4 * decay, art.faceY + 43 * decay);
    c.rotate(0.62 * decay);
    c.scale(1 - 0.27 * decay, 1 - 0.5 * decay);
    c.drawImage(art.pieces[1], -width / 2, -height / 2 - 9 - art.faceY, width, height);
    c.restore();
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7,
        delay = 0.09 + ((i * 3) % 7) * 0.055,
        u = beat(t, delay, delay + 0.47);
      const side = Math.cos(a),
        horizontal = side * (17 + ((i * 13) % 24)) * ease(u);
      const px = Math.cos(a) * 17,
        py = art.faceY + Math.sin(a) * 17;
      const ground = 22 + (i % 3) * 6;
      const arc = Math.sin(Math.PI * u),
        y = mix(py, ground, u * u) - arc * (8 + (i % 3) * 4);
      c.save();
      c.translate(px + horizontal + Math.sin(u * Math.PI * 2 + i) * arc * 4, y);
      c.rotate((side < 0 ? -1 : 1) * u * (1.2 + (i % 3) * 0.46));
      c.scale(1, 1 - u * 0.37);
      c.drawImage(art.pieces[2 + i], -width / 2 - px, -height / 2 - 9 - py, width, height);
      c.restore();
    }
    const drift = beat(t, 0.19, 0.95);
    if (drift > 0 && drift < 1) {
      c.globalAlpha *= Math.sin(drift * Math.PI) * 0.8;
      for (let i = 0; i < 12; i++) {
        const side = Math.sin(i * 5.7),
          x = side * (5 + drift * 37) + Math.sin(i + drift * 5) * 4;
        box(
          c,
          x,
          art.faceY - drift * (14 + ((i * 13) % 48)) + (i % 5) * 3,
          2,
          i % 3 ? 2 : 3,
          i % 3 ? '#d8c792' : '#f1d6c7'
        );
      }
    }
    c.restore();
  }

  function waterRing(c, x, y, t, width, color) {
    if (t <= 0 || t >= 1) return;
    const r = 3 + ease(t) * width;
    c.save();
    c.globalAlpha *= Math.sin(Math.PI * t) * (1 - 0.4 * t);
    c.strokeStyle = color;
    c.lineWidth = t < 0.4 ? 2 : 1;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.ellipse(x, y, r, Math.max(1, r * 0.23), 0, i * 2.1 + t * 0.3, i * 2.1 + 1.75 + t * 0.3);
      c.stroke();
    }
    c.restore();
  }

  function bellkeeper(c, d, t) {
    const state = artwork.get(d) || capture(d),
      b = state.body,
      original = state.water;
    const elapsed = ease(beat(t, 0.11, 0.76));
    const submerged = original.drop + (130 - original.drop) * elapsed * elapsed;
    const level = original.drop > 0 ? 18 : mix(104, 18, ease(beat(t, 0, 0.26)));
    c.save();
    waterRing(c, 0, 18, beat(t, 0, 0.68), 81, '#497a85');
    if (t < 0.81) {
      const surface = BELLKEEPER_PIXEL_BODY,
        art = surface.getContext('2d');
      art.setTransform(1, 0, 0, 1, 0, 0);
      art.clearRect(0, 0, surface.width, surface.height);
      art.save();
      art.translate(72, 72);
      art.scale(0.7, 0.7);
      const depth =
        original.stage === 'rise' ? 1 - original.u : original.stage === 'dive' ? original.u : 0;
      bellkeeperBodyParts(art, b, { stage: 'dive', u: mix(depth, 1, elapsed) });
      art.restore();
      c.save();
      c.beginPath();
      c.rect(-145, -150, 290, 150 + level);
      c.clip();
      c.translate(-Math.cos(b.bs.a || 0) * 9 * elapsed, submerged);
      c.rotate((Math.cos(b.bs.a || 0) < 0 ? -1 : 1) * 0.24 * elapsed);
      c.imageSmoothingEnabled = false;
      c.drawImage(surface, -144 / 1.4, -144 / 1.4, 144 / 0.7, 144 / 0.7);
      c.restore();
    }
    for (let i = 0; i < 4; i++)
      waterRing(
        c,
        Math.cos(i * 2.3) * 15,
        19 + (i % 2) * 3,
        beat(t, 0.16 + i * 0.091, 0.62 + i * 0.112),
        37 + i * 11,
        i % 2 ? '#9bc8c9' : '#527e89'
      );
    for (let i = 0; i < 14; i++) {
      const u = beat(t, 0.15 + (i % 7) * 0.059, 0.4 + (i % 7) * 0.073);
      if (u <= 0 || u >= 1) continue;
      const side = Math.sin(i * 7.72),
        x = side * (11 + 42 * u);
      const y = 19 + Math.cos(i * 3.3) * 6 - Math.sin(u * Math.PI) * (6 + ((i * 11) % 24));
      box(c, x, y, 2 + (i % 2), 2 + (i % 3), u < 0.6 ? '#bee2df' : '#6c9da8');
    }
    const bell = beat(t, 0.36, 0.81),
      bellAngle = b.bs.a || 0;
    if (bell > 0 && bell < 1 && original.drop < 16) {
      const side = Math.cos(bellAngle) < 0 ? -1 : 1;
      const hookX = Math.cos(bellAngle) * 13 + Math.sin(bellAngle) * 20;
      const hookY = Math.sin(bellAngle) * 13 - Math.cos(bellAngle) * 20;
      const openingDrop = (130 - original.drop) * Math.pow(ease(beat(0.36, 0.11, 0.76)), 2);
      const bob = Math.sin(Math.PI * bell);
      const x = hookX + side * 17 * bell,
        y = mix(hookY + openingDrop, 22, ease(bell)) - bob * 7;
      c.save();
      c.beginPath();
      c.rect(-130, -100, 260, 124);
      c.clip();
      c.translate(x, y + beat(bell, 0.72, 1) * 12);
      c.rotate(bellAngle * (1 - bell) + side * bob * 0.55);
      c.globalAlpha *= Math.min(1, bell * 10);
      box(c, -1, -5, 2, 5, '#856a39');
      box(c, -4, -1, 8, 6, '#a17d42');
      box(c, -6, 4, 12, 3, '#e5c47f');
      box(c, -2, 7, 4, 3, '#886032');
      box(c, -3, 0, 2, 4, '#ffe6a0');
      c.restore();
    }
    waterRing(c, 10, 23, beat(t, 0.64, 0.99), 62, '#c4b48a');
    c.restore();
  }

  function colossus(c, d, t) {
    const b = d.boss;
    let start = artwork.get(d);
    if (!start) artwork.set(d, (start = colossusBodyPose(b)));
    const vent = ease(beat(t, 0.02, 0.3)),
      fall = ease(beat(t, 0.29, 0.6));
    const settle = Math.sin(Math.PI * beat(t, 0.6, 0.68)),
      cool = ease(beat(t, 0.38, 0.78));
    const surface = COLOSSUS_PIXEL_BODY,
      art = surface.getContext('2d');
    const pose = {
      ...start,
      left: [mix(start.left[0], -3, fall), mix(start.left[1], 0, fall)],
      right: [mix(start.right[0], 4, fall), mix(start.right[1], 0, fall)],
      brace: mix(start.brace, 18, fall),
      head: mix(start.head, 9, fall),
      doors: mix(start.doors, 11, vent),
      elbowLeft: mix(start.elbowLeft, 13, vent),
      elbowRight: mix(start.elbowRight, 22, ease(beat(t, 0.16, 0.53))),
      wristLeft: mix(start.wristLeft, 46, fall),
      wristRight: mix(start.wristRight, 46, ease(beat(t, 0.38, 0.64))),
    };
    art.setTransform(1, 0, 0, 1, 0, 0);
    art.clearRect(0, 0, surface.width, surface.height);
    art.save();
    art.translate(72, 72);
    art.scale(0.7, 0.7);
    colossusBodyParts(art, b, pose);
    if (cool > 0) {
      const top = -8 + pose.brace,
        head = -51 + pose.head + pose.brace;
      art.globalAlpha = cool;
      box(art, -11, top, 22, 22, '#231b21');
      for (let i = 0; i < 3; i++)
        box(art, -8 + i * 6, top + 16 + (i % 2) * 2, 4, 3, cool < 0.65 ? '#a34d32' : '#62382d');
      box(art, -8, head + 9, 16, 4, '#44312c');
      box(art, -4, head + 10, 7, 1, '#8e5b3a');
    }
    art.restore();
    c.save();
    c.globalAlpha *= 1 - ease(beat(t, 0.81, 1));
    shadow(c, 0, 55, 43 + fall * 6, 9);
    c.save();
    c.translate(0, 59);
    c.transform(1, fall * 0.03, fall * 0.1, 1 - 0.24 * fall + 0.025 * settle, 0, 0);
    c.translate(0, -59);
    c.imageSmoothingEnabled = false;
    c.drawImage(surface, -144 / 1.4, -144 / 1.4, 144 / 0.7, 144 / 0.7);
    for (let i = 0; i < 12; i++) {
      const u = beat(t, 0.065 + (i % 6) * 0.031, 0.32 + (i % 6) * 0.054);
      if (u <= 0 || u >= 1) continue;
      const side = i < 6 ? -1 : 1,
        x = side * (22 + 11 * u) + Math.sin(i * 3.1 + u * 5) * 5;
      const y = -55 + pose.brace - u * (21 + ((i * 7) % 27));
      c.save();
      c.globalAlpha *= Math.sin(Math.PI * u) * 0.67;
      const w = 3 + Math.round(u * 7);
      box(c, x - w / 2, y, w, 4 + (i % 3), i % 2 ? '#9f988a' : '#766b65');
      box(c, x - 1, y - 2, 3, 2, '#c1b4a0');
      c.restore();
    }
    c.restore();
    for (let i = 0; i < 16; i++) {
      const launch = 0.23 + (i % 4) * 0.035,
        u = beat(t, launch, 0.68 + (i % 4) * 0.055);
      if (u <= 0) continue;
      const side = i % 2 ? -1 : 1,
        x = side * (4 + u * (16 + ((i * 13) % 53)));
      const y = 2 + u * u * (49 + (i % 4) * 4) - Math.sin(Math.PI * u) * (10 + ((i * 7) % 25));
      const rebound =
        Math.sin(Math.PI * beat(t, 0.68 + (i % 4) * 0.055, 0.78 + (i % 4) * 0.05)) * (3 + (i % 4));
      box(c, x, y - rebound, 3 + (i % 4), 3 + (i % 3), u < 0.69 ? '#bf622f' : '#63382d');
      box(c, x + 1, y - rebound, 2, 1, u < 0.7 ? '#ffe6a3' : '#bc7044');
    }
    c.restore();
  }
  function capture(d) {
    const b = d.boss;
    let state;
    if (d.id === 'warden') state = armor(b);
    else if (d.id === 'matriarch') state = flower(b);
    else if (d.id === 'colossus') state = colossusBodyPose(b);
    else if (d.id === 'bellkeeper')
      state = {
        body: { bs: { ...b.bs, mid: { ...b.bs.mid, clock: b.bs.mid?.clock ?? G.tAll } } },
        water: bellkeeperWaterPose(b),
      };
    if (state) artwork.set(d, state);
    return state;
  }
  return { capture, drawings: { warden, matriarch, bellkeeper, colossus } };
})();

function captureGuardianDeathEarly(d) {
  earlyGuardianDefeats.capture(d);
}

function drawGuardianDeathEarly(c, d, t) {
  const draw =
    Object.hasOwn(earlyGuardianDefeats.drawings, d.id) && earlyGuardianDefeats.drawings[d.id];
  if (typeof draw !== 'function') return false;
  draw(c, d, t);
  return true;
}

const quietGuardianFrames = new WeakMap();

function drawQuietGuardianFall(c, d, t, paint) {
  let poses = quietGuardianFrames.get(d);
  if (!poses) {
    poses = [0, 0.66, 1].map((time) => {
      const tile = document.createElement('canvas');
      tile.width = tile.height = 288;
      const ink = tile.getContext('2d');
      ink.translate(144, 144);
      paint(ink, d, time);
      return tile;
    });
    quietGuardianFrames.set(d, poses);
  }
  const second = t > 0.65;
  const blend = second ? (t - 0.65) / 0.35 : t / 0.65;
  const ease = blend * blend * (3 - 2 * blend);
  const alpha = c.globalAlpha;
  c.save();
  c.imageSmoothingEnabled = false;
  c.globalAlpha = alpha * (1 - ease);
  c.drawImage(poses[second ? 1 : 0], -144, -144);
  c.globalAlpha = alpha * ease;
  c.drawImage(poses[second ? 2 : 1], -144, -144);
  c.restore();
}
