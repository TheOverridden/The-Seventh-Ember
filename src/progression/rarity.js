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

const BLESSING_GLYPHS = {
  ember: '......d...../.....do...../.....do.d.../...d.orod.../...dohrdo.../..dohrrood../..ohrwwrod../.dohrhwrrod./.dohhwwrrrd./..ddohrrdd../....dddd....',
  shard: '.........dd./.......ddro./......drrhd./.....drrhd../....drrhd.../...drrhd..d./..drrhd..dr./.drrhd..dr../.orhd..dr.../.odd..dr..../.d...dr...../.....d......',
  bolt: '......ddddd./.....drohd../....drohd.../...drohd..../..drrhddddd./.drrhhoohd../..dddddhd.../.....dhd..../....dhd...../...dhd....../..dd......../..d.........',
  boot: '....ddddd.../....dhrod.../....dhrod.../...ddhrdd.../...dohrod.../...dohrodd../...dohrrood./..dohwwhrrod/..dohrrrrrod/.ddoooooood./.ddddddddd../....d.......',
  feather: '........ddd./......ddhhd./.....dhrhd../....dhrhd.../...dhohd..../...dohdd..../..doohrd..../..dhrdd...../..drd......./.drd......../.dd........./............',
  heart: '............ /..dd..dd..../.dhhddohd.../dhwwrrhhrd../dhwrrrrrod../.dhrrrrod.../..dhrrrd..../...dhod...../....dd......',
  shield: '...dddddd.../..drrrrrrd../.drohhhrrrd./.drohhhrrrd./.drohwhrrrd./.drorhrrord./.drorrooord./..droooord../...droord.../....drd...../.....d......',
  eye: '............ /.....dd...../...ddoodd.../..doohhood../.dohrwwrhod./dohhwwwwhhod/.dohwwwwhod./..dorwwrod../...ddoodd.../.....dd.....',
  frost: '.....hd...../..d..hd..d../..hd.hd.dh../...hhhdhh.../....hhhhd.../.hhhhhhhhhd./....hhhhd.../...hhhdhh.../..hd.hd.dh../..d..hd..d../.....hd.....',
  wave: '.........dh./.......dhhd./.....dhhrd../...dhhrrrh../..dhrrrrhd../.dhrrrhhdd../dhrrrhd..d../.drrhd..dhh./..dd..dhhrd./....dhhrdd../..dhrdd.....',
  burst: '.....d....../.....h..d.../..d..h.d...d/...h.h.h..d./....hhh.h.../.hhhhwhhhh../....hwh...../...h.h.h..d./..d..h..d.../.....d......',
  ring: '.....dd...../...ddoodd.../..drohhord../.droddddord./.dood..dood./drodd..ddord/dhod....dord/.dood..dood./.dorrddrord./..dorrorod../...ddoodd.../.....dd.....',
  orbit: '......dd..../.....dhrd.../....ddrrd.../..ddo.ddoo../.dhrddo..od./.dhrdd.oadd./..ddoodddhd./..ohd..drrd./...oddoddd../....doo...../.....d......',
  gem: '.....hh...../....hhhhd.../...hhwwhrd../..dhwwwrrrd./.dhwwwrrrrod/..dhhrrrod../...dhrrrd.../....drod..../.....dd.....',
  compass: '.....dd...../....drod..../....dhod..../...dhrord.../.ddhrrorddd./dhorhwrroord/.ddhrrorddd./...drrord.../....dod...../....dod...../.....d......',
  magnet: '..ddd..ddd../..dhd..dhd../..dhd..dhd../..dwd..dwd../..dwd..dwd../..drd..drd../..droddord../...droord.../....dddd....',
  book: '..ddddd.ddddd/.dhhohddhoodd/.dhhrwdhroOdd/.dhrwwdhroOdd/.dhhrwdhoordd/.dhhohdhoordd/.doododddoddd/..dddddddddd',
  sigils: '.......dddd./.......drhd./.......dhhd./.....d.drrd./....dhd.ddd./...dhrhd..../..dhrrrhd.../..drwhhrd.../...drrrd..../....ddd.....',
  target: '.....dh...../...dhdhdh.../..hd.dh.dh../.hd..dh..dh./.d...ww...d./hhhhwwwwhhhh/.d...ww...d./.dh..dh..hd./..dh.dh.hd../...dhdhdh.../.....hd.....',
  star: '.....hd...../.....hd...../....hwhd..../hhhhhwhhhhh./.dhrwwrrhd../..dhrwrhd.../...dhrhd..../...dhdhd..../..dhd.dhd.../..dd...dd...',
  chain: '........hh../......hhrhd./.....hhd.hd./....hhd.hd../...dhh.hd.../..dh.hhdd.../.dh.hhd...../.dhhhhd...../..hhdd......',
  hammer: '...hhhh...../..hwhrrd..../.hwhhrrrd.../hwhhrrrrrd../.dhrrrrrd.../..ddrrrd..../...drrdh..../....ddhrh.../......dhhr../.......dhhd./........ddd.',
  sun: '.....dh...../..d..hr..d../...h.dh.h.../....dhhd..../.hdhhwwhhdr./dhrhwwwwhrrd/.drrwwwwrrd./....dhhd..../...h.dh.h.../..d..hr..d../.....dh.....',
  moon: '.....dddd.../...ddhhrdd../..dwhhrd..../.dwhrrd...../.dwhrrd...../.dwrrrd...../.dwrhrod...d/..dwrhroddh./...dhrrrhhd./....dddddd..',
  glass: '.....dd...../....dhrd..../...dhrrrd.../..dhrrrrod../.dhrrrrrrod./dhrrrrrrrood/.dhwrwrrrod./..dhwrxrod../...dhrrdd.../....ddd.....',
  time: '.dddddddddd./.dhhhhhhhod./..dhrrrrhd../...dhrohd.../....dhd...../....dhd...../...dhrhd..../..dhwwrod.../.dhwhhhhrod./.dddddddddd.',
  bell: '.....hh...../....drrd..../...dhrrod.../..dwhrrrod../..dwhrrrod../..dwhrrrod../.dwhrrrrrod./dhhhhhhroood/.dddddddddd./....dhhd..../.....dd.....',
  lantern: '.....dd...../....dhod..../..ddhhrddd../..dhrrrrrd../..doddodod../..doghgopd../..dphwhrpd../..drrwrrrd../..dhrrrrrd../..dddddddd..',
  skull: '....dddd..../..ddhhoodd../.dhhrrrrrod./.dhddddddod./.drd..d..od./.drodddddod./..drrdorod../...drorod.../...dhodod.../....dddd....',
  crown: '.d........d./.hd..dd..dh./.hrd.dh.drh./.hrdhwhdrrh./.hwhhwhhrrh./.dhhwhhhhhd./.drooroorod./..dddddddd..',
  cloud: '.......dd.../.....ddood../....dwhorod./..ddoohhrod./.doohhhrrrod/dhrrrrrrrood/.dddddddddd.',
  roots: '.....dd...../..d..hd...d./...d.hd..hd./...hdhd.hd../....hhhdh.../.....hrd..../....dhrdd.../..dhhdrddh../.hhd.dh...h./.....dh.....',
  hour: '.....dh...../...hhordh.../..hr...orh../.ho.....orh./.hr..h..odh./.ho..wh.odh./.ho...w..dh./..hr....dh../...hhordh.../.....dh.....',
  bookcase: '.dddddddddd./.dhhrrrrorod/.dwdhhrhdrd./.dwdhhrhdrd./.dhhhrrrrrd./.dddddddddd./.dhodhhorod./.drwdhhordd./.drwdhhordd./.dddddddddd.',
  gate: '....dhhd..../...dhhrdd.../..dhrrordd../.dh rd.ordd./.dh d..ordd./.dh d..ordd./.dh d..ordd./.dh d..ordd./.dhhhhrordd./.dddddddddd.',
  glove: '.....hhd..../...dhdhdd.../...dh.hdh.../.d.dh.hdh.d./.hdhwrhhrdd./.dhrhwhrhd../..dhrwhhd.../...dhrhd..../....dddd....',
  needle: '.........dh./........dhhd/.......dhhd./......dhhd../.....dhhd.../....dhhd..../...dhhd..d../..dhhd..dh../.dhhd..dh.../..d...dh..../....dhhd....',
  step: '...d......d./...hd.....hd/...whd....wh/...dwhd...dw/...dwhd...dw/...whd....wh/...hd.....hd/...d......d.',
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
  dmg: 'ember', speed: 'boot', dash: 'feather', emberglow: 'lantern',
  blackHole: 'orbit', starlessCrown: 'crown', sevenSuns: 'sun', finalMatch: 'ember',
  brightNeedle: 'needle', hotWire: 'bolt', wallscript: 'gate', seventhConstellation: 'star',
};
const BLESSING_PIGMENTS = {
  ember: '#ef793f', shard: '#ff9f5d', bolt: '#f4c86a', boot: '#c9b079',
  feather: '#b7dbd8', heart: '#ed8780', shield: '#aebfb8', eye: '#d3a875',
  frost: '#a6d7eb', wave: '#86bebe', burst: '#f1c779', ring: '#a9b7d7', orbit: '#b89adf',
  gem: '#d1a1d9', compass: '#d7b682', magnet: '#e79a87', book: '#cca971',
  sigils: '#aabddd', target: '#f2a079', star: '#eedb96', chain: '#acb3cf', hammer: '#c4a888',
  sun: '#f4ba6b', moon: '#d2bde6', glass: '#a1d4d3', time: '#e6bd7d', bell: '#dbad6a',
  lantern: '#f1a85e', skull: '#c8beb0', crown: '#f0be72', cloud: '#b5a9ca', roots: '#b3c282',
  hour: '#b0bdc4', bookcase: '#be936e', gate: '#bcb2a4', glove: '#e6ad89', needle: '#b4dfdc',
  step: '#dabb8c',
};
const blessingGlyphCache = new Map();
function blessingIconKind(card) {
  return BLESSING_ICON_CARD[card.id] || BLESSING_ICON_KIND[card.icon] ||
    (BLESSING_GLYPHS[card.icon] ? card.icon : 'gem');
}
function blessingIconLight(pigment) {
  const rgb = [1, 3, 5].map((i) => Math.round(Number.parseInt(pigment.slice(i, i + 2), 16) * 0.58 + 101));
  return 'rgb(' + rgb.join(' ') + ')';
}
function blessingIcon(card) {
  const kind = blessingIconKind(card);
  const tier = card.r || 0;
  const key = kind + ':' + tier;
  let sprite = blessingGlyphCache.get(key);
  if (!sprite) {
    sprite = document.createElement('canvas');
    sprite.width = sprite.height = 20;
    const ctx = sprite.getContext('2d');
    const pigment = BLESSING_PIGMENTS[kind];
    const put = (color, x, y, w = 1, h = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };
    put('#2f2722', 4, 17, 12);
    put('#47392f', 6, 16, 8);
    put(pigment + '2b', 8, 15, 4);
    for (const side of [0, 1]) {
      const edge = side ? 18 : 1;
      put(pigment + '6e', edge, 6, 1, 3);
      put(pigment + '6e', edge, 11, 1, 3);
      put(pigment + '80', edge, 9, 1, 2);
      if (tier >= 2) {
        put(pigment + '70', edge + (side ? -2 : 2), 4, 1);
        put(pigment + 'a0', edge + (side ? -2 : 2), 15, 1);
      }
    }
    if (tier === 3) {
      put('#c9965a', 8, 1, 4);
      put('#ffe0a4', 9, 0, 2);
      put('#b77a51', 8, 19, 4);
    }
    const rows = BLESSING_GLYPHS[kind].split('/');
    const top = Math.floor((18 - rows.length) / 2);
    const pigments = {
      d: '#211a1b', o: pigment + '9f', r: pigment, h: blessingIconLight(pigment), w: '#fff3d6',
      p: '#713d37', g: '#f08542', x: '#4f3a52', a: '#684973', O: '#70473b',
    };
    for (let y = 0; y < rows.length; y++) {
      for (let x = 0; x < rows[y].length; x++) {
        const color = pigments[rows[y][x]];
        if (color) put(color, x + 4, y + top);
      }
    }
    blessingGlyphCache.set(key, sprite);
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 20;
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
    toast('MYTHIC · ' + mythic.name, 'the dark gave up something rare');
    sfx('mythicClaim');
    saveNow();
  }
};

const rarityFeelStyle = document.createElement('style');
rarityFeelStyle.textContent = `
.blessing-pixel-icon{display:block;width:min(52px,100%);height:auto;aspect-ratio:1;image-rendering:pixelated;pointer-events:none}
.card .ic > .blessing-pixel-icon{transform:rotate(-45deg)}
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
