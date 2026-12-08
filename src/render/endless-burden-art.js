'use strict';

const BURDEN_RED = {
  shade: '#30131f',
  dark: '#581e30',
  red: '#b9394e',
  bright: '#f96869',
  core: '#ffe1b1',
  steel: '#554344',
  brass: '#ae775a',
};

function burdenPolygon(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function burdenStroke(ctx, points, color, width = 1) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function burdenRing(ctx, radius, color, width = 1) {
  if (radius <= 0) return;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, TAU);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function burdenSpark(ctx, x, y, color, size = 2) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), size, size);
}

function drawBurdenEmitter(ctx, x, facing, width, active, progress) {
  const { shade, dark, red, bright, core, steel, brass } = BURDEN_RED;
  const frame = Math.max(8, width + 3);
  ctx.save();
  ctx.translate(x, 0);
  ctx.scale(facing, 1);
  burdenPolygon(
    ctx,
    [
      [-13, -frame + 3],
      [-9, -frame],
      [6, -frame],
      [10, -frame + 4],
      [10, frame - 4],
      [6, frame],
      [-9, frame],
      [-13, frame - 3],
    ],
    shade
  );
  burdenPolygon(
    ctx,
    [
      [-9, -frame + 2],
      [4, -frame + 2],
      [8, -frame + 6],
      [8, frame - 6],
      [4, frame - 2],
      [-9, frame - 2],
    ],
    steel
  );
  ctx.fillStyle = brass;
  ctx.fillRect(-10, -frame + 2, 2, frame * 2 - 4);
  ctx.fillRect(-5, -frame + 3, 8, 1);
  ctx.fillStyle = dark;
  ctx.fillRect(-5, -5, 13, 10);
  ctx.fillStyle = active ? bright : red;
  ctx.fillRect(-4, -2, 13, 4);
  ctx.fillStyle = active ? core : progress > 0.6 ? bright : brass;
  ctx.fillRect(4, -1, 6, 2);
  for (let i = 0; i < 3; i++) {
    const lit = active || progress > (i + 1) * 0.23;
    burdenSpark(ctx, -5 + i * 4, -frame + 5, lit ? bright : shade);
    burdenSpark(ctx, -5 + i * 4, frame - 7, lit ? red : shade);
  }
  ctx.restore();
}

function drawWallBurdenSpikes(ctx, h, active, progress, width, half) {
  const { shade, dark, red, bright, core } = BURDEN_RED;
  drawBurdenEmitter(ctx, -half, 1, width, active, progress);
  if (!active) {
    const reach = 5 + 11 * progress;
    burdenPolygon(
      ctx,
      [
        [-half + 5, -width + 2],
        [-half + reach, 0],
        [-half + 5, width - 2],
      ],
      red
    );
    ctx.setLineDash([4, 7]);
    burdenStroke(
      ctx,
      [
        [-half + 12, 0],
        [half, 0],
      ],
      '#f3a486',
      1.5
    );
    ctx.setLineDash([]);
    return;
  }
  const length = endlessSpikeLength(h),
    end = -half + length;
  if (length < 1) return;
  ctx.fillStyle = shade;
  ctx.fillRect(-half, -3, length, 6);
  ctx.fillStyle = dark;
  ctx.fillRect(-half, 1, length, 3);
  const pitch = 27;
  for (let x = -half + 3; x < end; x += pitch) {
    const tip = Math.min(end, x + 36);
    const elbow = Math.min(tip, x + 8);
    burdenPolygon(
      ctx,
      [
        [x, -width + 1],
        [elbow, -width + 2],
        [tip, 0],
        [elbow, width - 2],
        [x, width - 1],
        [x + 2, 0],
      ],
      shade
    );
    burdenPolygon(
      ctx,
      [
        [x + 1, -width + 1],
        [elbow, -width + 1],
        [tip, 0],
        [x + 3, 1],
      ],
      red
    );
    burdenPolygon(
      ctx,
      [
        [elbow, -width + 2],
        [tip, 0],
        [elbow + 1, -2],
      ],
      bright
    );
    burdenPolygon(
      ctx,
      [
        [x + 3, 1],
        [tip, 0],
        [elbow, width - 2],
        [x + 3, width - 1],
      ],
      dark
    );
    if (tip - x > 8) burdenSpark(ctx, elbow, -width + 2, core, 1);
  }
}

