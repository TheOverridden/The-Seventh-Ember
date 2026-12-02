function rarityOdds() {
  const campaign = clamp((G.floor - 1) / 49, 0, 1),
    endless = clamp((G.floor - 50) / 80, 0, 1),
    luck = clamp(META.rarity || 0, 0, 0.13),
    treasure = G.opts.freeChoice ? 1 : 0,
    stars = G.run?.infinite ? Math.max(0, oathRank('stars')) : 0;
  const mythic = Math.min(
    0.045,
    0.0025 +
      campaign * 0.0125 +
      endless * 0.01 +
      luck * 0.06 +
      treasure * 0.004 +
      Math.min(0.014, stars * 0.0035)
  );
  const epic = Math.min(
    0.32,
    0.065 +
      campaign * 0.095 +
      endless * 0.055 +
      luck * 0.38 +
      treasure * 0.03 +
      Math.min(0.06, stars * 0.015)
  );
  const uncommon = Math.min(
    0.36,
    0.255 + campaign * 0.06 + luck * 0.12 + treasure * 0.012 + Math.min(0.025, stars * 0.006)
  );
  return [1 - uncommon - epic - mythic, uncommon, epic, mythic];
}
function rollRarity(pool) {
  const odds = rarityOdds(),
    available = new Set(pool.map((o) => o.r));
  let roll = Math.random(),
    target = 0;
  for (let i = 0; i < odds.length; i++) {
    roll -= odds[i];
    if (roll <= 0) {
      target = i;
      break;
    }
  }
  for (let i = target; i >= 0; i--) if (available.has(i)) return i;
  for (let i = target + 1; i < 4; i++) if (available.has(i)) return i;
  return 0;
}
const MYTHIC_FALLBACK = {
  id: 'emberglow',
  r: 0,
  max: 0,
  w: 1,
  icon: 'heart',
  name: 'Emberglow',
  ds: 'Restore 15% health, at least 25 HP',
  consumable: true,
};

const BLESSING_ICON_KIND = {
  sword: 'shard', 'arrow-up-right': 'shard', swords: 'shard', axe: 'hammer', feather: 'feather',
  wind: 'wave', waves: 'wave', activity: 'wave', minus: 'needle', needle: 'needle',
  flame: 'ember', 'flame-kindling': 'ember', 'heart-pulse': 'heart', 'heart-handshake': 'heart',
  'shield-check': 'shield', 'shield-plus': 'shield', 'shield-half': 'shield', 'shield-ban': 'shield',
  'shield-ellipsis': 'shield', 'badge-check': 'shield', 'badge-x': 'shield', eraser: 'shield',
  zap: 'bolt', lightning: 'bolt', sparkles: 'burst', sparkle: 'burst', asterisk: 'burst', bomb: 'burst',
  circle: 'ring', 'circle-dot': 'ring', 'circle-dashed': 'ring', disc: 'ring', gauge: 'hour',
  moon: 'moon', orbit: 'orbit', infinity: 'orbit', 'rotate-ccw': 'orbit', 'rotate-cw': 'orbit',
  'refresh-ccw': 'orbit', 'refresh-cw': 'orbit', 'repeat-2': 'orbit', 'undo-2': 'orbit',
  triangle: 'glass', copy: 'sigils', 'copy-plus': 'sigils', circles: 'sigils', split: 'sigils',
  snowflake: 'frost', crosshair: 'target', focus: 'target', navigation: 'compass', move: 'compass',
  'move-horizontal': 'compass', 'chevrons-right': 'step', footprints: 'step', 'trending-up': 'step',
  lamp: 'lantern', lightbulb: 'lantern', 'book-open': 'book', library: 'bookcase', brain: 'book',
  'bell-ring': 'bell', sunrise: 'sun', 'sun-medium': 'sun', timer: 'time', hourglass: 'time',
  'clock-3': 'hour', pause: 'hour', settings: 'hour', trees: 'roots', 'git-branch': 'roots',
  'share-2': 'chain', link: 'chain', network: 'chain', merge: 'chain', scissors: 'chain',
  'layout-grid': 'gate', 'between-horizontal-start': 'gate', 'panel-top': 'gate',
  mountain: 'glass', 'minimize-2': 'target', cloud: 'cloud', hand: 'glove',
};
const BLESSING_ICON_CARD = {
  dmg: 'ember',
  speed: 'boot',
  regen: 'ember',
  magazine: 'ring',
  edge: 'wave',
  dash: 'feather',
  flareReach: 'sun',
  pierce: 'shard',
  guard: 'shield',
  leech: 'glove',
  pruning: 'roots',
  dashTrail: 'step',
  afterbloom: 'bloom',
  bladeEcho: 'shard',
  glass: 'glassHeart',
  chain: 'chain',
  thorns: 'roots',
  runRevive: 'flamePair',
  aftershock: 'meteor',
  whiteStar: 'star',
  twinFlame: 'flamePair',
  ashCrown: 'crown',
  coalHeart: 'coal',
  lowGlow: 'lantern',
  patientAim: 'cloud',
  warmPocket: 'coal',
  dashBurst: 'step',
  comet: 'meteor',
  phoenixWake: 'phoenix',
  phoenixLaw: 'phoenix',
  gravityFlare: 'blackHole',
  dawnward: 'dawn',
  longDawn: 'dawn',
  emberMine: 'coal',
  blackHole: 'blackHole',
  sevenfold: 'sevenFlames',
  starfall: 'crystalRain',
  radiantDebt: 'sun',
  endless: 'flamePair',
  wickPointer: 'lantern',
  lastCoal: 'coal',
  furnaceMouth: 'furnace',
  crucible: 'furnace',
  furnaceEnd: 'furnace',
  crackedBell: 'blackBell',
  smolderstep: 'boot',
  kindredSparks: 'flamePair',
  redThread: 'thread',
  hearthTax: 'gem',
  bankedConstellation: 'constellation',
  clockworkFlame: 'hour',
  shatteredCrown: 'brokenCrown',
  seventhHand: 'glove',
  hearthWorld: 'heart',
  crownlessKing: 'brokenCrown',
  unmakingFlame: 'eclipse',
  sevenSuns: 'suns',
  doorStars: 'gate',
  livingConstellation: 'constellation',
  blackBell: 'blackBell',
  goldenThread: 'spool',
  onlyEmber: 'ember',
  starlessCrown: 'crown',
  finalMatch: 'match',
  brightNeedle: 'needle',
  longThread: 'spool',
  hotWire: 'thread',
  runningStitch: 'needle',
  cinderThread: 'spool',
  knottedLight: 'chain',
  wallscript: 'gate',
  constellationCage: 'constellation',
  seventhConstellation: 'constellation',
  hailstone: 'crystalRain',
  stormCoil: 'conductor',
  faultline: 'fault',
  lanternMoths: 'moth',
  sawHalo: 'saw',
  meteorCore: 'meteor',
  emberglow: 'lantern',
};

