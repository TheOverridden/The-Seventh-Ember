const archivePaintingCache = new Map();
const archivePaintPalettes = {
  warden: ['#131a21', '#353f3c', '#526254', '#766b4d', '#d4ab70', '#f6dd9c'],
  matriarch: ['#151f24', '#324b43', '#506b42', '#756c4e', '#da8d9b', '#f6cfc1'],
  bellkeeper: ['#0d1b24', '#183945', '#39606a', '#526a67', '#7fc6bf', '#cfebcc'],
  colossus: ['#1e171b', '#442926', '#6c4634', '#96623c', '#f39956', '#fce1a3'],
  astronomer: ['#161827', '#282c47', '#49526f', '#666780', '#9ac8d8', '#f4e3ac'],
  scribe: ['#1e1a22', '#3e3543', '#605260', '#7c6971', '#cfaa84', '#efddb2'],
  regents: ['#211b27', '#493040', '#68556d', '#927585', '#da97aa', '#f4d1a2'],
  seraph: ['#171b2b', '#323857', '#546182', '#7482a0', '#aabfd8', '#f1e6c1'],
  tyrant: ['#1c1920', '#392e35', '#634949', '#8b6658', '#cf8e6d', '#f4cba0'],
  keeper: ['#201921', '#462e31', '#694846', '#926248', '#e0a366', '#ffe3a1'],
  trialGuardian: ['#201b23', '#45312c', '#805040', '#a47c54', '#e49c66', '#ffdc9b'],
  uncounted: ['#141d29', '#322b42', '#40676b', '#767594', '#a5d5cc', '#e5f4da'],

};

function archivePaintColor(a, b, t) {
  const n = (v, i) => parseInt(v.slice(i, i + 2), 16);
  return (
    'rgb(' + [1, 3, 5].map((i) => Math.round(n(a, i) + (n(b, i) - n(a, i)) * t)).join(',') + ')'
  );
}