function drawBurdenBeam(ctx, h, active, progress) {
  const { shade, dark, red, bright, core } = BURDEN_RED;
  const half = (h.length || 600) / 2,
    width = h.width || 9;
  if (h.skin === 'wall-spike') return drawWallBurdenSpikes(ctx, h, active, progress, width, half);

  const left = -half + 7,
    right = half - 7;
  const phase = save.motion ? 0 : Math.floor(h.age * 27);
  if (active) {
    ctx.fillStyle = shade;
    ctx.fillRect(left, -width, right - left, width * 2);
    ctx.fillStyle = dark;
    ctx.fillRect(left, -width + 2, right - left, width * 2 - 4);
    ctx.fillStyle = red;
    ctx.fillRect(left, -width * 0.51, right - left, width * 1.02);
    ctx.fillStyle = bright;
    ctx.fillRect(left, -2.5, right - left, 5);
    ctx.fillStyle = core;
    ctx.fillRect(left, -1, right - left, 2);
  }
  const pitch = save.quality === 'light' ? 40 : 27;
  for (let x = left + (phase % pitch); x < right - 3; x += pitch) {
    const tip = Math.min(right, x + 10);
    for (const side of [-1, 1]) {
      const outer = side * (width - 1);
      burdenStroke(
        ctx,
        [
          [x, outer],
          [x + 4, side * (width - 4)],
          [tip, side * (width - 4)],
        ],
        active ? bright : '#ed8d7d',
        active ? 1 : 1.5
      );
      if (active && (Math.floor((x - left) / pitch) + phase) % 3 === 0)
        burdenSpark(ctx, x + 5, outer + side * 3, red);
    }
    if (!active || Math.floor((x - left) / pitch) % 2 === 0) {
      ctx.fillStyle = active ? '#fff5d3' : progress > 0.65 ? '#ffc0a0' : '#ed8d7d';
      ctx.fillRect(x, -1, active ? 5 : 9, active ? 1 : 2);
    }
  }
  drawBurdenEmitter(ctx, -half, 1, width, active, progress);
  drawBurdenEmitter(ctx, half, -1, width, active, progress);
}

function drawBurdenRotor(ctx, h, active, progress) {
  const { shade, dark, red, bright, core, brass } = BURDEN_RED;
  const arms = h.arms || 2;
  ctx.save();
  for (let i = 0; i < (arms % 2 ? arms : arms / 2); i++) {
    drawBurdenBeam(ctx, h, active, progress);
    ctx.rotate(TAU / arms);
  }
  ctx.restore();
  const radius = (h.width || 8) + 8;
  const facets = Array.from({ length: 8 }, (_, i) => {
    const a = (i * TAU) / 8;
    return [Math.cos(a) * radius, Math.sin(a) * radius];
  });
  burdenPolygon(ctx, facets, shade);
  burdenRing(ctx, radius - 3, brass, 2);
  burdenRing(ctx, radius - 6, dark, 2);
  burdenPolygon(
    ctx,
    [
      [0, -7],
      [6, 0],
      [0, 7],
      [-6, 0],
    ],
    active ? bright : red
  );
  burdenSpark(ctx, -1, -1, active ? core : '#d5826a', 3);
  for (let i = 0; i < 4; i++) {
    const a = (i * TAU) / 4 + Math.PI / 4;
    burdenSpark(ctx, Math.cos(a) * (radius - 4) - 1, Math.sin(a) * (radius - 4), brass);
  }
}