const BLESSING_MATERIALS = {
  fire: ['#6b3534', '#b65034', '#ee8746', '#ffda83', '#fff2b8'],
  copper: ['#523a38', '#92593d', '#cb935f', '#ebbd87', '#ffe1ac'],
  bronze: ['#584038', '#98663f', '#cc9654', '#edc97b', '#fff0b4'],
  silver: ['#35424a', '#586f79', '#92a7a9', '#ced9ce', '#fbf2cd'],
  leaf: ['#324537', '#60733e', '#9da759', '#cbd489', '#f0ecc0'],
  tide: ['#25424c', '#3d7079', '#64a5a8', '#a7d4c6', '#e0f0d7'],
  ice: ['#2f485f', '#507c9d', '#78b6d3', '#b9e0e4', '#f4f8dc'],
  glass: ['#354455', '#587b88', '#85b8bb', '#b8dfd4', '#eaf0ce'],
  rose: ['#663b45', '#a34f59', '#d57776', '#edaaa0', '#ffe3c2'],
  dusk: ['#40374f', '#695878', '#a28bb1', '#cdc0d4', '#f7e3d4'],
  gold: ['#5f4933', '#9e773c', '#d4a94e', '#f1cf75', '#fff0b5'],
  ink: ['#302b41', '#524963', '#847b98', '#afa5b8', '#e1d4cf'],
  paper: ['#504037', '#877155', '#bc9f72', '#e1c99b', '#f7e5bf'],
};

const BLESSING_ICON_MATERIAL = {
  ember: 'fire',
  shard: 'copper',
  bolt: 'gold',
  boot: 'copper',
  feather: 'tide',
  heart: 'rose',
  shield: 'silver',
  eye: 'bronze',
  frost: 'ice',
  wave: 'tide',
  burst: 'gold',
  ring: 'silver',
  orbit: 'dusk',
  gem: 'dusk',
  compass: 'bronze',
  magnet: 'rose',
  book: 'paper',
  sigils: 'glass',
  target: 'copper',
  star: 'gold',
  chain: 'silver',
  hammer: 'silver',
  sun: 'gold',
  moon: 'dusk',
  glass: 'glass',
  time: 'bronze',
  bell: 'bronze',
  lantern: 'bronze',
  skull: 'paper',
  crown: 'gold',
  cloud: 'ink',
  roots: 'leaf',
  hour: 'silver',
  bookcase: 'paper',
  gate: 'bronze',
  glove: 'copper',
  needle: 'silver',
  step: 'gold',
  blackHole: 'dusk',
  moth: 'paper',
  saw: 'silver',
  thread: 'rose',
  constellation: 'glass',
  meteor: 'fire',
  fault: 'copper',
  coal: 'fire',
  flamePair: 'fire',
  blackBell: 'ink',
  furnace: 'copper',
  match: 'fire',
  phoenix: 'fire',
  brokenCrown: 'gold',
  suns: 'gold',
  glassHeart: 'glass',
  crystalRain: 'ice',
  bloom: 'rose',
  dawn: 'gold',
  spool: 'copper',
  coil: 'bronze',
  conductor: 'dusk',
  sevenFlames: 'fire',
  eclipse: 'ink',
};

const blessingGlyphCache = new Map();
function blessingIconKind(card) {
  return (
    BLESSING_ICON_CARD[card.id] ||
    BLESSING_ICON_KIND[card.icon] ||
    (Object.hasOwn(BLESSING_ICON_MATERIAL, card.icon) ? card.icon : 'gem')
  );
}

const BLESSING_FACETS = { feather: 'woven', spool: 'woven', book: 'woven', thread: 'woven', roots: 'woven' };
function blessingFacetColor(body, light) {
  return '#' + [1, 3, 5].map((i) => {
    const a = parseInt(body.slice(i, i + 2), 16);
    const b = parseInt(light.slice(i, i + 2), 16);
    return Math.round(a + (b - a) * 0.28).toString(16).padStart(2, '0');
  }).join('');
}