function archivePainter(c, palette, seed) {
  const [ink, shadow, mid, stone, light, bright] = palette;
  const rect = (x, y, w, h, color) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  };
  function poly(points, color) {
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(Math.round(x), Math.round(y)) : c.moveTo(Math.round(x), Math.round(y))
    );
    c.closePath();
    c.fill();
  }
  function line(points, color, width = 1) {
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
  function ring(x, y, rx, ry, color, start = 0, end = TAU, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, start, end);
    c.stroke();
  }
  function lightDisc(x, y, r, ry = r) {
    for (let i = 6; i >= 0; i--) {
      const s = r * (0.42 + i * 0.1),
        h = ry * (0.42 + i * 0.1);
      const color = archivePaintColor(shadow, light, 0.92 - i * 0.091);
      poly(
        [
          [x - s, y],
          [x - s * 0.78, y - h * 0.64],
          [x - s * 0.39, y - h * 0.91],
          [x + s * 0.35, y - h],
          [x + s * 0.76, y - h * 0.65],
          [x + s, y],
          [x + s * 0.77, y + h * 0.57],
          [x + s * 0.33, y + h],
          [x - s * 0.34, y + h],
          [x - s * 0.77, y + h * 0.58],
        ],
        color
      );
    }
  }
  function dust(count, x0, y0, width, height, color, salt) {
    for (let i = 0; i < count; i++) {
      const x = x0 + ((i * 71 + salt * 37 + seed * 9) % width);
      const y = y0 + ((i * i * 13 + i * 17 + salt * 21 + seed * 7) % height);
      rect(x, y, i % 9 === 0 ? 3 : 1, i % 11 === 0 ? 2 : 1, color);
    }
  }
  function spark(x, y, size = 3, color = bright) {
    rect(x - size, y, 2 * size + 1, 1, color);
    rect(x, y - size, 1, 2 * size + 1, color);
    rect(x - 1, y - 1, 3, 3, color);
  }
  function floor(y) {
    rect(0, y, 192, 112 - y, ink);
    for (let i = 0; i < 7; i++) {
      const yy = y + i * i * 0.56 + i * 1.5;
      line(
        [
          [0, yy],
          [192, yy],
        ],
        i % 3 === 0 ? stone : shadow
      );
    }
    for (let j = -5; j <= 5; j++)
      line(
        [
          [96 + j * 12, y],
          [96 + j * 29, 112],
        ],
        shadow
      );
  }
  function arch(x, y, w, h, color, inside) {
    const x2 = x + w,
      y2 = y + h;
    poly(
      [
        [x, y2],
        [x, y + 15],
        [x + 6, y + 7],
        [x + 15, y],
        [x2 - 15, y],
        [x2 - 6, y + 7],
        [x2, y + 15],
        [x2, y2],
      ],
      color
    );
    poly(
      [
        [x + 5, y2],
        [x + 5, y + 17],
        [x + 11, y + 11],
        [x + 17, y + 5],
        [x2 - 17, y + 5],
        [x2 - 11, y + 11],
        [x2 - 5, y + 17],
        [x2 - 5, y2],
      ],
      inside
    );
    line(
      [
        [x + 1, y + 15],
        [x + 6, y + 7],
        [x + 15, y + 1],
        [x2 - 15, y + 1],
      ],
      mid
    );
  }
  function ridgeline(y, color, amplitude) {
    const pts = [[0, 112]];
    for (let x = 0; x <= 192; x += 8)
      pts.push([x, y - (((x * x + seed * 43 + x * seed * 3) % 17) * amplitude) / 17]);
    pts.push([192, 112]);
    poly(pts, color);
  }
  function stem(x, y, h, lean, color) {
    line(
      [
        [x, y],
        [x + lean * 0.4, y - h * 0.57],
        [x + lean, y - h],
      ],
      color,
      h > 25 ? 2 : 1
    );
  }
  function flower(x, y, h, lean, color) {
    stem(x, y, h, lean, mid);
    const tx = x + lean,
      ty = y - h;
    poly(
      [
        [tx - 5, ty - 3],
        [tx - 2, ty - 2],
        [tx, ty - 6],
        [tx + 3, ty - 2],
        [tx + 6, ty - 3],
        [tx + 5, ty + 2],
        [tx, ty + 4],
        [tx - 5, ty + 2],
      ],
      color
    );
    rect(tx - 1, ty, 3, 2, bright);
  }
  function feather(x, y, length, side, color) {
    const dx = side * length * 0.42;
    poly(
      [
        [x, y],
        [x + dx - 1, y - length * 0.68],
        [x + dx + side * 6, y - length],
        [x + dx + side * 5, y - length * 0.57],
        [x + dx + side * 2, y - length * 0.25],
        [x, y],
      ],
      color
    );
    line(
      [
        [x, y],
        [x + dx + side * 3, y - length * 0.87],
      ],
      bright
    );
  }
  function chain(x, y, length) {
    for (let i = 0; i < length; i += 6) {
      rect(x - 2, y + i, 5, 5, mid);
      rect(x - 1, y + i + 1, 3, 3, ink);
      rect(x, y + i + 3, 2, 4, stone);
    }
  }
  return {
    c,
    ink,
    shadow,
    mid,
    stone,
    light,
    bright,
    rect,
    poly,
    line,
    ring,
    lightDisc,
    dust,
    spark,
    floor,
    arch,
    ridgeline,
    stem,
    flower,
    feather,
    chain,
  };
}