function drawBurdenGround(ctx, h, active, q) {
  const { shade, dark, red, bright, core, brass } = BURDEN_RED;
  const r = h.radius || 24,
    sigil = h.type === 'sigil',
    roots = h.type === 'roots';
  const fall = h.type === 'fall';
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, TAU);
  ctx.fillStyle = active ? '#6c2c3b80' : '#401f2b66';
  ctx.fill();
  burdenRing(ctx, r, active ? red : brass, active ? 2 : 1);
  if (sigil || fall) burdenRing(ctx, r - 5, active ? bright : '#98634f');
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8,
      x = Math.cos(a),
      y = Math.sin(a);
    burdenStroke(
      ctx,
      [
        [x * (r - 2), y * (r - 2)],
        [x * (r - 7), y * (r - 7)],
      ],
      active ? bright : brass,
      2
    );
    if (sigil) {
      const d = r * 0.57,
        bx = x * d,
        by = y * d;
      burdenStroke(
        ctx,
        [
          [bx + y * 3, by - x * 3],
          [bx - x * 4 + y * 3, by - y * 4 - x * 3],
          [bx - x * 4 - y * 2, by - y * 4 + x * 2],
        ],
        active ? core : red
      );
    } else if (roots || h.type === 'zone') {
      const spread = active ? Math.min(1, 0.7 + q * 2) : 0.38 + q * 0.25;
      const xEnd = x * r * spread,
        yEnd = y * r * spread;
      const mx = xEnd * 0.57 + y * 4,
        my = yEnd * 0.57 - x * 4;
      burdenStroke(
        ctx,
        [
          [0, 0],
          [mx, my],
          [xEnd, yEnd],
        ],
        shade,
        roots ? 6 : 4
      );
      burdenStroke(
        ctx,
        [
          [0, 0],
          [mx, my],
          [xEnd, yEnd],
        ],
        active ? bright : red,
        2
      );
      burdenStroke(
        ctx,
        [
          [mx, my],
          [mx + x * 6 - y * 5, my + y * 6 + x * 5],
        ],
        active ? red : brass,
        1
      );
      if (active) burdenSpark(ctx, xEnd, yEnd, i % 2 ? core : red);
    } else if (active) {
      const reach = r * (0.32 + q * 0.52);
      burdenStroke(
        ctx,
        [
          [x * r * 0.19, y * r * 0.19],
          [x * reach + y * 4, y * reach - x * 4],
        ],
        i % 2 ? red : bright,
        2
      );
      burdenSpark(ctx, x * reach, y * reach, brass, (i % 2) + 2);
    }
  }
  if (fall && !active) {
    const y = -95 + 83 * q;
    burdenPolygon(
      ctx,
      [
        [-3, y - 19],
        [4, y - 12],
        [7, y],
        [1, y + 7],
        [-5, y + 4],
      ],
      dark
    );
    burdenPolygon(
      ctx,
      [
        [-2, y - 10],
        [4, y - 5],
        [4, y + 1],
        [0, y + 5],
        [-2, y + 1],
      ],
      bright
    );
    burdenSpark(ctx, 0, y + 1, core);
  }
  const knot = Math.max(5, r * 0.2);
  burdenPolygon(
    ctx,
    [
      [0, -knot],
      [knot, 0],
      [0, knot],
      [-knot, 0],
    ],
    active ? red : shade
  );
  burdenPolygon(
    ctx,
    [
      [0, -3],
      [3, 0],
      [0, 3],
      [-3, 0],
    ],
    active ? core : brass
  );
}