function paintBlessingGlyph(kind) {
  const size = 32,
    pixels = new Array(size * size);
  const [shade, dark, body, light, glint] = BLESSING_MATERIALS[BLESSING_ICON_MATERIAL[kind]];
  const facet = blessingFacetColor(body, light);
  const ink = '#24202a',
    ember = '#ef8548',
    wick = '#ffda8f',
    binding = '#806246';
  function pixel(color, x, y) {
    if (x >= 0 && x < size && y >= 0 && y < size) pixels[y * size + x] = color;
  }
  function box(color, x, y, w = 1, h = 1) {
    for (let row = y; row < y + h; row++) for (let col = x; col < x + w; col++) pixel(color, col, row);
  }
  function line(color, x, y, endX, endY, width = 1) {
    const dx = Math.abs(endX - x),
      dy = -Math.abs(endY - y);
    const sx = x < endX ? 1 : -1,
      sy = y < endY ? 1 : -1;
    let error = dx + dy;
    for (;;) {
      box(color, x, y, width, width);
      if (x === endX && y === endY) break;
      const twice = error * 2;
      if (twice >= dy) {
        error += dy;
        x += sx;
      }
      if (twice <= dx) {
        error += dx;
        y += sy;
      }
    }
  }
  function path(color, width, ...points) {
    for (let i = 2; i < points.length; i += 2)
      line(color, points[i - 2], points[i - 1], points[i], points[i + 1], width);
  }
  function face(color, ...points) {
    const pairs = [];
    for (let i = 0; i < points.length; i += 2) pairs.push([points[i], points[i + 1]]);
    for (let y = Math.min(...pairs.map((p) => p[1])); y <= Math.max(...pairs.map((p) => p[1])); y++) {
      const scan = y + 0.5,
        edges = [];
      for (let i = 0, j = pairs.length - 1; i < pairs.length; j = i++) {
        const [ax, ay] = pairs[j],
          [bx, by] = pairs[i];
        if (ay > scan !== by > scan) edges.push(ax + ((scan - ay) * (bx - ax)) / (by - ay));
      }
      edges.sort((a, b) => a - b);
      for (let i = 0; i + 1 < edges.length; i += 2) {
        const left = Math.ceil(edges[i] - 0.5),
          right = Math.ceil(edges[i + 1] - 0.5);
        box(color, left, y, right - left, 1);
      }
    }
  }
  function oval(color, x, y, rx, ry) {
    for (let row = -ry; row <= ry; row++)
      for (let col = -rx; col <= rx; col++)
        if ((col / rx) ** 2 + (row / ry) ** 2 <= 1) pixel(color, x + col, y + row);
  }
  function sparkle(x, y, radius = 2) {
    line(light, x - radius, y, x + radius, y);
    line(light, x, y - radius, x, y + radius);
    pixel(glint, x, y);
  }
  function stone(x, y, w, h) {
    face(dark, x, y - h, x + w, y - 1, x + w - 1, y + 2, x, y + h, x - w, y + 1, x - w, y - 1);
    face(body, x, y - h, x + w, y - 1, x, y, x - w, y - 1);
    face(light, x, y - h, x + 1, y - 1, x - w, y - 1);
    face(shade, x + w, y - 1, x, y + h, x + 1, y);
    path(glint, 1, x - w + 1, y - 1, x - 1, y - h + 1);
  }
  function flame(x, y, scale) {
    const shape = (color, ...pts) => face(color, ...pts.map((v, i) => Math.round((i % 2 ? y : x) + v * scale)));
    shape(
      shade,
      -10,
      2,
      -8,
      -6,
      -6,
      -3,
      -3,
      -7,
      0,
      -15,
      4,
      -8,
      4,
      -3,
      8,
      -7,
      9,
      0,
      11,
      3,
      8,
      9,
      4,
      12,
      -4,
      12,
      -9,
      8
    );
    shape(body, -8, 3, -5, -3, -4, 0, 0, -8, 1, -11, 3, -5, 2, 1, 6, -3, 8, 1, 7, 7, 3, 10, -3, 10, -7, 7);
    shape(light, -5, 5, -2, 0, -2, 2, 1, -3, 2, 2, 5, 0, 5, 5, 2, 9, -2, 9);
    shape(glint, -2, 6, 1, 2, 1, 5, 3, 4, 2, 7, 0, 9);
  }
  function star(x, y, radius) {
    face(
      dark,
      x,
      y - radius,
      x + 2,
      y - 2,
      x + radius,
      y,
      x + 2,
      y + 2,
      x,
      y + radius,
      x - 2,
      y + 2,
      x - radius,
      y,
      x - 2,
      y - 2
    );
    face(light, x, y - radius, x, y, x - radius, y, x - 2, y - 2);
    face(body, x, y, x + radius, y, x + 2, y + 2, x, y + radius);
    pixel(glint, x, y);
  }
  function rim(x, y, rx, ry, width = 2) {
    oval(dark, x, y, rx, ry);
    oval(undefined, x, y, rx - width, ry - width);
    path(light, 1, x - rx + 1, y - 2, x - rx + 3, y - ry + 2, x - 2, y - ry + 1);
  }
  function crescent() {
    oval(body, 15, 16, 10, 12);
    oval(undefined, 21, 12, 9, 11);
    path(light, 2, 14, 5, 10, 8, 7, 13, 7, 18, 9, 22);
    path(shade, 1, 9, 23, 13, 26, 19, 26, 24, 22);
    sparkle(23, 8);
  }
  function bell(cracked) {
    rim(15, 6, 3, 3, 1);
    face(dark, 10, 9, 13, 7, 18, 7, 21, 10, 22, 16, 23, 19, 26, 22, 26, 24, 5, 24, 5, 22, 8, 18);
    face(body, 11, 10, 14, 8, 18, 8, 19, 12, 20, 18, 22, 21, 8, 21, 10, 18);
    path(light, 2, 12, 11, 11, 15, 10, 18);
    box(glint, 13, 9, 3);
    box(light, 6, 21, 19, 2);
    box(shade, 7, 24, 17);
    oval(dark, 16, 26, 3, 2);
    box(body, 15, 25, 3);
    if (cracked) path(glint, 1, 18, 11, 16, 15, 18, 16, 15, 20, 16, 21);
  }
  function crown(broken) {
    face(dark, 3, 8, 10, 13, 16, 5, 21, 13, 29, 8, 25, 23, 7, 23);
    face(body, 4, 9, 11, 16, 16, 8, 21, 16, 28, 10, 24, 21, 8, 21);
    path(light, 1, 5, 11, 9, 15, 11, 15, 16, 8);
    path(glint, 1, 16, 8, 16, 12);
    box(shade, 8, 21, 17, 4);
    box(body, 8, 21, 17, 2);
    box(light, 9, 21, 11);
    stone(16, 18, 3, 3);
    box(ember, 15, 17, 2, 2);
    if (broken) {
      path(undefined, 2, 20, 9, 19, 14, 21, 16, 19, 19, 21, 23);
      face(light, 23, 4, 26, 3, 24, 7);
    }
  }
  function heart(crystal) {
    face(shade, 3, 11, 6, 7, 11, 6, 16, 10, 20, 6, 25, 7, 28, 11, 28, 15, 24, 20, 16, 28, 5, 18, 3, 15);
    face(body, 4, 11, 7, 8, 11, 8, 16, 12, 21, 8, 25, 9, 26, 13, 23, 17, 15, 25, 5, 15);
    face(light, 5, 11, 8, 8, 11, 8, 14, 11, 9, 11, 6, 15, 5, 14);
    face(dark, 17, 21, 23, 15, 25, 11, 26, 14, 23, 19, 16, 26);
    pixel(glint, 8, 9);
    box(glint, 6, 11, 2);
    if (crystal) {
      path(glint, 1, 10, 10, 15, 14, 22, 9);
      path(light, 1, 15, 14, 16, 24);
      path(dark, 1, 6, 15, 15, 14, 24, 16);
    }
  }
  switch (kind) {
    case 'ember':
      flame(16, 17, 0.96);
      break;
    case 'flamePair':
      flame(10, 19, 0.66);
      flame(21, 15, 0.73);
      break;
    case 'sevenFlames':
      for (const [x, y] of [
        [5, 12],
        [9, 7],
        [16, 5],
        [23, 7],
        [27, 12],
        [5, 21],
        [27, 21],
      ]) {
        face(body, x - 2, y + 1, x - 1, y - 1, x + 1, y - 3, x + 2, y + 1, x, y + 3);
        pixel(glint, x, y + 1);
      }
      flame(16, 20, 0.69);
      break;
    case 'bolt':
      face(dark, 18, 3, 27, 3, 18, 13, 25, 13, 8, 29, 12, 18, 5, 18);
      face(body, 18, 4, 25, 4, 15, 15, 22, 14, 10, 26, 15, 16, 7, 17);
      path(glint, 1, 18, 5, 9, 15, 15, 14);
      break;
    case 'boot':
      face(shade, 8, 4, 20, 4, 19, 13, 21, 18, 26, 19, 28, 22, 27, 26, 5, 26, 4, 23, 7, 16);
      face(body, 9, 6, 18, 6, 16, 14, 18, 18, 22, 20, 25, 20, 26, 23, 7, 23, 8, 17);
      box(light, 8, 5, 12, 2);
      box(shade, 7, 22, 19, 2);
      box(light, 6, 24, 11);
      path(dark, 2, 14, 10, 17, 11);
      path(light, 1, 13, 9, 17, 10);
      path(dark, 2, 13, 13, 16, 14);
      path(light, 1, 12, 12, 16, 13);
      path(glint, 1, 21, 19, 24, 20);
      break;
    case 'feather':
      face(dark, 6, 25, 6, 19, 8, 14, 14, 7, 23, 3, 28, 4, 26, 10, 22, 14, 23, 14, 18, 18, 16, 18, 15, 21);
      face(body, 7, 22, 9, 15, 14, 9, 23, 4, 26, 4, 23, 9, 19, 11, 20, 12, 15, 16, 12, 17);
      path(light, 1, 10, 16, 15, 10, 23, 6);
      path(glint, 1, 5, 27, 13, 18, 22, 10);
      for (const pts of [
        [9, 17, 9, 14],
        [12, 14, 13, 10],
        [16, 10, 18, 7],
        [12, 19, 17, 18],
        [16, 15, 21, 14],
        [20, 11, 24, 9],
      ])
        path(shade, 1, ...pts);
      break;
    case 'heart':
    case 'glassHeart':
      heart(kind === 'glassHeart');
      break;
    case 'shield':
      face(dark, 4, 7, 11, 7, 16, 3, 21, 7, 28, 7, 27, 15, 24, 22, 16, 28, 8, 22, 5, 16);
      face(light, 6, 9, 12, 9, 16, 6, 21, 9, 26, 9, 25, 16, 22, 21, 16, 25, 10, 21, 7, 15);
      face(body, 8, 10, 13, 10, 16, 8, 20, 10, 24, 10, 23, 16, 20, 21, 16, 23, 11, 20, 9, 16);
      face(shade, 16, 8, 20, 10, 24, 10, 23, 16, 20, 20, 16, 23);
      path(glint, 1, 8, 10, 8, 13);
      box(light, 15, 11, 2, 7);
      box(light, 12, 13, 8, 2);
      break;
    case 'eye':
      face(dark, 2, 16, 6, 12, 11, 9, 17, 8, 23, 10, 30, 15, 25, 19, 21, 22, 14, 23, 7, 21);
      face('#e4cd9c', 4, 16, 10, 12, 15, 11, 22, 12, 27, 15, 21, 19, 16, 21, 9, 19);
      oval(shade, 16, 16, 5, 5);
      oval(body, 16, 15, 4, 4);
      oval(ink, 16, 15, 2, 4);
      pixel(glint, 14, 13);
      path(light, 1, 6, 12, 10, 9, 16, 8);
      break;
    case 'bloom':
      path('#739065', 2, 7, 27, 13, 22, 18, 16);
      face('#aec285', 7, 24, 5, 18, 8, 19, 11, 23);
      face('#6d8966', 12, 22, 16, 18, 20, 18, 18, 21);
      for (const [x, y] of [
        [16, 9],
        [21, 9],
        [24, 14],
        [20, 17],
        [15, 16],
      ]) {
        oval(dark, x, y, 4, 4);
        oval(body, x - 1, y - 1, 3, 3);
        box(light, x - 2, y - 2, 2);
      }
      oval('#ac7847', 19, 13, 3, 3);
      box(wick, 17, 12, 3, 2);
      break;
    case 'dawn':
      oval(dark, 16, 18, 8, 8);
      oval(body, 16, 17, 7, 7);
      oval(light, 15, 16, 5, 5);
      box(undefined, 3, 18, 27, 10);
      box(glint, 4, 18, 23);
      box(body, 7, 20, 15);
      box(dark, 12, 22, 6);
      for (const pts of [
        [16, 4, 16, 7],
        [6, 8, 8, 10],
        [25, 8, 23, 10],
        [3, 14, 6, 15],
        [26, 15, 28, 14],
      ])
        path(body, 1, ...pts);
      break;
    case 'frost':
      for (const [ax, ay, bx, by] of [
        [16, 3, 16, 28],
        [5, 9, 27, 22],
        [5, 22, 27, 9],
      ])
        line(body, ax, ay, bx, by, 2);
      for (const pts of [
        [12, 5, 16, 9, 20, 5],
        [12, 26, 16, 22, 20, 26],
        [4, 13, 10, 13, 10, 7],
        [23, 24, 23, 19, 28, 19],
        [4, 18, 10, 18, 10, 24],
        [23, 7, 23, 13, 28, 13],
      ])
        path(light, 1, ...pts);
      stone(16, 16, 4, 4);
      break;
    case 'crystalRain':
      for (const [x, y] of [
        [8, 17],
        [16, 12],
        [23, 19],
      ]) {
        face(body, x - 3, y, x, y - 5, x + 3, y - 4, x + 3, y, x - 4, y + 9);
        path(light, 1, x - 3, y + 6, x + 1, y - 3);
      }
      break;
    case 'wave':
      face(
        dark,
        2,
        22,
        7,
        20,
        10,
        15,
        13,
        9,
        17,
        6,
        23,
        6,
        27,
        9,
        27,
        13,
        24,
        10,
        20,
        10,
        18,
        13,
        18,
        16,
        21,
        19,
        27,
        19,
        29,
        16,
        28,
        22,
        23,
        25,
        15,
        26,
        10,
        24,
        5,
        25
      );
      face(
        body,
        4,
        22,
        9,
        19,
        13,
        11,
        17,
        8,
        23,
        7,
        25,
        9,
        19,
        9,
        16,
        13,
        16,
        17,
        20,
        21,
        25,
        21,
        21,
        23,
        16,
        24,
        10,
        22
      );
      path(light, 2, 8, 19, 12, 13, 15, 9, 19, 7, 22, 7);
      box(glint, 20, 6, 3);
      path(light, 1, 19, 19, 22, 20, 26, 19);
      break;
    case 'burst':
    case 'star':
      star(16, 16, 13);
      if (kind === 'burst') {
        for (const pts of [
          [5, 6, 9, 10],
          [23, 9, 26, 6],
          [6, 26, 9, 23],
          [23, 23, 26, 26],
        ])
          path(body, 1, ...pts);
      } else {
        sparkle(23, 6);
        sparkle(7, 25, 1);
      }
      break;
    case 'ring':
      rim(16, 16, 11, 11, 4);
      path(glint, 1, 8, 11, 11, 8, 14, 7);
      box(body, 21, 22, 3);
      break;
    case 'orbit':
      stone(16, 15, 6, 7);
      path(dark, 2, 5, 20, 4, 22, 8, 23, 13, 22, 21, 18, 27, 13, 28, 10, 24, 9);
      path(light, 1, 4, 20, 5, 22, 10, 22, 16, 20, 24, 15, 27, 12);
      stone(5, 22, 3, 3);
      stone(25, 11, 3, 3);
      break;
    case 'blackHole':
      oval(dark, 16, 16, 9, 10);
      oval(body, 16, 16, 8, 9);
      oval('#171322', 16, 17, 7, 8);
      path(light, 1, 9, 13, 10, 10, 13, 8, 16, 7, 19, 8, 22, 11);
      path(shade, 2, 2, 20, 6, 18, 13, 17, 22, 16, 26, 14, 28, 14);
      path(body, 1, 2, 20, 7, 18, 16, 18, 23, 16, 28, 14, 29, 15);
      path('#edba9a', 1, 4, 21, 12, 20, 20, 19, 27, 16, 29, 15);
      path(glint, 1, 6, 20, 11, 19, 16, 19);
      pixel(light, 22, 22);
      break;
    case 'eclipse':
      oval('#bc764d', 16, 16, 9, 9);
      oval('#edb36e', 15, 15, 8, 8);
      oval(ink, 17, 14, 8, 8);
      path(wick, 1, 7, 16, 8, 20, 11, 23, 15, 24);
      for (const pts of [
        [5, 15, 3, 15],
        [7, 22, 5, 24],
        [12, 25, 11, 28],
        [19, 25, 20, 27],
        [8, 8, 6, 6],
      ])
        path(body, 1, ...pts);
      break;
    case 'gem':
    case 'glass':
    case 'shard':
      if (kind === 'gem') stone(16, 16, 11, 13);
      else if (kind === 'glass') {
        face(shade, 15, 3, 30, 25, 4, 26);
        face(body, 15, 5, 16, 22, 6, 24);
        face(light, 15, 5, 27, 23, 17, 22);
        path(glint, 1, 15, 6, 8, 20);
        path('#f6bb7e', 1, 18, 24, 27, 24);
      } else {
        face(dark, 5, 26, 8, 17, 17, 8, 28, 3, 24, 12, 13, 23);
        face(light, 7, 23, 9, 17, 18, 9, 25, 6, 14, 18);
        path(glint, 1, 10, 16, 18, 9, 23, 7);
        face(body, 9, 23, 19, 13, 24, 9, 20, 15);
      }
      break;
    case 'compass':
    case 'hour':
    case 'target': {
      rim(16, 16, 11, 11, 3);
      if (kind === 'compass') {
        face(body, 21, 7, 18, 18, 10, 25, 14, 14);
        face(light, 21, 7, 15, 16, 14, 14);
        line(shade, 12, 21, 16, 17, 2);
        pixel(glint, 16, 16);
      } else if (kind === 'hour') {
        line(light, 16, 16, 16, 9, 2);
        line(body, 16, 16, 21, 18, 2);
        pixel(glint, 16, 16);
        box(body, 11, 3, 10, 2);
        box(body, 13, 27, 6, 2);
      } else {
        for (const pts of [
          [16, 3, 16, 10],
          [3, 16, 10, 16],
          [22, 16, 29, 16],
          [16, 22, 16, 29],
        ])
          path(light, 1, ...pts);
        stone(16, 16, 3, 3);
      }
      break;
    }
    case 'magnet':
      path(shade, 5, 5, 7, 5, 19, 10, 24, 18, 25, 24, 19, 24, 7);
      path(body, 3, 6, 8, 6, 18, 11, 23, 19, 23, 25, 17, 25, 8);
      box('#cdd3c8', 5, 6, 5, 6);
      box('#cdd3c8', 24, 6, 5, 6);
      box(glint, 5, 6, 4);
      box(glint, 24, 6, 4);
      break;
    case 'book':
    case 'bookcase':
      if (kind === 'bookcase') {
        box(shade, 4, 5, 24, 23);
        box(dark, 6, 4, 21, 3);
        box(light, 6, 4, 18);
        for (const [x, y, h, col] of [
          [7, 10, 6, body],
          [11, 8, 8, '#a3634f'],
          [16, 9, 7, light],
          [21, 8, 8, '#76938c'],
          [8, 20, 5, light],
          [15, 19, 6, body],
          [21, 19, 6, '#a3634f'],
        ]) {
          box(col, x, y, 3, h);
          box(shade, x, y + 1, 3);
        }
        box(body, 5, 16, 22, 2);
        box(body, 5, 26, 22, 2);
      } else {
        face('#73443b', 3, 7, 13, 7, 16, 10, 20, 7, 28, 6, 29, 23, 21, 24, 16, 26, 12, 24, 3, 23);
        face(body, 4, 7, 11, 7, 15, 10, 15, 23, 10, 21, 4, 21);
        face(light, 17, 10, 21, 7, 27, 7, 27, 21, 21, 21, 17, 23);
        for (const y of [11, 14, 17]) {
          path(dark, 1, 6, y, 10, y, 13, y + 1);
          path(body, 1, 19, y + 1, 22, y, 25, y);
        }
        box(glint, 24, 7, 3);
        line(shade, 16, 10, 16, 24);
      }
      break;
    case 'sigils':
      for (const [x, y] of [
        [9, 20],
        [21, 12],
      ]) {
        face(dark, x - 5, y, x, y - 8, x + 6, y, x, y + 8);
        face(light, x - 4, y, x, y - 6, x, y);
        face(body, x, y, x + 4, y, x, y + 6);
        pixel(glint, x - 2, y - 2);
      }
      break;
    case 'chain':
      for (const [x, y] of [
        [10, 21],
        [21, 10],
      ]) {
        path(
          dark,
          3,
          x - 5,
          y + 1,
          x + 1,
          y - 5,
          x + 4,
          y - 5,
          x + 6,
          y - 3,
          x + 6,
          y,
          x,
          y + 6,
          x - 3,
          y + 6,
          x - 5,
          y + 4,
          x - 5,
          y + 1
        );
        path(light, 1, x - 4, y + 1, x + 2, y - 4, x + 4, y - 4);
      }
      line(body, 11, 19, 19, 11, 3);
      line(glint, 12, 19, 18, 13);
      break;
    case 'hammer':
      path(binding, 4, 7, 25, 20, 12);
      path('#d4985d', 1, 8, 26, 19, 15);
      face(dark, 12, 8, 18, 3, 22, 4, 28, 11, 28, 15, 23, 19, 16, 13);
      face(light, 13, 8, 17, 5, 21, 5, 24, 8, 19, 12);
      face(body, 17, 12, 21, 9, 26, 12, 26, 14, 22, 17);
      box(glint, 17, 5, 4);
      break;
    case 'sun':
    case 'suns':
      if (kind === 'suns') {
        for (const [x, y] of [
          [5, 10],
          [14, 4],
          [24, 7],
          [28, 18],
          [21, 26],
          [7, 24],
        ]) {
          oval(body, x, y, 2, 2);
          pixel(glint, x - 1, y - 1);
        }
      } else {
        for (const pts of [
          [16, 2, 16, 6],
          [16, 26, 16, 29],
          [2, 16, 6, 16],
          [26, 16, 29, 16],
          [6, 6, 9, 9],
          [23, 23, 26, 26],
          [6, 26, 9, 23],
          [23, 9, 26, 6],
        ])
          path(body, 2, ...pts);
      }
      oval(dark, 16, 16, 8, 8);
      oval(body, 15, 15, 7, 7);
      oval(light, 14, 14, 5, 5);
      path(glint, 1, 11, 14, 12, 12, 14, 11);
      break;
    case 'moon':
      crescent();
      break;
    case 'time':
      path(shade, 2, 7, 5, 8, 10, 14, 15, 14, 17, 8, 22, 7, 27);
      path(body, 2, 23, 5, 22, 10, 17, 15, 17, 17, 22, 22, 23, 27);
      face(light, 10, 10, 22, 10, 16, 15);
      line(body, 16, 15, 16, 21);
      face(body, 9, 25, 16, 20, 23, 25);
      box(dark, 5, 3, 22, 3);
      box(dark, 5, 26, 22, 3);
      box(glint, 6, 3, 19);
      box(light, 6, 26, 17);
      break;
    case 'bell':
    case 'blackBell':
      bell(kind === 'blackBell');
      break;
    case 'lantern':
      rim(16, 7, 5, 4, 2);
      face(shade, 7, 10, 12, 8, 20, 8, 25, 10, 24, 13, 22, 23, 25, 25, 24, 27, 8, 27, 7, 25, 9, 23, 8, 13);
      face('#773e30', 10, 13, 22, 13, 20, 23, 12, 23);
      flame(16, 18, 0.39);
      path(body, 1, 9, 12, 11, 23, 21, 23, 23, 12);
      box(light, 8, 10, 16, 2);
      box(body, 9, 25, 14, 2);
      box(glint, 9, 10, 5);
      break;
    case 'skull':
      face(dark, 4, 11, 8, 6, 15, 4, 22, 5, 27, 10, 27, 17, 24, 20, 22, 20, 22, 25, 18, 27, 11, 26, 9, 22, 5, 20);
      face(body, 6, 10, 11, 6, 19, 6, 24, 9, 25, 16, 21, 19, 21, 23, 12, 23, 10, 19, 6, 17);
      path(light, 2, 7, 12, 10, 8, 16, 6);
      oval(shade, 11, 15, 3, 3);
      oval(shade, 21, 14, 3, 3);
      face(shade, 16, 17, 18, 20, 15, 20);
      box(shade, 14, 22, 1, 3);
      box(shade, 18, 22, 1, 3);
      break;
    case 'crown':
    case 'brokenCrown':
      crown(kind === 'brokenCrown');
      break;
    case 'cloud':
      oval(dark, 16, 20, 12, 5);
      oval(body, 10, 17, 6, 5);
      oval(body, 17, 13, 7, 6);
      oval(dark, 23, 18, 5, 4);
      path(light, 2, 5, 17, 8, 14, 11, 14, 13, 10, 17, 8, 19, 8);
      path(shade, 1, 9, 25, 15, 25, 17, 24);
      path(body, 1, 14, 28, 21, 27);
      break;
    case 'roots':
      path(dark, 3, 16, 6, 15, 15, 16, 20, 13, 24, 10, 26);
      for (const pts of [
        [16, 15, 11, 13, 7, 8],
        [16, 13, 20, 10, 22, 5],
        [16, 18, 22, 19, 25, 23],
        [15, 18, 11, 20, 8, 24, 4, 25],
        [16, 19, 18, 23, 18, 27],
        [16, 16, 21, 15, 26, 10],
      ])
        path(body, 2, ...pts);
      for (const [x, y] of [
        [6, 7],
        [21, 5],
        [24, 10],
      ]) {
        box(light, x, y, 3, 2);
        pixel(glint, x, y);
      }
      line(light, 15, 9, 15, 15);
      break;
    case 'glove':
      face(
        dark,
        5,
        14,
        8,
        13,
        12,
        17,
        10,
        7,
        12,
        5,
        15,
        12,
        15,
        4,
        18,
        3,
        19,
        12,
        21,
        5,
        23,
        6,
        22,
        14,
        25,
        10,
        27,
        11,
        25,
        18,
        22,
        23,
        21,
        27,
        12,
        27,
        11,
        23,
        7,
        19
      );
      face(
        body,
        8,
        15,
        12,
        19,
        14,
        18,
        12,
        10,
        15,
        16,
        16,
        15,
        17,
        7,
        18,
        15,
        21,
        11,
        20,
        17,
        24,
        14,
        22,
        19,
        19,
        23,
        14,
        23
      );
      box(light, 12, 24, 9, 2);
      path(light, 1, 8, 15, 12, 20);
      break;
    case 'needle':
    case 'thread':
      if (kind === 'thread') path('#de8877', 2, 4, 18, 8, 13, 12, 14, 12, 20, 17, 23, 21, 18, 25, 10);
      face(dark, 3, 28, 18, 10, 23, 4, 26, 3, 28, 5, 27, 8, 22, 13);
      path(light, 1, 5, 25, 20, 10, 25, 5);
      line(ink, 22, 9, 25, 6);
      break;
    case 'step':
      for (const x of [4, 15]) {
        face(dark, x, 6, x + 5, 6, x + 12, 15, x + 5, 25, x, 25, x + 7, 15);
        path(light, 2, x + 2, 7, x + 9, 15, x + 3, 23);
      }
      break;
    case 'moth':
      face(
        dark,
        15,
        14,
        8,
        8,
        2,
        8,
        4,
        20,
        8,
        22,
        13,
        20,
        13,
        25,
        16,
        22,
        19,
        25,
        20,
        20,
        25,
        22,
        29,
        18,
        30,
        7,
        23,
        8,
        18,
        13
      );
      face(body, 4, 9, 10, 11, 14, 15, 12, 19, 7, 20, 5, 16);
      face(light, 28, 9, 22, 11, 18, 16, 21, 19, 25, 19);
      oval('#68453a', 9, 15, 2, 2);
      oval('#68453a', 24, 14, 2, 2);
      pixel(glint, 9, 14);
      pixel(glint, 24, 13);
      path(binding, 1, 12, 7, 15, 11, 16, 17, 16, 21);
      path(binding, 1, 20, 7, 17, 11);
      box(ember, 15, 13, 3, 5);
      box(wick, 16, 13, 1, 2);
      break;
    case 'saw':
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4,
          point = (radius, turn) => [
            16 + Math.round(Math.cos(a + turn) * radius),
            16 + Math.round(Math.sin(a + turn) * radius),
          ];
        face(body, ...point(8, -0.3), ...point(13, 0.04), ...point(10, 0.2), ...point(8, 0.4));
      }
      rim(16, 16, 9, 9, 4);
      oval(ember, 16, 16, 3, 3);
      pixel(wick, 15, 15);
      break;
    case 'constellation':
      path(dark, 2, 4, 19, 11, 7, 18, 17, 25, 10, 27, 22, 16, 26, 4, 19);
      path(body, 1, 11, 7, 25, 10);
      path(light, 1, 4, 19, 11, 7, 18, 17, 25, 10, 27, 22, 16, 26);
      for (const [x, y] of [
        [4, 19],
        [11, 7],
        [18, 17],
        [25, 10],
        [27, 22],
        [16, 26],
      ])
        sparkle(x, y, 2);
      break;
    case 'meteor':
      face(dark, 4, 20, 9, 12, 17, 9, 18, 5, 20, 9, 28, 3, 24, 13, 21, 16, 23, 17, 14, 26, 8, 28, 4, 25);
      face(body, 6, 20, 12, 13, 17, 12, 24, 7, 21, 13, 13, 21);
      oval(light, 10, 21, 5, 5);
      oval(glint, 9, 20, 2, 2);
      line(light, 16, 10, 22, 5);
      break;
    case 'fault':
      face(dark, 2, 22, 7, 17, 11, 17, 16, 10, 18, 12, 15, 19, 9, 23);
      face(body, 3, 21, 9, 16, 12, 16, 17, 9, 15, 14, 10, 20);
      face(shade, 14, 24, 19, 18, 22, 17, 23, 11, 27, 7, 25, 18, 21, 22);
      path(light, 1, 4, 21, 9, 17, 12, 17, 16, 12);
      path(ember, 2, 11, 26, 16, 20, 18, 20, 21, 14, 25, 10);
      break;
    case 'coal':
      face(shade, 3, 18, 5, 11, 12, 6, 21, 7, 27, 13, 28, 21, 21, 26, 10, 27);
      face(dark, 5, 16, 9, 10, 16, 8, 20, 12, 14, 17);
      face('#453944', 16, 16, 22, 12, 25, 15, 25, 20, 20, 23);
      path(body, 1, 6, 20, 12, 18, 16, 13, 20, 12);
      path(light, 1, 12, 18, 13, 20, 12, 24);
      break;
    case 'furnace':
      face(shade, 5, 13, 9, 7, 13, 5, 20, 5, 25, 9, 28, 14, 28, 26, 4, 26);
      face(body, 7, 14, 11, 9, 16, 7, 21, 9, 25, 14, 25, 23, 7, 23);
      face(ink, 10, 16, 12, 12, 17, 10, 22, 14, 23, 22, 10, 22);
      flame(16, 18, 0.42);
      box(dark, 5, 24, 22, 3);
      box(light, 8, 24, 15);
      box(shade, 11, 19, 1, 4);
      box(shade, 20, 19, 1, 4);
      break;
    case 'match':
      line(binding, 6, 26, 19, 13, 3);
      line('#d8ae7e', 7, 26, 19, 14);
      flame(21, 12, 0.61);
      break;
    case 'phoenix':
      face(
        dark,
        2,
        7,
        9,
        12,
        13,
        12,
        17,
        15,
        20,
        10,
        29,
        5,
        26,
        12,
        22,
        17,
        24,
        16,
        18,
        21,
        13,
        26,
        7,
        28,
        11,
        21,
        6,
        18
      );
      face(body, 3, 8, 11, 14, 15, 14, 17, 17, 23, 11, 27, 8, 23, 15, 19, 18, 16, 19, 11, 24, 13, 19, 7, 15);
      path(light, 1, 5, 10, 11, 15, 15, 15);
      path(light, 1, 18, 17, 23, 12, 26, 10);
      face(glint, 16, 16, 17, 11, 20, 10, 23, 12, 20, 12, 19, 16);
      break;
    case 'spool':
      face(shade, 5, 9, 15, 3, 21, 5, 22, 8, 24, 17, 28, 20, 28, 23, 17, 28, 11, 26, 10, 23, 8, 14, 5, 13);
      face(body, 8, 11, 16, 6, 20, 8, 12, 13);
      face('#b87861', 10, 14, 20, 9, 23, 18, 13, 23);
      for (let i = 0; i < 3; i++) path('#edac81', 1, 12 + i, 15 + i * 2, 19 + i, 12 + i * 2);
      face(light, 12, 24, 24, 18, 27, 21, 17, 26);
      path('#cf7d67', 1, 21, 26, 24, 28, 29, 26);
      break;
    case 'conductor':
      face(shade, 4, 27, 9, 23, 23, 23, 28, 27, 24, 29, 8, 29);
      path(body, 1, 7, 26, 11, 24, 22, 24, 25, 26);
      face(dark, 11, 24, 13, 12, 10, 7, 16, 2, 22, 7, 19, 12, 21, 24);
      face(body, 14, 22, 14, 12, 12, 7, 16, 4, 20, 7, 17, 12, 18, 22);
      path(glint, 1, 16, 6, 15, 12, 16, 18);
      path(light, 1, 10, 14, 21, 17, 11, 20, 22, 22);
      path(dark, 1, 5, 18, 8, 15, 10, 17);
      path(light, 1, 3, 21, 7, 18, 5, 15, 10, 12);
      path(light, 1, 21, 9, 25, 11, 24, 14, 28, 16);
      box(glint, 16, 5, 1, 2);
      break;
    case 'coil':
      box(shade, 10, 23, 12, 4);
      box(body, 7, 26, 18, 2);
      box(light, 9, 25, 12);
      box(dark, 14, 9, 5, 14);
      line(light, 14, 10, 14, 22);
      for (const y of [12, 16, 20]) path(body, 2, 10, y + 1, 19, y - 2, 22, y - 1);
      oval(light, 16, 7, 4, 4);
      pixel(glint, 15, 5);
      break;
    case 'gate':
      face(
        shade,
        4,
        28,
        4,
        13,
        7,
        8,
        12,
        4,
        19,
        4,
        25,
        8,
        28,
        13,
        28,
        28,
        22,
        28,
        22,
        14,
        19,
        10,
        13,
        10,
        10,
        14,
        10,
        28
      );
      path(body, 2, 5, 26, 5, 14, 9, 8, 14, 5, 19, 5, 24, 9, 26, 14, 26, 25);
      path(light, 1, 6, 14, 9, 9, 14, 6);
      box(body, 3, 26, 8, 2);
      box(dark, 22, 26, 7, 2);
      sparkle(16, 17);
      break;
  }
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = size;
  const ctx = sprite.getContext('2d');
  for (let y = 1; y < size - 1; y++)
    for (let x = 1; x < size - 1; x++) {
      const i = y * size + x;
      let color = pixels[i];
      if (color === body) {
        const bevel = (x * 3 + y * 5) % 9;
        if (!pixels[i - size] && y < 24) color = light;
        else if (pixels[i + size] === shade && bevel < 4) color = dark;
        else if (pixels[i - size] === light && bevel < 3) color = light;
        else if (pixels[i - 1] === body && pixels[i + 1] === body && bevel === 0)
          color = BLESSING_FACETS[kind] === 'woven' ? dark : facet;
      }
      color ||= pixels[i - 1] || pixels[i + 1] || pixels[i - size] || pixels[i + size] ? '#1d1921' : null;
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  return sprite;
}

