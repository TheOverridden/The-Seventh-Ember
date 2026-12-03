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

  function wardenKneelingFrames(stance, facing) {
    const [lean, drop, leftStep, rightStep, reach, lift] = stance;
    const backStep = facing > 0 ? leftStep : -rightStep;
    const leadStep = facing > 0 ? rightStep : -leftStep;
    const poses = Array.from({ length: 23 }, (_, frame) => {
      const t = frame / 22;
      const lower = ease(beat(t, 0, 0.66));
      const bow = ease(beat(t, 0.49, 1));
      const plant = ease(beat(t, 0, 0.42));
      const hipX = mix(0.5 * facing * lean, 1.7, lower);
      const hipY = mix(30 + drop, 35.2, lower) + Math.sin(lower * Math.PI) * 0.45;
      const angle = 0.11 * lower + 0.15 * bow;
      const shoulder = [hipX + 11 + 14 * Math.sin(angle), hipY - 10.5];
      return {
        hipX,
        hipY,
        sine: Math.sin(angle),
        cosine: Math.cos(angle),
        lower,
        front: [
          [hipX + 5.2, hipY - 1],
          [mix(6 + leadStep * 0.45, 19.5, lower), mix(35 + drop * 0.4, 28.6, lower)],
          [mix(6 + leadStep, 19.7, plant), 39.1],
        ],
        back: [
          [hipX - 5, hipY - 1],
          [mix(-6 + backStep * 0.45, -7.2, lower), mix(35 + drop * 0.4, 38.8, lower)],
          [mix(-6 + backStep, -20.8, plant), mix(39.2, 37.9, lower)],
        ],
        bracing: [
          [mix(14 + facing * lean, shoulder[0], lower), mix(19 + drop, shoulder[1], lower)],
          [
            mix(15 + facing * (lean + reach * 0.35), 21, plant),
            mix(25 + drop + lift * 0.4, 26, plant),
          ],
          [mix(12 + facing * (lean + reach), 24.5, plant), mix(31 + drop + lift, 25.7, plant)],
        ],
        resting: [
          [hipX - 13, hipY - 10.6],
          [mix(-15, -15.2, lower), hipY - 4.8],
          [mix(-12, -8.5, lower), hipY - 2.5],
        ],
      };
    });
    const sprite = pxGen(76, 52, poses.length, (i, j, frame) => {
      const x = (i - 37.5) * facing;
      const y = j - 3;
      const { hipX, hipY, sine, cosine, lower, front, back, bracing, resting } = poses[frame];
      const leg = (joints, near) => {
        const [, [kx, ky], [fx, fy]] = joints;
        const cap = Math.abs(x - kx) + Math.abs(y - ky) * 1.25;
        if (cap < 3.7 && lower > 0.3) {
          if (y > ky + 1) return near ? '#405361' : '#344453';
          return near ? '#bac5bb' : '#899c9c';
        }
        if (Math.abs(y - fy - 1.3) < 1.5 && x > fx - 3.7 && x < fx + 5.4)
          return y > fy + 1.6 ? '#121b27' : near ? '#647883' : '#3a4657';
        if (y > 41.5) return null;
        return wardenArmorLimb(x, y, joints, near ? 3.7 : 3.3, ky);
      };
      const hand = wardenArmorLimb(x, y, bracing, 2.6, bracing[1][1]);
      if (hand) return hand;
      const offhand = wardenArmorLimb(x, y, resting, 2.6, resting[1][1]);
      if (offhand) return offhand;
      const bx = Math.round((x - hipX) * cosine + (y - hipY) * sine - 0.5) + 0.5;
      const by = Math.round(30 - (x - hipX) * sine + (y - hipY) * cosine);
      const plantedKnee = Math.abs(x - back[1][0]) + Math.abs(y - back[1][1]) * 1.9;
      if (lower > 0.62 && plantedKnee < 4.3 && y > hipY + 1.9)
        return y < back[1][1] ? '#90a2a1' : '#465a64';
      if (by >= 0 && by <= 33 && Math.abs(bx) < 20) {
        const plate = wardenArmorPixel(bx, by);
        if (plate) return plate;
      }
      const shin = leg(front, true) || leg(back, false);
      if (shin) return shin;
      const cape = x - hipX + lower * Math.max(0, y - 19) * 0.25;
      const hem = 10 + (y - 17) * 0.21;
      if (y >= 17 && y <= 40 && Math.abs(cape) < hem) {
        if (Math.abs(cape) > hem - 1.4 || y > 37 + (Math.abs(cape) % 3)) return '#121725';
        return Math.floor(cape + y) % 7 === 0 ? '#513c68' : '#252b42';
      }
      return null;
    });
    return sprite.frames;
  }

  function armor(b) {
    const pose = wardenPoseFrame(b);
    const sprite = SPR['wardenBody_' + pose.pose];
    const frame = Math.max(0, Math.min(sprite.frames.length - 1, pose.frame));
    const s = b.wb;
    const thrown = s.mode === 'reaping' && Number.isFinite(s.castX);
    const weapon = thrown ? wardenReturningGlaivePoint(b, Math.min(1.46, s.castAge || 0)) : null;
    const angle = thrown ? s.a + (s.castAge || 0) * Math.PI * 3.3 : (s.visualA ?? s.a ?? 0);
    const facing = Math.cos(s.a || 0) < 0 ? -1 : 1;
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
      upright: sprite.frames[frame],
      stance: WARDEN_POSES[pose.pose][frame],
      kneeling: null,
      shield,
      thrown,
      weapon,
      angle,
      facing,
    };
  }

  function warden(c, d, t) {
    let art = artwork.get(d);
    if (!art) artwork.set(d, (art = armor(d.boss)));
    const buckle = Math.sin(Math.PI * beat(t, 0.035, 0.29));
    const bend = beat(t, 0.28, 0.65);
    const plant = ease(beat(t, 0.18, 0.37));
    const { angle, facing } = art;
    const upright = -Math.PI / 2 - facing * 0.07;
    const turn = Math.atan2(Math.sin(upright - angle), Math.cos(upright - angle));
    c.save();
    shadow(c, -facing * 2, 34, 37 + 7 * bend, 7);
    c.imageSmoothingEnabled = false;
    c.save();
    const startScale = art.thrown ? 0.44 : 1;
    const startOffset = art.thrown ? -60 * startScale : 20;
    const startX = (art.thrown ? art.weapon.x - d.x : 0) + Math.cos(angle) * startOffset;
    const startY = (art.thrown ? art.weapon.y - d.y : -5) + Math.sin(angle) * startOffset;
    c.translate(mix(startX, facing * 55, plant), mix(startY, 36, plant));
    c.rotate(angle + turn * plant);
    const scale = mix(startScale, 0.65, plant);
    c.scale(scale, scale);
    drawWardenGlaive(c, -20, 0, 0, c.globalAlpha);
    c.restore();
    if (art.shield && SPR.wardenShield) {
      const lean = ease(beat(t, 0.08, 0.57));
      const shield = SPR.wardenShield;
      c.save();
      c.translate(mix(art.shield.x, -facing * 47, lean), mix(art.shield.y, 26, lean));
      c.rotate(art.shield.rotation - facing * 0.32 * lean);
      c.drawImage(shield.frames[0], -shield.W, -shield.H, shield.W * 2, shield.H * 2);
      c.restore();
    }
    const contact = Math.sin(Math.PI * beat(t, 0.57, 0.79));
    if (contact > 0) {
      for (let i = 0; i < 4; i++) {
        const px = -facing * (13 + i * 3 + contact * i * 4);
        box(c, px, 36 - contact * (3 + (i % 3)), i % 2 ? 2 : 3, 1, '#ab9a7d');
      }
    }
    if (bend === 0) {
      c.save();
      c.translate(Math.round(-facing * buckle * 9), Math.round(buckle * 4));
      c.rotate(-facing * buckle * .15);
      c.drawImage(art.upright, -57.2, -61.9, 114.4, 107.8);
      c.restore();
    } else {
      art.kneeling ||= wardenKneelingFrames(art.stance, facing);
      const frame = Math.round(bend * (art.kneeling.length - 1));
      c.drawImage(art.kneeling[frame], -83.6, -57.9, 167.2, 110.4);
      if (bend > 0.6) {
        const plate = Math.round(13 * facing);
        box(c, plate - 7, 13, 12, 3, "#697c88");
        box(c, plate - 3, 13, 9, 1, "#a8b4a7");
        box(c, plate + facing * 2, 0, 4, 1, "#d1b28d");
      }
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
    const art = artwork.get(d) || capture(d);
    const close = ease(beat(t, 0.12, 0.61)),
      grass = ease(beat(t, 0.42, 0.89));
    const width = 129,
      height = 103.2,
      originX = -width / 2,
      originY = -height / 2 - 9;
    const breathe = Math.sin(Math.PI * beat(t, 0.025, 0.22));
    shadow(c, 0, 27, 40, 10);
    for (let i = 0; i < 6; i++) {
      const side = i < 3 ? -1 : 1;
      const bow = ease(beat(t, 0.2 + i * 0.045, 0.61 + i * 0.047));
      c.save();
      c.translate(side * 24, 12);
      c.rotate(side * 0.18 * bow);
      c.scale(1 - 0.51 * bow, 1);
      c.drawImage(art.roots[i], originX - side * 24, originY - 12, width, height);
      c.restore();
    }
    for (let i = 0; i < 2; i++) {
      const [angle, length, bend] = art.arms[i],
        fold = ease(beat(t, 0.23 + i * 0.14, 0.61 + i * 0.13));
      const a = (d.boss.ms.a || 0) + angle,
        end = Math.cos(a) < 0 ? Math.PI - 0.18 : 0.18;
      const arc = Math.atan2(Math.sin(end - a), Math.cos(end - a));
      drawRootArm(c, art.origin, a + arc * fold, mix(length, 20, fold), 0.8, mix(bend, 6, fold));
    }
    c.drawImage(art.pieces[0], originX, originY, width, height);
    c.save();
    c.translate(0, art.faceY);
    c.scale(1 - 0.27 * close, 1 + 0.14 * breathe);
    c.drawImage(art.pieces[1], originX, originY - art.faceY, width, height);
    c.restore();
    for (let i = 0; i < 7; i++) {
      const a = (i * TAU) / 7,
        px = Math.cos(a) * 17,
        py = Math.sin(a) * 17;
      const tuck = ease(beat(t, 0.11 + (i % 4) * 0.045, 0.55 + (i % 4) * 0.05));
      c.save();
      c.translate(px * (1 - 0.67 * tuck), art.faceY + py * (1 - 0.5 * tuck) - 2 * breathe);
      c.rotate(Math.sin(a) * 0.58 * tuck);
      c.scale(1 - 0.24 * tuck, 1 - 0.07 * tuck);
      c.drawImage(art.pieces[2 + i], originX - px, originY - art.faceY - py, width, height);
      c.restore();
    }
    if (close > 0.23) {
      const q = ease(beat(close, 0.23, 0.88));
      const top = Math.round(art.faceY - 32 * q);
      c.save();
      c.globalAlpha *= q;
      c.fillStyle = '#314831';
      c.beginPath();
      c.moveTo(-18, art.faceY + 12);
      c.lineTo(-14, top + 11);
      c.lineTo(-4, top);
      c.lineTo(8, top + 1);
      c.lineTo(17, top + 14);
      c.lineTo(14, art.faceY + 12);
      c.lineTo(0, art.faceY + 24);
      c.closePath();
      c.fill();
      box(c, -9, top + 8, 4, 18, '#70874e');
      box(c, 0, top + 4, 6, 13, '#b88185');
      box(c, 4, top + 7, 4, 5, '#e3aaa6');
      box(c, -1, top + 18, 2, 15, '#a5a263');
      box(c, 5, top + 22, 3, 9, '#475e40');
      c.restore();
    }
    if (grass)
      for (let i = 0; i < 8; i++) {
        const y = 34 + (i % 3) * 4,
          x = (i % 2 ? 1 : -1) * (18 + 6 * i),
          sprout = ease(beat(grass, i * 0.04, 0.51 + i * 0.05));
        if (!sprout) continue;
        box(c, x - 1, y - 12 * sprout, 2, 12 * sprout, '#7d8f53');
        box(c, x - 2, y - 13 * sprout, 5, 3, '#d48d9e');
      }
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
      start = state.water;
    const side = Math.cos(b.bs.a || 0) < 0 ? -1 : 1;
    const turn = ease(beat(t, 0.06, 0.34)),
      swim = ease(beat(t, 0.25, 0.86)),
      dive = ease(beat(t, 0.35, 0.88));
    const x = side * swim * 102,
      y = start.drop + 78 * dive + Math.sin(swim * Math.PI) * -18;
    const waterline = mix(start.drop > 0 ? 18 : 97, 18, ease(beat(t, 0.21, 0.59)));
    const depth = start.stage === 'rise' ? 1 - start.u : start.stage === 'dive' ? start.u : 0;
    const surface = BELLKEEPER_PIXEL_BODY,
      art = surface.getContext('2d');
    if (t < 0.92) {
      art.setTransform(1, 0, 0, 1, 0, 0);
      art.clearRect(0, 0, surface.width, surface.height);
      art.save();
      art.translate(72, 72);
      art.scale(0.7, 0.7);
      const clock = b.bs.mid.clock;
      b.bs.mid.clock = clock + swim * 1.1;
      bellkeeperBodyParts(art, b, {
        stage: 'dive',
        u: mix(depth, Math.min(1, 0.3 + dive * 0.7), turn),
      });
      b.bs.mid.clock = clock;
      art.restore();
      c.save();
      c.beginPath();
      c.rect(-220, -144, 440, 144 + waterline);
      c.clip();
      c.translate(Math.round(x), Math.round(y));
      c.rotate(side * (0.2 * dive - 0.2 * Math.sin(turn * Math.PI)));
      c.drawImage(surface, -144 / 1.4, -144 / 1.4, 144 / 0.7, 144 / 0.7);
      c.restore();
    }
    for (let i = 0; i < 8; i++) {
      const u = beat(t, 0.24 + i * 0.062, 0.66 + i * 0.043);
      waterRing(c, side * (12 + i * 12), 18 + i * 3, u, 22 + i * 3, i % 2 ? '#b3d5cf' : '#638f9a');
    }
    for (let i = 0; i < 10; i++) {
      const age = beat(t, 0.43 + i * 0.025, 0.74 + i * 0.022);
      if (age <= 0 || age >= 1) continue;
      const px = side * (26 + i * 7 - 6 * age),
        py = 24 + (i % 4) - age * 15;
      c.save();
      c.globalAlpha *= Math.sin(age * Math.PI);
      box(c, px, py, 2 + (i % 3), 2, '#a7cdcb');
      c.restore();
    }
  }

  function colossus(c, d, t) {
    const b = d.boss,
      initial = artwork.get(d) || capture(d);
    const brace = ease(beat(t, 0.03, 0.24)),
      purge = ease(beat(t, 0.23, 0.43));
    const lock = ease(beat(t, 0.51, 0.72)),
      gauge = ease(beat(t, 0.71, 0.94));
    const position = {
      ...initial,
      left: [mix(initial.left[0], -5, brace), mix(initial.left[1], 0, brace)],
      right: [mix(initial.right[0], 5, brace), mix(initial.right[1], 0, brace)],
      brace: mix(initial.brace, 2, brace),
      head: mix(initial.head, -4, brace),
      doors: mix(mix(initial.doors, 14, purge), 0, lock),
      elbowLeft: mix(initial.elbowLeft, 4, brace),
      elbowRight: mix(initial.elbowRight, 7 + 12 * purge - 9 * lock, brace),
      wristLeft: mix(initial.wristLeft, 37, brace),
      wristRight: mix(initial.wristRight, 34 + 10 * lock, brace),
    };
    const surface = COLOSSUS_PIXEL_BODY,
      ink = surface.getContext('2d');
    ink.setTransform(1, 0, 0, 1, 0, 0);
    ink.clearRect(0, 0, surface.width, surface.height);
    ink.save();
    ink.translate(72, 72);
    ink.scale(0.7, 0.7);
    colossusBodyParts(ink, b, position);
    if (lock) {
      ink.save();
      ink.globalAlpha *= lock;
      box(ink, -13, 0 + position.brace, 26, 18, '#2b2428');
      box(ink, -13, 1 + position.brace, 26, 2, '#9f7050');
      box(ink, -1, 2 + position.brace, 2, 15, '#16151d');
      box(ink, -7, 8 + position.brace, 14, 5, '#483941');
      for (let i = 0; i < 4; i++)
        box(ink, -6 + i * 4, 9 + position.brace, 2, 2, gauge * 4 + i >= 4 ? '#745541' : '#eea55d');
      ink.restore();
    }
    ink.restore();
    shadow(c, 0, 53, 45, 9);
    c.drawImage(surface, -144 / 1.4, -144 / 1.4, 144 / 0.7, 144 / 0.7);
    if (lock > 0) {
      for (const side of [-1, 1]) {
        const x = side * 48,
          y = 34;
        box(c, x - 4, y, 8, 13 * lock, '#372c29');
        box(c, x - 3, y + 1, 2, 10 * lock, '#9c7555');
        box(c, x - 7, y + 13 * lock, 14, 4, '#a07153');
      }
    }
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
  let record = quietGuardianFrames.get(d);
  if (!record) {
    const action = d.archive ? d.bodyDuration / d.duration : 1;
    const times = d.archive
      ? [0, 0.31 * action, 0.58 * action, 0.82 * action, action, 1]
      : [0, 0.31, 0.58, 0.82, 1];
    record = { times, poses: [] };
    quietGuardianFrames.set(d, record);
  }
  const { times, poses } = record;
  const right = times.findIndex((time) => time > t);
  const index = right < 0 ? times.length - 1 : Math.max(0, right - 1);
  function image(i) {
    if (!poses[i]) {
      const tile = document.createElement('canvas');
      tile.width = tile.height = 416;
      const ink = tile.getContext('2d');
      ink.translate(208, 208);
      paint(ink, d, times[i]);
      poses[i] = tile;
    }
    return poses[i];
  }
  const speed = right < 0 ? 0 : clamp((t - times[right] + 0.069) / 0.069, 0, 1);
  const fade = speed * speed * (3 - 2 * speed);
  const alpha = c.globalAlpha;
  c.save();
  c.imageSmoothingEnabled = false;
  c.globalAlpha = alpha * (1 - fade);
  c.drawImage(image(index), -208, -208);
  if (fade > 0) {
    c.globalAlpha = alpha * fade;
    c.drawImage(image(right), -208, -208);
  }
  c.restore();
}