function drawBurdenToll(ctx, h, active, q) {
  const { shade, dark, red, bright, core, brass } = BURDEN_RED;
  const r = active ? lerp(h.radius || 0, h.endRadius || 180, q) : h.radius || 10;
  const width = h.width || 9;
  burdenRing(ctx, r, shade, active ? width * 2 : width);
  burdenRing(ctx, r, active ? red : dark, active ? width : 2);
  burdenRing(ctx, r + width * 0.52, active ? bright : brass, active ? 2 : 1);
  burdenRing(ctx, r - width * 0.52, active ? '#e79476' : brass);
  const segments = clamp(Math.ceil(r / 6), 8, 26);
  for (let i = 0; i < segments; i++) {
    const a = (i * TAU) / segments,
      x = Math.cos(a),
      y = Math.sin(a);
    const lx = x * r,
      ly = y * r;
    burdenStroke(
      ctx,
      [
        [lx - y * 3, ly + x * 3],
        [lx + y * 3, ly - x * 3],
      ],
      active && i % 4 === 0 ? core : brass,
      active ? 2 : 1
    );
  }
}

function drawBurdenRunner(ctx, h, active) {
  const { shade, dark, red, bright, core, brass } = BURDEN_RED;
  const r = h.radius || 7;
  if (h.type === 'hound') {
    const gait = save.motion ? 0 : Math.floor(h.age * 15) % 4;
    const stride = [0, 5, 1, -4][gait];
    ctx.scale(r / 15, r / 15);
    burdenPolygon(
      ctx,
      [
        [-22, 6],
        [-26, 2],
        [-18, 1],
        [-15, -5],
        [-7, -6],
        [0, -2],
        [6, -7],
        [6, -15],
        [11, -9],
        [14, -12],
        [15, -4],
        [21, 0],
        [18, 5],
        [12, 6],
        [8, 9],
        [5, 6],
        [-5, 7],
        [-12, 4],
      ],
      shade
    );
    burdenPolygon(
      ctx,
      [
        [-22, 3],
        [-15, 0],
        [-11, -5],
        [-5, -5],
        [0, -2],
        [6, -6],
        [7, -12],
        [11, -8],
        [14, -9],
        [14, -3],
        [19, 1],
        [14, 4],
        [6, 6],
        [-4, 4],
        [-13, 4],
      ],
      active ? '#ab4a5c' : dark
    );
    burdenStroke(
      ctx,
      [
        [-20, 3],
        [-10, -2],
        [-2, 1],
        [5, -3],
        [10, -2],
        [14, 0],
      ],
      active ? bright : brass,
      2
    );
    burdenStroke(
      ctx,
      [
        [-11, 3],
        [-12 + stride, 10],
        [-7 + stride, 13],
      ],
      red,
      2
    );
    burdenStroke(
      ctx,
      [
        [5, 4],
        [3 - stride, 10],
        [9 - stride, 13],
      ],
      bright,
      2
    );
    burdenSpark(ctx, 12, -3, core, 2);
    burdenSpark(ctx, 16, 3, '#fcbf9b');
    burdenSpark(ctx, -28, 6, red);
    burdenSpark(ctx, -34, 4, dark);
    return;
  }
  burdenPolygon(
    ctx,
    [
      [-r * 3, 0],
      [-r * 1.5, -r * 0.63],
      [r * 0.3, -r],
      [r * 1.5, 0],
      [r * 0.3, r],
      [-r * 1.5, r * 0.63],
    ],
    shade
  );
  burdenPolygon(
    ctx,
    [
      [-r * 2.7, 0],
      [-r * 0.9, -r * 0.55],
      [r * 0.3, -r * 0.68],
      [r * 1.4, 0],
      [r * 0.3, r * 0.6],
      [-r, r * 0.52],
    ],
    active ? red : dark
  );
  burdenStroke(
    ctx,
    [
      [-r * 1.65, 0],
      [r * 0.76, -1],
      [r * 1.42, 0],
    ],
    active ? core : brass,
    2
  );
  burdenSpark(ctx, -r * 3.6, -1, active ? bright : red);
}