function blessingIcon(card) {
  const kind = blessingIconKind(card);
  let sprite = blessingGlyphCache.get(kind);
  if (!sprite) {
    sprite = paintBlessingGlyph(kind);
    blessingGlyphCache.set(kind, sprite);
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = sprite.width;
  canvas.className = 'blessing-pixel-icon';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.getContext('2d').drawImage(sprite, 0, 0);
  return canvas;
}


function buildCards() {
  const u = G.run.up,
    eligible = (o) =>
      (u[o.id] || 0) < o.max &&
      (!o.unlock || armoryData()[o.unlock]) &&
      G.floor >= (o.minFloor || 1);
  let pool = POOL.filter(eligible),
    restoreIds = G.restoreCardIds || [],
    restoring = restoreIds.length > 0,
    picks = restoreIds
      .map(
        (id) =>
          POOL.find((o) => o.id === id) || (id === MYTHIC_FALLBACK.id ? MYTHIC_FALLBACK : null)
      )
      .filter(Boolean);
  G.restoreCardIds = null;
  if (!pool.some((o) => o.r === 0)) pool.push(MYTHIC_FALLBACK);
  while (picks.length < 3 && pool.length) {
    const rarity = rollRarity(pool),
      tier = pool.filter((o) => o.r === rarity);
    let total = tier.reduce((n, o) => n + o.w, 0),
      roll = Math.random() * total,
      sel = tier[0];
    for (const o of tier) {
      roll -= o.w;
      if (roll <= 0) {
        sel = o;
        break;
      }
    }
    picks.push(sel);
    pool = pool.filter((o) => o !== sel && (sel.r !== 3 || o.r !== 3));
  }
  const wrap = T('cards');
  wrap.replaceChildren();
  for (let i = 0; i < picks.length; i++) {
    const o = picks[i],
      rank = u[o.id] || 0,
      el = document.createElement('button');
    el.className = 'card' + (o.r === 3 ? ' mythic-reveal' : '');
    el.dataset.r = o.r;
    el.type = 'button';
    const pips =
      o.max <= 8
        ? '<div class="pips">' +
          Array.from({ length: o.max }, (_, k) => `<em class="${k < rank ? 'on' : ''}"></em>`).join(
            ''
          ) +
          '</div>'
        : '';
    el.innerHTML = `<span class="key">${i + 1}</span><div class="rar">${RARITY[o.r].n}</div><div class="ic"></div><div class="nm cinzel">${o.name}</div><div class="ds">${o.ds}</div>${pips}<div class="card-rank">${o.consumable ? 'TAKE THE WARMTH' : rank ? 'RANK ' + (rank + 1) : 'NEW BLESSING'}</div>`;
    el.querySelector('.ic').appendChild(blessingIcon(o));
    el._up = o;
    on(el, 'click', () => chooseCard(i));
    wrap.appendChild(el);
  }
  G.cardPool = picks;
  const mythic = picks.find((o) => o.r === 3),
    level = T('levelup'),
    frame = T('luWrap');
  level.classList.toggle('mythic-offer', !!mythic);
  frame.classList.toggle('mythic-draft', !!mythic);
  if (mythic) T('luSub').textContent = 'A MYTHIC BLESSING HAS ANSWERED';
  refreshIcons();
  if (mythic && !restoring)
    setTimeout(() => {
      if (G.state === 'levelup' && G.cardPool?.includes(mythic)) sfx('mythicReveal');
    }, 140);
}
const rarityFeelChooseCard = chooseCard;
chooseCard = function (i) {
  const chosen = G.state === 'levelup' && G.cardPool?.[i],
    mythic = chosen?.r === 3 ? chosen : null;
  rarityFeelChooseCard(i);
  if (mythic) {
    G.run.mythicsFound = (G.run.mythicsFound || 0) + 1;
    toast('MYTHIC Ã‚Â· ' + mythic.name, 'the dark gave up something rare');
    sfx('mythicClaim');
    saveNow();
  }
};

const rarityFeelStyle = document.createElement('style');
rarityFeelStyle.textContent = `
.blessing-pixel-icon{display:block;width:min(64px,100%);height:auto;aspect-ratio:1;image-rendering:pixelated;pointer-events:none}
body.ui-reborn .card .ic:has(> .blessing-pixel-icon){transform:none;border:0;border-radius:0;isolation:isolate;box-shadow:none;background:none}
body.ui-reborn .card .ic:has(> .blessing-pixel-icon)::before{inset:8%;border:1px solid rgba(var(--relic-rgb),.24);background:linear-gradient(145deg,rgba(var(--relic-rgb),.09),#13100f 76%);transform:rotate(45deg);box-shadow:inset 1px 1px #ffe5b21a;animation:none;z-index:-1}
body.ui-reborn .card .ic:has(> .blessing-pixel-icon)::after{display:none}
.card .ic > .blessing-pixel-icon{position:relative;width:min(64px,100%);transform:rotate(-45deg)}
body.ui-reborn .card .ic > .blessing-pixel-icon{transform:none}
#levelup.mythic-offer{background:radial-gradient(ellipse at 50% 38%,#6e431f45,#1a102a9c 42%,#03050bed 86%)}
#luWrap.mythic-draft{border-color:#ffd58bd4;box-shadow:0 24px 90px #000d,0 0 42px #ffad4b38,0 0 110px #9e5cff24,inset 0 0 45px #d8902a13;animation:mythicFrameWake 1.15s cubic-bezier(.16,.8,.2,1) both}
#luWrap.mythic-draft #luTitle{color:#fff0c1;text-shadow:0 0 12px #fff3c288,0 0 32px #ff9d4c66}#luWrap.mythic-draft #luSub{color:#f6c878;text-shadow:0 0 15px #d18243;animation:mythicLetters 2.4s ease-in-out infinite}
.card.mythic-reveal{--relic:#ffe2a0;--relic-rgb:255,185,93;border-color:#ffe4a2;box-shadow:0 0 0 1px #9c6cff66,0 18px 52px #000c,0 0 38px #ff9d4b6b,0 0 80px #9958dd2e,inset 0 0 32px #ffcb7b16;animation:mythicCardArrive 1.05s cubic-bezier(.12,.83,.19,1) backwards}
.card.mythic-reveal::before{inset:5px;border-color:#ffe3a47a;box-shadow:inset 0 0 18px #9c6cff26}.card.mythic-reveal::after{background:linear-gradient(115deg,transparent 39%,#ffffff08 44%,#ffe8ad69 48%,#ffffffbd 50%,#b67bff4a 53%,transparent 59%);animation:mythicCardSweep 2.8s .7s ease-in-out infinite}
.card.mythic-reveal .ic{background:radial-gradient(circle,#fff4c52b,#8e4ec71c 48%,#070911 72%);box-shadow:0 0 22px #ffba6170,0 0 48px #9e61df35,inset 0 0 16px #fff0b52b}.card.mythic-reveal .ic::before{border-color:#ffe0a866;animation:mythicDiamond 3.8s linear infinite}.card.mythic-reveal .ic::after{border-color:#c68bff77;box-shadow:0 0 18px #ffad5366;animation:slowRevolve 8s linear infinite}.card.mythic-reveal .ic svg{color:#fff1b9;filter:drop-shadow(0 0 6px #fff) drop-shadow(0 0 13px #ff9f4d)}
.card.mythic-reveal .rar{color:#ffe6a5!important;text-shadow:0 0 8px #fff1bd,0 0 18px #ff9e4e}.card.mythic-reveal .nm{color:#fff2d0;text-shadow:0 0 16px #e99a4a55}.card.mythic-reveal:hover,.card.mythic-reveal:focus-visible{border-color:#fff2ca;box-shadow:0 22px 58px #000d,0 0 50px #ffac526f,0 0 100px #a15de345,inset 0 0 28px #ffd8931f}
@keyframes mythicFrameWake{0%{opacity:.25;transform:scale(.94);filter:brightness(2)}35%{filter:brightness(1.35)}100%{opacity:1;transform:none;filter:none}}@keyframes mythicCardArrive{0%{opacity:0;transform:translateY(42px) rotateX(18deg) scale(.82);filter:brightness(3)}45%{opacity:1;transform:translateY(-9px) rotateX(-2deg) scale(1.045);filter:brightness(1.35)}100%{transform:none;filter:none}}@keyframes mythicCardSweep{0%,18%{transform:translateX(-70%) rotate(7deg)}52%,100%{transform:translateX(62%) rotate(7deg)}}@keyframes mythicLetters{0%,100%{opacity:.72}50%{opacity:1}}@keyframes mythicDiamond{to{transform:rotate(360deg)}}
@media(max-width:700px){.card.mythic-reveal{box-shadow:0 0 0 1px #9c6cff55,0 8px 30px #000b,0 0 28px #ff9d4b55,0 0 55px #9958dd25}}
`;
if (document.head) document.head.appendChild(rarityFeelStyle);

const finalGuardianSfx = sfx;
sfx = function (name, a) {
  finalGuardianSfx(name, a);
  if (name !== 'bossLaser' || !AC || !save.sfx) return;
  thump(118, 34, 0.48, 0.11);
  air(0.75, 0.065, 260, 2600, 0.72, 0, 'bandpass');
  swell([82.41, 123.47, 164.81, 246.94], 1.25, 0.032, 0.04);
  bell(987.77, 0.75, 0.022, 0.28, true);
};