const archiveSettings = {
  warden(p, clean) {
    p.lightDisc(100, 48, 48);
    p.arch(19, 5, 154, 92, p.shadow, '#1d2929');
    p.arch(51, 16, 90, 77, p.mid, clean ? '#b48958' : '#343c37');
    for (const x of [21, 39, 149, 167]) {
      p.rect(x, 21, 7, 71, p.ink);
      p.rect(x + 1, 29, 2, 58, p.stone);
      p.rect(x - 3, 73, 12, 4, p.shadow);
    }
    p.floor(84);
    for (let y = 24; y < 83; y += 9) {
      for (const x of [26, 44, 146, 165]) {
        p.rect(x, y, 3, 1, p.light + '45');
        p.rect(x - 1, y + 1, 7, 1, p.ink);
      }
    }
    if (clean) {
      for (const side of [-1, 1]) {
        const e = 96 + side * 32;
        p.poly(
          [
            [e, 29],
            [e + side * 13, 36],
            [e + side * 13, 72],
            [e, 81],
          ],
          '#332924'
        );
        p.poly(
          [
            [e + side * 1, 32],
            [e + side * 10, 38],
            [e + side * 10, 71],
            [e + side, 76],
          ],
          '#756044'
        );
      }
      p.poly(
        [
          [82, 82],
          [107, 82],
          [145, 112],
          [50, 112],
        ],
        '#a57e4976'
      );
      p.line(
        [
          [85, 84],
          [65, 108],
        ],
        p.light
      );
      p.spark(128, 36, 4);
    } else {
      p.rect(65, 58, 64, 6, p.ink);
      p.rect(68, 57, 58, 2, p.stone);
    }
  },
  matriarch(p, clean) {
    p.lightDisc(96, 41, 48, 36);
    p.ridgeline(76, p.mid, 31);
    p.ridgeline(88, p.shadow, 20);
    for (const side of [-1, 1]) {
      const x = 96 + side * 75;
      p.poly(
        [
          [x - side * 13, 100],
          [x - side * 8, 55],
          [x - side * 14, 33],
          [x - side * 28, 24],
          [x - side * 37, 18],
          [x - side * 35, 11],
          [x - side * 19, 20],
          [x + side * 5, 26],
          [x + side * 21, 23],
          [x + side * 24, 40],
          [x + side * 20, 102],
        ],
        p.ink
      );
      p.line(
        [
          [x, 94],
          [x + side * 3, 56],
          [x - side * 9, 41],
          [x - side * 15, 35],
        ],
        p.stone,
        2
      );
    }
    p.ridgeline(112, '#2d3c2b', 14);
    for (let i = 0; i < 20; i++) {
      const x = 4 + i * 10,
        y = 99 + ((i * 13) % 13);
      p.line(
        [
          [x - 4, y],
          [x, y - 5],
          [x + 3, y - 4],
          [x + 5, y],
        ],
        i % 5 === 0 ? p.stone : p.mid
      );
    }
    for (let i = 0; i < 11; i++) {
      const x = 7 + i * 17,
        y = 96 + ((i * 5) % 11),
        h = 11 + ((i * 3) % 17);
      p.stem(x, y, h, i % 2 ? 9 : -7, p.mid);
      if (clean || i % 3 === 1) p.flower(x, y, h, i % 2 ? 9 : -7, clean ? p.light : p.stone);
    }
    if (clean) {
      p.spark(69, 23, 3);
      p.spark(141, 31, 3);
      p.dust(28, 9, 17, 174, 60, '#f5d3a88f', 9);
    }
  },
  bellkeeper(p, clean) {
    p.lightDisc(115, 12, 65, 36);
    for (let i = 0; i < 5; i++) {
      const x = 16 + i * 37;
      p.poly(
        [
          [x, 0],
          [x + 17, 0],
          [x + 28, 94],
          [x + 4, 94],
        ],
        '#9dccbf18'
      );
    }
    p.arch(3, 24, 64, 80, p.mid, p.shadow);
    p.arch(130, 34, 59, 70, p.mid, p.shadow);
    for (let i = 0; i < 10; i++) {
      const x = (i * 29 + 12) % 192,
        y = 56 + ((i * 17) % 49);
      p.line(
        [
          [x - 9, y],
          [x + 9, y],
          [x + 19, y + 2],
        ],
        p.mid
      );
      if (clean) p.ring(x, y - 17, (i % 3) + 2, (i % 3) + 2, p.light);
    }
    p.ridgeline(109, p.ink, 13);
    for (let i = 0; i < 10; i++) {
      const x = 16 + ((i * 21) % 165),
        y = 18 + ((i * 13) % 63);
      p.poly(
        [
          [x, y],
          [x + 5, y - 2],
          [x + 9, y],
          [x + 5, y + 1],
          [x, y],
        ],
        i % 3 === 0 ? p.mid : p.shadow
      );
      p.rect(x + 8, y, 2, 1, p.stone);
    }
    if (clean) {
      p.ring(148, 75, 22, 7, p.light, 0.9, 6.2, 2);
      p.ring(148, 75, 32, 11, p.bright, 3.6, 5.86);
      p.chain(148, 39, 24);
      p.poly(
        [
          [145, 60],
          [152, 60],
          [155, 68],
          [156, 72],
          [140, 72],
          [142, 68],
        ],
        '#bf9f60'
      );
      p.rect(141, 70, 14, 3, '#f6d99a');
      p.spark(156, 63, 3);
    }
  },
  colossus(p, clean) {
    p.arch(28, 6, 136, 93, p.stone, p.shadow);
    for (const x of [15, 38, 148, 171]) {
      p.rect(x, 12, 13, 88, p.ink);
      p.rect(x + 2, 16, 3, 81, p.mid);
      for (let y = 23; y < 94; y += 14) p.rect(x + 1, y, 12, 3, p.stone);
    }
    p.floor(87);
    for (let i = 0; i < 7; i++) {
      const x = 15 + i * 26;
      p.poly(
        [
          [x - 6, 96],
          [x + 9, 96],
          [x + 12, 99],
          [x - 8, 99],
        ],
        p.mid
      );
      p.rect(x - 1, 95, 5, 1, p.stone);
    }
    for (const side of [-1, 1]) {
      const x = 96 + side * 52;
      p.rect(x - 12, 42, 24, 29, p.ink);
      p.rect(x - 9, 45, 18, 23, clean ? p.light : p.shadow);
      for (let i = 0; i < 4; i++) p.rect(x - 8 + i * 5, 45, 2, 22, p.ink);
    }
    if (clean) {
      for (let i = 0; i < 14; i++) {
        const x = 11 + i * 13,
          y = 18 + ((i * 47) % 68);
        p.rect(x, y, i % 3 ? 1 : 3, 2, i % 2 ? p.light : p.bright);
      }
      p.poly(
        [
          [45, 95],
          [146, 95],
          [165, 101],
          [29, 101],
        ],
        '#e4a76366'
      );
      p.line(
        [
          [30, 100],
          [79, 97],
          [110, 96],
          [160, 99],
        ],
        p.bright
      );
    }
  },
  astronomer(p, clean) {
    p.lightDisc(98, 49, 34);
    p.arch(5, 9, 182, 92, p.mid, '#1a2032');
    p.dust(47, 11, 8, 168, 86, p.stone, 4);
    p.ring(96, 45, 72, 25, p.mid, 0.08, 6.07);
    p.ring(96, 45, 64, 20, p.shadow);
    p.floor(91);
    const stars = [
      [27, 49],
      [52, 27],
      [73, 40],
      [98, 15],
      [124, 34],
      [154, 19],
      [169, 50],
    ];
    if (clean) p.line(stars, p.light, 1.5);
    stars.forEach(([x, y], i) =>
      i % 2 === 0 || clean ? p.spark(x, y, clean ? 4 : 2) : p.rect(x, y, 2, 2, p.light)
    );
    if (clean) {
      p.ring(159, 72, 17, 17, p.light);
      p.ring(160, 73, 13, 13, p.light, 2.1, 5.4);
      p.poly(
        [
          [150, 82],
          [155, 83],
          [160, 91],
          [151, 91],
        ],
        p.stone
      );
    }
  },
  scribe(p, clean) {
    for (let shelf = 0; shelf < 6; shelf++) {
      const x = 3 + shelf * 33;
      p.arch(x, 12, 34, 80, p.shadow, p.ink);
      for (let row = 0; row < 3; row++) {
        const y = 46 + row * 18;
        p.rect(x + 4, y, 26, 3, p.mid);
        for (let k = 0; k < 4; k++) {
          const height = 5 + ((k * 5 + shelf * 2) % 10);
          p.rect(x + 5 + k * 6, y - height, 4, height, [p.stone, p.shadow, p.mid][(k + shelf) % 3]);
          p.rect(x + 5 + k * 6, y - height + 2, 4, 1, p.light);
        }
      }
    }
    p.floor(94);
    if (clean) {
      for (let i = 0; i < 6; i++) {
        const x = [26, 43, 57, 143, 156, 170][i],
          y = 61 + ((i * 17) % 25);
        p.poly(
          [
            [x - 7, y - 3],
            [x + 4, y - 6],
            [x + 7, y + 6],
            [x - 4, y + 10],
          ],
          p.light
        );
        p.line(
          [
            [x - 4, y - 1],
            [x + 2, y - 3],
          ],
          p.ink
        );
        p.line(
          [
            [x - 3, y + 2],
            [x + 4, y],
          ],
          p.mid
        );
      }
      p.poly(
        [
          [67, 94],
          [80, 84],
          [95, 88],
          [118, 84],
          [128, 96],
          [96, 103],
        ],
        p.bright
      );
      p.line(
        [
          [95, 89],
          [96, 100],
        ],
        p.stone
      );
      p.spark(155, 35, 3);
    }
  },
  regents(p, clean) {
    p.arch(23, 0, 146, 92, p.mid, p.shadow);
    p.lightDisc(96, 43, 46, 34);
    for (const side of [-1, 1]) {
      const x = 96 + side * 58;
      p.rect(x - 12, 17, 24, 5, p.stone);
      p.poly(
        [
          [x - 10, 23],
          [x + 10, 23],
          [x + 10, 62],
          [x, 73],
          [x - 10, 62],
        ],
        side < 0 ? '#624154' : '#55536c'
      );
      p.poly(
        [
          [x, 33],
          [x + 6, 39],
          [x, 48],
          [x - 6, 39],
        ],
        p.light
      );
      if (clean) {
        p.line(
          [
            [x - 9, 24],
            [x - 9, 60],
            [x, 70],
            [x + 9, 60],
            [x + 9, 24],
          ],
          p.bright
        );
        p.spark(x, 79, 3);
      }
    }
    p.rect(52, 81, 88, 10, p.shadow);
    p.rect(45, 91, 102, 7, p.mid);
    p.floor(98);
    if (clean) {
      p.line(
        [
          [33, 93],
          [64, 90],
          [129, 90],
          [159, 93],
        ],
        p.bright,
        2
      );
      p.ring(96, 30, 16, 9, p.light, 0, TAU, 2);
    }
  },
  seraph(p, clean) {
    p.lightDisc(96, 24, 40);
    for (const x of [1, 32, 131, 161]) {
      p.arch(x, 28, 28, 78, p.mid, p.shadow);
      p.rect(x + 12, 45, 3, 48, p.ink);
    }
    p.ridgeline(98, p.shadow, 14);
    p.ridgeline(106, p.ink, 17);
    if (clean) {
      for (const side of [-1, 1]) {
        p.poly(
          [
            [96, 5],
            [109 + side * 7, 10],
            [96 + side * 62, 105],
            [96 + side * 24, 105],
          ],
          '#e8d6a940'
        );
        p.feather(96 + side * 60, 66 - side * 5, 24, side, p.light);
        p.feather(96 + side * 44, 94, 16, -side, p.bright);
      }
      p.ring(96, 18, 35, 11, p.bright, 0, TAU, 2);
      p.spark(96, 11, 5);
    }
  },
  tyrant(p, clean) {
    p.lightDisc(139, 29, 38);
    p.ridgeline(72, p.mid, 37);
    p.poly(
      [
        [0, 92],
        [0, 33],
        [15, 33],
        [15, 20],
        [27, 20],
        [27, 31],
        [38, 31],
        [38, 23],
        [50, 23],
        [50, 39],
        [60, 39],
        [60, 88],
        [128, 88],
        [128, 55],
        [141, 55],
        [141, 34],
        [154, 34],
        [154, 44],
        [175, 44],
        [175, 27],
        [190, 27],
        [190, 112],
      ],
      p.shadow
    );
    p.floor(88);
    for (let i = 0; i < 21; i++) {
      const x = (i * 23) % 191,
        y = 43 + ((i * 11) % 43);
      if (x > 64 && x < 132) continue;
      p.rect(x, y, 7 + (i % 3), 1, p.mid);
      p.rect(x + 1, y + 1, 9, 1, p.ink);
    }
    for (const side of [-1, 1]) {
      const x = 96 + side * 55;
      p.poly(
        [
          [x - 10, 93],
          [x - 6, 74],
          [x + 7, 74],
          [x + 11, 92],
        ],
        p.mid
      );
      p.rect(x - 7, 75, 14, 3, p.stone);
    }
    if (clean) {
      for (let i = 0; i < 5; i++) {
        const y = 59 + i * 6,
          x = 144 - i * 5;
        p.poly(
          [
            [x - 4, y],
            [x + 15, y - 3],
            [x + 20, y + 3],
            [x - 10, y + 6],
          ],
          '#dba56e79'
        );
      }
      p.spark(149, 26, 4);
      p.line(
        [
          [13, 83],
          [29, 75],
          [41, 79],
          [48, 68],
        ],
        p.light
      );
    }
  },
  keeper(p, clean) {
    p.lightDisc(96, 47, 59);
    for (let i = 0; i < 10; i++) {
      const a = (i * TAU) / 10,
        x = 96 + Math.cos(a) * 76,
        y = 49 + Math.sin(a) * 40;
      p.line(
        [
          [96, 49],
          [96 + Math.cos(a) * 45, 49 + Math.sin(a) * 27],
          [x, y],
        ],
        p.shadow,
        3
      );
      p.rect(x - 3, y - 3, 7, 7, p.ink);
      p.rect(x - 1, y - 1, 3, 3, clean ? p.bright : p.stone);
    }
    p.ring(96, 48, 71, 39, p.stone, 0, TAU, 2);
    p.ring(96, 48, 58, 34, p.shadow);
    p.floor(94);
    for (let i = 0; i < 7; i++) {
      const x = 17 + i * 26;
      p.poly(
        [
          [x - 4, 101],
          [x, 97],
          [x + 4, 101],
          [x, 104],
        ],
        p.mid
      );
      p.rect(x - 1, 100, 3, 1, p.light + '76');
    }
    if (clean) {
      p.ring(96, 48, 70, 39, p.light, 0, TAU, 2);
      p.ring(96, 48, 65, 36, p.bright, 2.7, 5.4);
      for (const s of [-1, 1]) {
        p.line(
          [
            [96 + s * 21, 66],
            [96 + s * 38, 82],
            [96 + s * 60, 84],
            [96 + s * 67, 90],
          ],
          p.light,
          2
        );
        p.spark(96 + s * 67, 90, 4);
      }
      p.spark(96, 11, 5);
    }
  },
};