function endlessWheelDrawHazards(ctx) {
  if (!endlessWheelActive()) return;
  const rt = endlessWheelRuntime(),
    veiled = endlessBurdenRank('veiledIntent') === 3;
  for (const h of rt.hazards) {
    const reach = Math.max((h.length || 0) / 2, h.radius || 0, h.endRadius || 0, 50);
    if (!combatVisualVisible(h.x, h.y, reach + 35)) continue;
    const active = h.age >= h.delay && h.age <= h.delay + h.life;
    const past = h.age > h.delay + h.life;
    const q =
      active || past
        ? clamp((h.age - h.delay) / Math.max(0.01, h.life), 0, 1)
        : clamp(h.age / Math.max(0.01, h.delay), 0, 1);
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.globalAlpha *= past
      ? 0.17 * clamp(1 - (h.age - h.delay - h.life) / 0.1, 0, 1)
      : active
        ? 0.97
        : (0.43 + 0.22 * q) * (veiled && q < 0.5 ? 0.62 : 1);
    if (h.type === 'ring') drawBurdenToll(ctx, h, active, q);
    else if (h.type === 'line') {
      ctx.rotate(h.angle || 0);
      drawBurdenBeam(ctx, h, active, q);
    } else if (h.type === 'rotor') {
      ctx.rotate((h.angle || 0) + h.age * (h.turn || 0.6));
      drawBurdenRotor(ctx, h, active, q);
    } else if (h.type === 'hound' || h.type === 'dart') {
      ctx.rotate(Math.atan2(h.vy || 0, h.vx || 1));
      drawBurdenRunner(ctx, h, active);
    } else drawBurdenGround(ctx, h, active, q);
    ctx.restore();
  }
}

function endlessWheelDrawLinks(ctx) {
  for (const e of G.enemies) {
    if (e.dead) continue;
    for (const [key, color, flash] of [
      ['wheelLink', '#89abac', '#d7ede5'],
      ['wheelFuneral', '#b66375', '#f5a1a7'],
    ]) {
      const uid = e[key];
      if (!Number.isInteger(uid) || e.uid >= uid) continue;
      const mate = G.enemies.find((o) => o.uid === uid && !o.dead);
      if (!mate) continue;
      const dx = mate.x - e.x,
        dy = mate.y - e.y,
        length = Math.hypot(dx, dy);
      if (
        length <= e.r + mate.r ||
        !combatVisualVisible((e.x + mate.x) / 2, (e.y + mate.y) / 2, length / 2)
      )
        continue;
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(Math.atan2(dy, dx));
      const start = e.r * 0.55,
        end = length - mate.r * 0.55;
      ctx.globalAlpha *= 0.85;
      burdenStroke(
        ctx,
        [
          [start, 1],
          [end, 1],
        ],
        '#201720',
        4
      );
      const drift = save.motion ? 0 : Math.floor(G.tAll * 12);
      for (let x = start + (drift % 14); x < end - 5; x += 14) {
        burdenStroke(
          ctx,
          [
            [x, 0],
            [x + 3, -3],
            [x + 7, 0],
            [x + 3, 3],
            [x, 0],
          ],
          color
        );
        burdenSpark(ctx, x + 7, -1, flash);
      }
      ctx.restore();
    }
  }
}

function drawBurdenBanner(ctx, r, time, fallen = false) {
  const sway = Math.round(Math.sin(time * 4) * 3);
  const top = -r - (fallen ? 17 : 24);
  ctx.fillStyle = '#211318';
  ctx.fillRect(-2, top - 2, 5, 37);
  ctx.fillStyle = '#b58056';
  ctx.fillRect(-1, top - 5, 2, 39);
  burdenPolygon(
    ctx,
    [
      [2, top],
      [23, top + 2],
      [22 + sway, top + 11],
      [16, top + 18],
      [2, top + 15],
    ],
    '#391725'
  );
  burdenPolygon(
    ctx,
    [
      [3, top + 2],
      [21, top + 4],
      [19 + sway, top + 11],
      [16, top + 14],
      [3, top + 13],
    ],
    '#833245'
  );
  burdenStroke(
    ctx,
    [
      [3, top + 3],
      [12, top + 4],
      [21, top + 5],
    ],
    '#de817b'
  );
  burdenPolygon(
    ctx,
    [
      [10, top + 5],
      [13, top + 8],
      [10, top + 11],
      [7, top + 8],
    ],
    '#ddb080'
  );
}

