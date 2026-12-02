const guardianAftermath = (() => {
  const step = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  function ease(t, a, b) {
    const x = step(t, a, b);
    return x * x * (3 - 2 * x);
  }
  function pixel(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function facet(c, color, points) {
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(Math.round(x), Math.round(y)) : c.moveTo(Math.round(x), Math.round(y))
    );
    c.closePath();
    c.fill();
  }
  function edge(c, color, points, width = 1) {
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(Math.round(x), Math.round(y)) : c.moveTo(Math.round(x), Math.round(y))
    );
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }

  function warden(c, d, t) {
    const line = ease(t, 0.64, 0.82);
    if (!line) return;
    const x = Math.cos(d.boss.wb.a || 0) < 0 ? -36 : 36;
    const impact = Math.sin(Math.PI * step(t, 0.65, 0.89));
    c.save();
    c.translate(x, 42);
    const center = [-x * 0.45, 3];
    edge(c, '#302a26', [center, [7, -2], [23, 2], [37, 1]], 3);
    edge(c, '#9b7650', [center, [7 * line, -2], [23 * line, 2]]);
    for (let i = -1; i <= 1; i += 2) {
      pixel(c, i * 14 * impact - 1, -10 * impact - 2, 3, 3, '#e9bd73');
      pixel(c, i * 25 * impact - 1, -5 * impact - 2, 2, 2, '#ba8955');
    }
    c.restore();
  }

  function matriarch(c, d, t) {
    const growth = ease(t, 0.48, 0.95);
    if (!growth) return;
    const shoots = [
      [-69, 25, 25],
      [-48, 40, 18],
      [-24, 45, 27],
      [-8, 51, 12],
      [18, 48, 22],
      [41, 41, 30],
      [69, 25, 17],
      [88, 13, 11],
    ];
    for (let i = 0; i < shoots.length; i++) {
      const [x, y, height] = shoots[i];
      const sprout = ease(growth, i * 0.07, 0.57 + i * 0.06);
      if (!sprout) continue;
      const h = Math.floor(height * sprout),
        tip = y - h,
        bend = i % 2 ? 4 : -4;
      edge(
        c,
        '#3a382c',
        [
          [x - 13, y + 3],
          [x - 5, y],
          [x + 3, y + 2],
          [x + 13, y - 1],
        ],
        3
      );
      edge(
        c,
        '#768f54',
        [
          [x, y],
          [x - bend, y - h / 2],
          [x + bend, tip],
        ],
        2
      );
      if (sprout > 0.4) {
        facet(c, '#61804c', [
          [x, y - h / 2 + 3],
          [x + 10, y - h / 2 - 4],
          [x + 9, y - h / 2 + 1],
        ]);
        facet(c, '#94ad62', [
          [x - bend, y - h / 2 + 1],
          [x - 10, y - h / 2 - 7],
          [x - 10, y - h / 2 - 1],
        ]);
      }
      const bloom = ease(sprout, 0.72, 1);
      if (!bloom) continue;
      const w = 2 + bloom * (i % 2 ? 5 : 7),
        px = x + bend;
      facet(c, '#a46177', [
        [px - w, tip - 5],
        [px - 2, tip - 3],
        [px, tip - 7],
        [px + 3, tip - 4],
        [px + w, tip - 6],
        [px + w - 2, tip],
        [px, tip + 2],
        [px - w + 2, tip],
      ]);
      pixel(c, px - w + 2, tip - 4, w * 2 - 4, 2, '#e4a0a3');
      pixel(c, px - 1, tip - 2, 3, 2, '#f5d58d');
    }
  }

  function bellkeeper(c, d, t) {
    const leave = step(t, 0.33, 1);
    if (!leave) return;
    const direction = Math.cos(d.boss.bs.a || 0) < 0 ? -1 : 1;
    for (let i = 0; i < 8; i++) {
      const push = step(leave, i * 0.076, 0.6 + i * 0.052);
      if (push <= 0 || push === 1) continue;
      const x = direction * (i * 14 + push * 29);
      const y = 18 + i * 7 + push * 6;
      c.save();
      c.globalAlpha *= Math.sin(push * Math.PI) * 0.9;
      edge(c, '#659e9f', [
        [x - 24, y - 7],
        [x - 17, y - 11],
        [x + 4, y - 12],
        [x + 16, y - 9],
      ]);
      edge(c, '#bcddd2', [
        [x - 13, y + 6],
        [x + 3, y + 7],
        [x + 20, y + 3],
        [x + 24, y - 3],
      ]);
      pixel(c, x + 1, y - 3 - Math.sin(push * Math.PI) * 17, 3, 2, '#b3d6de');
      c.restore();
    }
    const clear = ease(t, 0.59, 0.91);
    if (clear) {
      c.save();
      c.globalAlpha *= clear * 0.72;
      const x = direction * 21;
      facet(c, '#2c433d', [
        [x - 17, 29],
        [x - 12, 23],
        [x + 11, 24],
        [x + 19, 29],
        [x + 6, 34],
        [x - 9, 34],
      ]);
      pixel(c, x - 7, 26, 13, 4, '#8e764b');
      pixel(c, x - 7, 27, 9, 1, '#d8b477');
      pixel(c, x - 3, 30, 7, 2, '#625542');
      c.restore();
    }
  }

  function colossus(c, d, t) {
    for (let pipe = 0; pipe < 3; pipe++) {
      const vent = step(t, 0.07 + pipe * 0.07, 0.47 + pipe * 0.08);
      if (vent <= 0 || vent === 1) continue;
      const x = [-29, 22, 35][pipe],
        side = pipe ? 1 : -1;
      for (let i = 0; i < 10; i++) {
        const q = step(vent, i * 0.029, 0.51 + i * 0.047);
        if (q <= 0 || q === 1) continue;
        const bx = x + side * q * 28 + Math.sin(i * 4.1 + q * 3) * 6;
        const by = -44 - q * (57 + (i % 4) * 10);
        const w = 7 + q * 14;
        c.save();
        c.globalAlpha *= Math.sin(q * Math.PI) * 0.62;
        facet(c, ['#a2a39a', '#777470', '#574e4b'][i % 3], [
          [bx - w, by],
          [bx - w / 2, by - 5],
          [bx + w * 0.6, by - 7],
          [bx + w, by - 1],
          [bx + w / 2, by + 4],
          [bx - w * 0.75, by + 6],
        ]);
        c.restore();
      }
    }
    const off = ease(t, 0.65, 0.88);
    if (!off) return;
    pixel(c, -8, 13, 16, 8, '#2a2423');
    for (let i = 0; i < 5; i++)
      pixel(c, -7 + i * 3, 15, 2, 4, i < (1 - off) * 5 ? '#efb76f' : '#68554a');
  }

  const stars = [
    [-57, -53],
    [-31, -85],
    [-9, -65],
    [17, -108],
    [38, -78],
    [69, -82],
    [55, -47],
  ];

  function astronomer(c, d, t) {
    const join = ease(t, 0.28, 0.91);
    if (!join) return;
    for (let i = 0; i < stars.length; i++) {
      const [x, y] = stars[i],
        u = ease(join, i * 0.064, 0.58 + i * 0.063);
      if (!u) continue;
      const sx = x * u,
        sy = y * u + 4 * (1 - u);
      if (i > 0) {
        const [px, py] = stars[i - 1];
        edge(c, '#609eae', [
          [px, py],
          [px + (sx - px) * u, py + (sy - py) * u],
        ]);
      }
      facet(c, i === 3 ? '#ffdfa2' : '#b4efe4', [
        [sx, sy - 5],
        [sx + 4, sy],
        [sx, sy + 5],
        [sx - 4, sy],
      ]);
      pixel(c, sx - 1, sy - 1, 3, 3, '#fff5d2');
    }
  }

  const inscription = [
    [-67, 38],
    [-39, 25],
    [-26, 29],
    [-7, 18],
    [7, 31],
    [28, 19],
    [46, 31],
    [64, 22],
  ];
  function scribe(c, d, t) {
    const dry = ease(t, 0.22, 0.79);
    if (!dry) return;
    const unroll = ease(t, 0.24, 0.59);
    const fold = ease(t, 0.69, 0.94);
    const w = 80 * unroll * (1 - fold * 0.68),
      y = 33;
    const paper = [
      [-w, y + 12],
      [-w * 0.74, y - 5],
      [w * 0.8, y - 11],
      [w + 4, y + 4],
      [w * 0.77, y + 17],
      [-w * 0.66, y + 20],
    ];
    facet(
      c,
      '#45363d',
      paper.map(([x, y]) => [x, y + 4])
    );
    facet(c, '#a59076', paper);
    facet(c, '#d7be95', [
      [-w * 0.7, y - 3],
      [w * 0.8, y - 10],
      [w * 0.61, y + 12],
      [-w * 0.66, y + 14],
    ]);
    const scale = 1 - fold * 0.65;
    const mark = dry * (inscription.length - 1);
    for (let i = 0; i < Math.ceil(mark); i++) {
      const [x, y1] = inscription[i],
        [x2, y2] = inscription[i + 1],
        u = Math.min(1, mark - i);
      edge(
        c,
        '#48374c',
        [
          [x * scale, y1],
          [(x + (x2 - x) * u) * scale, y1 + (y2 - y1) * u],
        ],
        2
      );
      if (u < 1) {
        const tip = (x + (x2 - x) * u) * scale,
          ty = y1 + (y2 - y1) * u;
        facet(c, '#e6cfab', [
          [tip, ty],
          [tip - 2, ty - 13],
          [tip + 8, ty - 24],
          [tip + 6, ty - 11],
        ]);
        edge(c, '#9f826d', [
          [tip, ty],
          [tip + 5, ty - 18],
        ]);
      }
    }
    if (fold > 0.4) {
      const cover = ease(fold, 0.4, 1),
        h = cover * 19;
      facet(c, '#58434d', [
        [-28, 37 - h],
        [-17, 31 - h],
        [29, 34 - h],
        [22, 45 - h],
        [-24, 47 - h],
      ]);
      edge(c, '#9d7f61', [
        [-27, 38 - h],
        [-16, 34 - h],
        [27, 36 - h],
      ]);
      pixel(c, -2, 39 - h, 7, 2, '#d2a673');
    }
  }

  function regents(c, d, t) {
    const blade = d.boss.twinRole === 'blade';
    if (blade) {
      const beat = ease(t, 0.42, 0.76);
      if (!beat) return;
      c.save();
      c.translate(-24 - 16 * beat, 38);
      c.rotate(-0.53 * beat);
      const y = -54 * beat;
      facet(c, '#6f4249', [
        [-5, 4],
        [-5, y + 10],
        [0, y],
        [5, y + 10],
        [5, 4],
      ]);
      facet(c, '#dda19a', [
        [-2, 2],
        [-2, y + 10],
        [0, y + 3],
        [3, y + 10],
        [3, 2],
      ]);
      pixel(c, -9, y - 4, 18, 4, '#b07b64');
      pixel(c, -2, y - 13, 4, 12, '#8c5a59');
      c.restore();
      return;
    }
    for (const start of [0.24, 0.42, 0.58]) {
      const u = step(t, start, start + 0.36);
      if (!u || u === 1) continue;
      c.save();
      c.globalAlpha *= Math.sin(u * Math.PI);
      for (const side of [-1, 1]) {
        const x = side * (12 + u * 83);
        edge(
          c,
          '#927bbb',
          [
            [x, -4],
            [x + side * 9, 4],
            [x + side * 13, 13],
            [x + side * 9, 23],
            [x, 31],
          ],
          2
        );
        pixel(c, x + side * 7, 13, 3, 3, '#eacaa2');
      }
      c.restore();
    }
  }

  function seraph(c, d, t) {
    const up = ease(t, 0.2, 0.75);
    if (!up) return;
    const light = Math.sin(step(t, 0.21, 0.89) * Math.PI);
    const top = -17 - 164 * up;
    c.save();
    c.globalAlpha *= light * 0.68;
    facet(c, '#6a739d45', [
      [-2, top],
      [12, top + 7],
      [46, 27],
      [-38, 27],
      [-13, top + 17],
    ]);
    edge(c, '#b5b3da', [
      [-11, 20],
      [-5, top + 34],
      [-2, top + 5],
    ]);
    edge(c, '#828db6', [
      [11, 16],
      [6, top + 51],
      [5, top + 12],
    ]);
    c.restore();
    const feather = ease(t, 0.62, 0.97);
    if (!feather) return;
    c.save();
    c.translate(15 + 17 * feather, -36 + 84 * feather);
    c.rotate(-0.6 + Math.sin(feather * Math.PI * 2) * 0.52 + feather * 1.32);
    facet(c, '#737c9a', [
      [0, -13],
      [4, -9],
      [5, -2],
      [1, 8],
      [-3, 12],
      [-5, 3],
      [-4, -6],
    ]);
    facet(c, '#cbd4e8', [
      [0, -12],
      [3, -7],
      [3, 0],
      [-3, 8],
      [-2, -4],
    ]);
    edge(c, '#ecece4', [
      [0, -11],
      [-2, 4],
      [-4, 13],
    ]);
    c.restore();
  }

  function tyrant(c, d, t) {
    const crush = ease(t, 0.34, 0.72);
    if (!crush) return;
    for (let i = 0; i < 5; i++) {
      const u = ease(crush, i * 0.12, 0.5 + i * 0.12),
        x = i * 20 - 38,
        y = 43 + Math.abs(2 - i) * 3;
      if (!u) continue;
      facet(c, '#272226', [
        [x - 12, y],
        [x - 8, y - 3],
        [x + 6, y - 2],
        [x + 14, y + 2],
        [x + 6, y + 5 + 7 * u],
        [x - 12, y + 4],
      ]);
      edge(
        c,
        '#725141',
        [
          [x - 9, y + 2],
          [x, y + 1],
          [x + 5, y + 5],
          [x + 9, y + 4 + 4 * u],
        ],
        2
      );
    }
    const shake = Math.sin(Math.PI * step(t, 0.48, 0.74));
    if (shake)
      for (const side of [-1, 1])
        edge(
          c,
          '#847064',
          [
            [side * 32, 55],
            [side * (44 + shake * 17), 51],
            [side * (56 + shake * 45), 48],
          ],
          2
        );
  }

  function keeper(c, d, t) {
    const release = ease(t, 0.4, 0.98);
    if (!release) return;
    const angle = d.exitAngle || 0;
    for (let i = 0; i < 8; i++) {
      const a = angle + (i * Math.PI) / 4;
      const u = ease(release, 0.05 + i * 0.029, 0.52 + i * 0.035);
      if (!u) continue;
      const x = Math.cos(a) * (44 + u * 40),
        y = Math.sin(a) * (25 + u * 19) + 17;
      edge(
        c,
        '#db9c5c',
        [
          [Math.cos(a) * 21, Math.sin(a) * 11 + 17],
          [x * 0.63, (y - 17) * 0.66 + 17],
          [x, y],
        ],
        2
      );
      facet(c, '#634334', [
        [x - 6, y],
        [x, y - 4],
        [x + 6, y],
        [x, y + 4],
      ]);
      pixel(c, x - 2, y - 1, 4, 2, u > 0.9 ? '#edba77' : '#fff0bb');
    }
    const lo = 9 + 13 * release;
    facet(c, '#422d2c', [
      [0, 17 - lo],
      [lo, 17],
      [0, 17 + lo / 2],
      [-lo, 17],
    ]);
    facet(c, '#ba754a', [
      [0, 18 - lo],
      [lo - 3, 17],
      [0, 17 + lo / 3],
      [-lo + 3, 17],
    ]);
    pixel(c, -3, 14, 6, 5, '#ffe3a1');
    const line = ease(t, 0.64, 0.99) * 105;
    c.save();
    c.translate(0, 15);
    c.rotate(angle);
    edge(
      c,
      '#ae7950',
      [
        [12, 0],
        [27, -7],
        [41, 0],
        [42 + line, 0],
      ],
      2
    );
    pixel(c, 41 + line, -1, 5, 3, '#e9b67a');
    c.restore();
  }

  function uncounted(c, d, t) {
    const close = ease(t, 0.39, 0.9);
    if (!close || close === 1) return;
    const w = 105 * Math.sin(close * Math.PI);
    const h = 44 * Math.pow(1 - close, 0.7);
    facet(c, '#12141f', [
      [0, -h],
      [w, -4],
      [w * 0.66, 4],
      [0, h],
      [-w, 8],
      [-w * 0.7, 0],
    ]);
    edge(
      c,
      '#c4a1cf',
      [
        [0, -h],
        [w, -4],
        [w * 0.66, 4],
      ],
      2
    );
    edge(
      c,
      '#719ba2',
      [
        [0, h],
        [-w, 8],
        [-w * 0.7, 0],
      ],
      2
    );
    for (let i = 0; i < 19; i++) {
      const x = ((i - 9) * w) / 10,
        yy = Math.sin(i * 7.2) * h * 0.65;
      pixel(c, x, yy, i % 3 ? 3 : 9, 1, i % 4 ? '#635879' : '#e6bbb8');
    }
  }

  function crucible(c, d, t) {
    const stone = ease(t, 0.24, 0.59);
    if (!stone) return;
    const weld = ease(t, 0.51, 0.92);
    const y = 49;
    const face = [
      [-37, y - 1],
      [-17, y - 9],
      [20, y - 8],
      [40, y + 1],
      [22, y + 10],
      [-28, y + 9],
    ];
    facet(c, '#2a2829', face);
    facet(c, '#654537', [
      [-33, y - 1],
      [-15, y - 7],
      [16, y - 7],
      [33, y],
      [17, y + 7],
      [-24, y + 5],
    ]);
    const die = [
      [-23, y],
      [0, y - 4],
      [24, y],
      [0, y + 5],
      [-23, y],
    ];
    edge(c, weld > 0.92 ? '#e2a877' : '#bb694a', die, 2);
    if (weld > 0.3) {
      edge(
        c,
        '#f7cd91',
        [
          [-13, y],
          [0, y - 5],
          [13, y],
          [0, y + 5],
          [-13, y],
        ],
        2
      );
      pixel(c, -3, y, 6, 2, '#ffebba');
    }
    for (const hit of [0.49, 0.65, 0.76]) {
      const spark = step(t, hit, hit + 0.14);
      if (!spark || spark === 1) continue;
      for (let i = 0; i < 10; i++) {
        const x = Math.cos(i * 2.4) * spark * (15 + i * 2.8),
          sy = y + 3 - 32 * Math.sin(Math.PI * spark) * (((i % 4) + 1) / 4);
        pixel(c, x, sy, 3, i % 2 ? 2 : 4, i % 3 ? '#ebb476' : '#fff0c0');
      }
    }
  }

  return {
    warden,
    matriarch,
    bellkeeper,
    colossus,
    astronomer,
    scribe,
    regents,
    seraph,
    tyrant,
    keeper,
    uncounted,
    trialGuardian: crucible,
  };
})();

function drawGuardianAftermath(ctx, fall, t) {
  guardianAftermath[fall.id]?.(ctx, fall, t);
}