function paintArchiveReserve(c, p, key, hitless) {
  if (key === 'uncounted') {
    for (let i = -1; i <= 1; i++)
      p.line([[19, 92 + i * 7], [76, 26], [111, 21], [174, 8 + i * 8]], p.mid);
    c.save();
    c.translate(96, 57);
    c.scale(0.82, 0.82);
    drawUnrecordedBodyParts(c, { bs: { secretPhase: 2 } }, 0);
    c.restore();
    if (hitless) p.spark(96, 18, 5);
  } else {
    p.rect(27, 74, 138, 14, p.stone);
    p.rect(39, 84, 111, 16, p.ink);
    p.poly([[60, 62], [69, 41], [76, 38], [80, 22], [113, 22], [121, 39], [132, 42], [135, 76], [125, 88], [70, 88]], p.shadow, p.stone);
    p.poly([[78, 46], [86, 41], [109, 41], [117, 46], [109, 67], [85, 67]], p.mid, p.light);
    p.rect(88, 30, 4, 4, p.bright);
    p.rect(104, 30, 4, 4, p.bright);
    for (let i = 0; i < 4; i++) {
      p.rect(89 + i * 6, 48, 2, 12, i % 2 ? p.light : p.bright);
      p.rect(74 + i * 14, 77, 4, 5, p.stone);
    }
    p.line([[58, 75], [47, 40], [34, 33]], p.stone, 5);
    p.rect(27, 21, 23, 14, p.mid);
    p.rect(27, 21, 23, 3, p.light);
    p.spark(97, 60, hitless ? 7 : 3);
  }
}