function drawBurdenShade(ctx, x, y, r, facing, time) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.globalAlpha *= 0.64;
  const skirt = Math.floor(time * 8) % 3;
  burdenPolygon(
    ctx,
    [
      [-r * 0.85, r * 0.6],
      [-r * 0.62, -r * 0.41],
      [-r * 0.31, -r * 0.82],
      [r * 0.28, -r * 0.8],
      [r * 0.64, -r * 0.37],
      [r * 0.74, r * 0.39],
      [r * 0.45, r * 0.61],
      [r * 0.3, r * 0.37 + skirt],
      [-r * 0.08, r * 0.7],
      [-r * 0.28, r * 0.46],
      [-r * 0.55, r * 0.64],
    ],
    '#262034'
  );
  burdenStroke(
    ctx,
    [
      [-r * 0.76, r * 0.44],
      [-r * 0.62, -r * 0.39],
      [-r * 0.3, -r * 0.78],
      [r * 0.28, -r * 0.76],
      [r * 0.6, -r * 0.35],
    ],
    '#9a88b9',
    2
  );
  burdenSpark(ctx, r * 0.07, -r * 0.33, '#c5b9de', 2);
  burdenSpark(ctx, r * 0.32, -r * 0.33, '#eee0e2', 2);
  burdenSpark(ctx, -r, r * 0.43, '#695980', 2);
  ctx.restore();
}

function endlessWheelDrawMarks(ctx) {
  const t = save.motion ? 0 : G.tAll;
  for (const flag of endlessWheelRuntime().fallenStandards || []) {
    if (!combatVisualVisible(flag.x, flag.y, 45)) continue;
    ctx.save();
    ctx.translate(flag.x, flag.y);
    ctx.globalAlpha *= Math.min(0.86, flag.time / 1.5);
    ctx.rotate(0.5);
    drawBurdenBanner(ctx, 8, t, true);
    ctx.restore();
  }
  for (const e of G.enemies) {
    if (e.dead || !combatVisualVisible(e.x, e.y, e.r + 55)) continue;
    const aura = e.wheelWitness || e.wheelMourning || e.wheelFamine;
    const stamp = e.wheelGatekeeper
      ? 'gate'
      : e.wheelHunter
        ? 'hunt'
        : e.wheelAudience
          ? 'audience'
          : e.wheelBrood
            ? 'brood'
            : e.wheelMimic
              ? 'mimic'
              : e.wheelReturned || e.wheelFalseDouble
                ? 'shade'
                : e.wheelFlameKeeper
                  ? 'flame'
                  : '';
    if (
      !stamp &&
      !aura &&
      !e.wheelQuarry &&
      !e.wheelCrown &&
      !e.wheelCollector &&
      !e.wheelStandard &&
      !e.wheelArmor &&
      !e.wheelThorn &&
      !e.wheelFalse
    )
      continue;
    const { r } = e;
    ctx.save();
    ctx.translate(e.x, e.y);
    if (aura) {
      ctx.save();
      ctx.scale(1, 0.4);
      burdenRing(ctx, r + 8, '#522739', 5);
      ctx.setLineDash([6, 8]);
      ctx.lineDashOffset = -Math.floor(t * 14);
      burdenRing(ctx, r + 8, '#d16668', 2);
      ctx.restore();
    }
    if (e.wheelFalse && !e.wheelFalseWoke) {
      const a = t * 0.7 + ((e.uid || 0) % TAU);
      for (const side of [-1, 1])
        drawBurdenShade(
          ctx,
          Math.cos(a) * (r + 16) * side,
          Math.sin(a) * (r + 9) * side,
          r,
          side,
          t
        );
    }
    if (e.wheelQuarry || e.wheelArmor || e.wheelThorn) {
      const edges = e.wheelThorn ? 6 : 4;
      for (let i = 0; i < edges; i++) {
        ctx.save();
        const a = (i * TAU) / edges + (e.wheelArmor ? Math.PI / 4 : t * 0.31);
        ctx.rotate(a);
        const pos = r + (e.wheelThorn ? 3 : 7);
        if (e.wheelThorn) {
          burdenPolygon(
            ctx,
            [
              [pos, -5],
              [pos + 13, -1],
              [pos + 7, 4],
              [pos, 2],
            ],
            '#64273c'
          );
          burdenStroke(
            ctx,
            [
              [pos, -4],
              [pos + 13, -1],
            ],
            '#f28d86',
            2
          );
        } else if (e.wheelArmor) {
          burdenPolygon(
            ctx,
            [
              [pos, -6],
              [pos + 6, -4],
              [pos + 6, 4],
              [pos, 6],
              [pos - 2, 2],
              [pos - 2, -2],
            ],
            '#ae8752'
          );
          burdenStroke(
            ctx,
            [
              [pos + 1, -5],
              [pos + 4, -3],
              [pos + 4, 3],
            ],
            '#efd5a0',
            2
          );
          burdenSpark(ctx, pos, -1, '#644631');
        } else {
          burdenStroke(
            ctx,
            [
              [pos - 1, -5],
              [pos + 4, -5],
              [pos + 7, -1],
              [pos + 7, 1],
              [pos + 4, 5],
              [pos - 1, 5],
            ],
            '#fa8e7d',
            2
          );
          if (e.wheelQuarryHaste) burdenSpark(ctx, pos + 9, -1, '#fce1a1', 3);
        }
        ctx.restore();
      }
    }
    if (e.wheelCollector) {
      const loaded = e.wheelStore || Object.keys(e.wheelCargo || {}).length;
      for (let i = 0; i < 3; i++) {
        const a = (i * TAU) / 3 + t * 1.2;
        const x = Math.cos(a) * (r + 12),
          y = Math.sin(a) * (r + 9);
        burdenPolygon(
          ctx,
          [
            [x, y - 5],
            [x + 4, y],
            [x, y + 5],
            [x - 4, y],
          ],
          '#583b60'
        );
        burdenPolygon(
          ctx,
          [
            [x, y - 4],
            [x + 3, y],
            [x, y + 3],
            [x - 2, y],
          ],
          loaded ? '#e4be8d' : '#b594c1'
        );
        burdenSpark(ctx, x - 1, y - 2, '#f8e6da', 1);
      }
    }
    if (e.wheelStandard) {
      ctx.save();
      ctx.translate(r + 9, 0);
      drawBurdenBanner(ctx, r, t);
      ctx.restore();
    }
    const y = -r - 15;
    if (e.wheelCrown) {
      burdenPolygon(
        ctx,
        [
          [-11, y + 4],
          [-12, y - 8],
          [-5, y - 3],
          [0, y - 11],
          [5, y - 3],
          [12, y - 8],
          [11, y + 4],
          [7, y + 6],
          [-7, y + 6],
        ],
        '#523026'
      );
      burdenPolygon(
        ctx,
        [
          [-9, y + 3],
          [-10, y - 5],
          [-5, y],
          [0, y - 8],
          [5, y],
          [10, y - 5],
          [9, y + 3],
        ],
        '#da9955'
      );
      burdenSpark(ctx, -1, y - 2, '#fce2a0', 2);
      burdenStroke(
        ctx,
        [
          [-8, y + 3],
          [8, y + 3],
        ],
        '#ffce86',
        2
      );
    } else if (stamp) {
      const hue =
        stamp === 'shade' || stamp === 'mimic'
          ? '#b894cb'
          : stamp === 'brood'
            ? '#b7ba75'
            : '#e9a976';
      burdenPolygon(
        ctx,
        [
          [0, y - 6],
          [6, y],
          [0, y + 6],
          [-6, y],
        ],
        '#34202c'
      );
      const points = {
        gate: [
          [-4, 2],
          [-4, -3],
          [4, -3],
          [4, 2],
        ],
        hunt: [
          [-4, 2],
          [0, -3],
          [4, 2],
        ],
        audience: [
          [-4, -1],
          [-2, 2],
          [2, 2],
          [4, -1],
        ],
        brood: [
          [-3, 2],
          [0, -2],
          [3, 2],
        ],
        mimic: [
          [-4, 1],
          [3, -3],
          [1, 1],
          [4, 2],
        ],
        shade: [
          [-3, 0],
          [0, -3],
          [3, 0],
          [0, 3],
          [-3, 0],
        ],
        flame: [
          [-3, 2],
          [0, -4],
          [3, 2],
        ],
      }[stamp];
      burdenStroke(
        ctx,
        points.map(([x, v]) => [x, v + y]),
        hue,
        1.5
      );
    }
    ctx.restore();
  }
}