function paintNightfallArchive(p, hitless) {
  p.rect(0, 0, 192, 112, '#17132d73');
  const moon = [[143, 10], [151, 13], [154, 22], [151, 31], [143, 35], [135, 32], [130, 24], [132, 16]];
  p.poly(moon, '#acb5d6');
  p.poly(moon.map(([x,y]) => [x + 4, y - 3]), '#202238');
  for (const [x, y] of [[29,22],[43,15],[57,27],[120,14],[165,21],[177,35],[25,61]]) {
    p.spark(x, y, hitless ? 2 : 1, hitless ? '#ffe6ad' : '#acbce6');
  }
  for (const side of [0, 1]) {
    const mirror = (x) => side ? 192 - x : x;
    p.line([[mirror(5), 48],[mirror(5), 13],[mirror(17), 6],[mirror(61), 6]], '#8893c6');
    p.line([[mirror(9), 40],[mirror(9), 17],[mirror(20), 10],[mirror(54), 10]], '#574f78');
    p.line([[mirror(8), 94],[mirror(19), 104],[mirror(79), 104]], hitless ? '#e8bd80' : '#9e9ac9');
  }
}

function archiveGuardianPainting(g, hitless = false, role = '', nightfall = false) {
  const key = g.key + ':' + Number(hitless) + ':' + role + ':' + Number(nightfall);
  if (archivePaintingCache.has(key)) return archivePaintingCache.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 224;
  const c = canvas.getContext('2d'),
    palette = archivePaintPalettes[g.key];
  c.scale(2, 2);
  c.imageSmoothingEnabled = false;
  const p = archivePainter(c, palette, g.floor);
  for (let y = 0; y < 112; y += 2) {
    const weight = 0.48 * Math.sin((y / 112) * Math.PI);
    p.rect(0, y, 192, 2, archivePaintColor(p.ink, p.shadow, weight));
  }
  archiveSettings[g.key]?.(p, hitless);
  if (nightfall) paintNightfallArchive(p, hitless);
  p.dust(79, 3, 5, 184, 101, '#dfc7ad22', 2);
  const fade = c.createRadialGradient(96, 54, 24, 96, 53, 108);
  fade.addColorStop(0, '#0b091000');
  fade.addColorStop(1, '#0b09109c');
  p.rect(0, 0, 192, 112, fade);
  const oldMotion = save.motion;
  save.motion = 1;
  try {
    if (archiveSettings[g.key]) drawArchiveGuardianSubject(c, g, role);
    else paintArchiveReserve(c, p, g.key, hitless);
  } finally {
    save.motion = oldMotion;
  }
  if (hitless) {
    p.line(
      [
        [4, 106],
        [16, 106],
        [19, 103],
        [173, 103],
        [176, 106],
        [188, 106],
      ],
      p.stone
    );
    for (const x of [10, 181]) {
      p.poly(
        [
          [x, 8],
          [x + 4, 12],
          [x, 16],
          [x - 4, 12],
        ],
        p.shadow
      );
      p.spark(x, 12, 3, p.bright);
    }
  }
  p.line(
    [
      [0, 111],
      [191, 111],
    ],
    p.stone
  );
  archivePaintingCache.set(key, canvas);
  return canvas;
}