function drawBurdenProjectiles(ctx) {
  for (const b of G.ebul) {
    if ((!b.wheelPale && !b.wheelHeld) || !combatVisualVisible(b.x, b.y, 20)) continue;
    ctx.save();
    ctx.translate(b.x, b.y);
    if (b.wheelHeld) {
      ctx.rotate((save.motion ? 0 : b.wheelFreeze) * 2);
      burdenStroke(
        ctx,
        [
          [-2, -9],
          [2, -9],
          [9, -2],
          [9, 2],
          [2, 9],
          [-2, 9],
          [-9, 2],
          [-9, -2],
          [-2, -9],
        ],
        '#a98cbf',
        2
      );
      burdenSpark(ctx, -1, -1, '#fff0d8', 3);
    } else {
      ctx.rotate(Math.atan2(b.vy, b.vx));
      burdenPolygon(
        ctx,
        [
          [-7, 0],
          [-1, -4],
          [5, -2],
          [6, 0],
          [5, 2],
          [-1, 4],
        ],
        '#735477'
      );
      burdenPolygon(
        ctx,
        [
          [-4, 0],
          [0, -2],
          [5, 0],
          [0, 2],
        ],
        '#edd1dc'
      );
      burdenSpark(ctx, -10, -1, '#c396bd', 2);
    }
    ctx.restore();
  }
}

function drawBurdenCurrent(ctx) {
  const rank = endlessBurdenRank('deepCurrent');
  if (!rank) return;
  const current = endlessWheelRoom();
  if (!current) return;
  const a = endlessCurrentAngle(current.index);
  const { room } = current;
  const turn = save.motion ? 1 : 1 + G.tAll;
  ctx.save();
  ctx.globalAlpha *= 0.3 + rank * 0.07;
  for (let y = room.y + 1.2; y < room.y + room.h - 0.8; y += 2)
    for (let x = room.x + 1.2; x < room.x + room.w - 0.8; x += 2) {
      const px = x * TILE,
        py = y * TILE;
      if (!combatVisualVisible(px, py, 25) || solidPx(G.world, px, py)) continue;
      const shift = ((turn * 16 + x * 8 + y * 4) % 26) - 13;
      ctx.save();
      ctx.translate(px + Math.cos(a) * shift, py + Math.sin(a) * shift);
      ctx.rotate(a);
      burdenStroke(
        ctx,
        [
          [-13, 3],
          [-8, 0],
          [-2, 0],
          [4, -3],
          [11, -3],
        ],
        '#73969b'
      );
      burdenStroke(
        ctx,
        [
          [1, 3],
          [5, 1],
          [10, 1],
          [17, -2],
        ],
        '#b4c7b3'
      );
      ctx.restore();
    }
  ctx.restore();
}
