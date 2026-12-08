const ENDLESS_BURDENS = [
  {
    id: 'longHunt',
    name: 'THE LONG HUNT',
    cat: 'Hunt',
    mark: '↟',
    unlock: 1,
    r: [
      'A hunter enters every third room you cross.',
      'Two hunters arrive every second room.',
      'Three hunters arrive every second room.',
    ],
  },
  {
    id: 'markedEmber',
    name: 'MARKED EMBER',
    cat: 'Hunt',
    mark: '⌖',
    unlock: 1,
    r: [
      'One marked creature stays alert on each floor.',
      'Two marked creatures stay alert on each floor.',
      'Your Dash briefly speeds up marked creatures.',
    ],
  },
  {
    id: 'closingHounds',
    name: 'CLOSING HOUNDS',
    cat: 'Hunt',
    mark: '⋔',
    unlock: 1,
    r: [
      'Two spectral hounds cut in from opposite room edges.',
      'Three spectral hounds cross the room.',
      'Four spectral hounds cross the room.',
    ],
  },
  {
    id: 'bloodScent',
    name: 'BLOOD SCENT',
    cat: 'Hunt',
    mark: '◒',
    unlock: 25,
    r: [
      'Creatures act faster when your health drops below 70%.',
      'Below half health, creatures attack and recover faster.',
      'The first hit that takes you below one third health calls a hunter.',
    ],
  },
  {
    id: 'gatekeeper',
    name: 'THE GATEKEEPER',
    cat: 'Hunt',
    mark: '▥',
    unlock: 50,
    r: [
      'A hardened elite waits near the exit.',
      'The Gatekeeper brings two escorts.',
      'The Gatekeeper gains more health and keeps its two escorts.',
    ],
  },
  {
    id: 'cutoff',
    name: 'CUTOFF',
    cat: 'Hunt',
    mark: '╫',
    unlock: 75,
    r: [
      'A burning line occasionally seals the path behind you.',
      'The line lasts longer and a second line closes from the side.',
      'The cut moves, forcing a committed escape.',
    ],
  },
  {
    id: 'secondShadow',
    name: 'THE SECOND SHADOW',
    cat: 'Echo',
    mark: '◐',
    unlock: 1,
    r: [
      'Every fourth enemy volley repeats with pale shots.',
      'Every third enemy volley repeats with pale shots.',
      'Every second volley repeats twice, including one echo fired backward.',
    ],
  },
  {
    id: 'oldFootsteps',
    name: 'OLD FOOTSTEPS',
    cat: 'Echo',
    mark: '⌁',
    unlock: 1,
    r: [
      'A delayed slash crosses the path of your Dash.',
      'Every Dash leaves a longer, faster echo.',
      'Every third Dash leaves two crossing echoes.',
    ],
  },
  {
    id: 'writtenAsh',
    name: 'WRITTEN IN ASH',
    cat: 'Echo',
    mark: '⌘',
    unlock: 1,
    r: [
      'Floor sigils wake beneath your last position.',
      'Sigils wake sooner and release a small volley.',
      'Two linked sigils remember consecutive positions.',
    ],
  },
  {
    id: 'graveChorus',
    name: 'THE GRAVE CHORUS',
    cat: 'Echo',
    mark: '✣',
    unlock: 25,
    r: [
      'Defeated elites release a ring of pale shots.',
      'Ordinary creatures can join the chorus.',
      'Every death adds a note to the next ring.',
    ],
  },
  {
    id: 'unfinishedDeath',
    name: 'UNFINISHED DEATH',
    cat: 'Echo',
    mark: '⟲',
    unlock: 50,
    r: [
      'One ordinary creature rises again each floor.',
      'Three creatures may return with half their strength.',
      'The first elite returns once as a brittle shade.',
    ],
  },
  {
    id: 'borrowedMoment',
    name: 'BORROWED MOMENT',
    cat: 'Echo',
    mark: '◫',
    unlock: 75,
    r: [
      'Every fourth enemy volley pauses briefly in flight.',
      'Every third volley pauses, then turns toward you.',
      'Every second volley pauses longer and turns toward you.',
    ],
  },
  {
    id: 'stolenGround',
    name: 'STOLEN GROUND',
    cat: 'Ground',
    mark: '◇',
    unlock: 1,
    r: [
      'Two scorched patches open around your recent position.',
      'Three wider patches open and linger longer.',
      'Four wide patches open around you and linger.',
    ],
  },
  {
    id: 'unquietWalls',
    name: 'UNQUIET WALLS',
    cat: 'Ground',
    mark: '▤',
    unlock: 1,
    r: [
      'Five spike lanes extend from a room edge.',
      'Seven lanes of spikes rise in quicker succession.',
      'Nine lanes of spikes reach farther into the room.',
    ],
  },
  {
    id: 'closingTeeth',
    name: 'CLOSING TEETH',
    cat: 'Ground',
    mark: '⋈',
    unlock: 1,
    r: [
      'Two parallel lanes leave space between them.',
      'A second bite follows at a right angle.',
      'The space between lanes narrows and shifts between bites.',
    ],
  },
  {
    id: 'deepCurrent',
    name: 'THE DEEP CURRENT',
    cat: 'Ground',
    mark: '≋',
    unlock: 25,
    r: [
      'A current drifts across every room.',
      'The current pushes the Ember and creatures harder.',
      'The current is strongest. Creatures still feel less of the pull.',
    ],
  },
  {
    id: 'rootedStone',
    name: 'ROOTED STONE',
    cat: 'Ground',
    mark: '⌇',
    unlock: 50,
    r: [
      'Standing still wakes roots beneath you.',
      'Roots wake sooner and hold a wider space.',
      'The roots branch toward your escape.',
    ],
  },
  {
    id: 'fallingSky',
    name: 'THE FALLING SKY',
    cat: 'Ground',
    mark: '↓',
    unlock: 75,
    r: [
      'Fragments fall into occupied rooms.',
      'More fragments fall around your predicted path.',
      'The last fragment splits into a cross of sparks.',
    ],
  },
  {
    id: 'crownedBlood',
    name: 'CROWNED BLOOD',
    cat: 'Swarm',
    mark: '♛',
    unlock: 1,
    r: [
      'Crowned enemies speed up nearby enemies.',
      'A fallen crown passes to the nearest survivor.',
      'Nearby enemies gain a larger speed boost while a crown survives.',
    ],
  },
  {
    id: 'sharedBreath',
    name: 'SHARED BREATH',
    cat: 'Swarm',
    mark: '∞',
    unlock: 1,
    r: [
      'Pairs of creatures share a thread of health.',
      'More pairs form and share more damage.',
      'Breaking one thread heals another living pair.',
    ],
  },
  {
    id: 'funeralPair',
    name: 'FUNERAL PAIR',
    cat: 'Swarm',
    mark: 'Ⅱ',
    unlock: 1,
    r: [
      'Two creatures bind together and enrage when separated.',
      'The survivor gains the fallen partner’s speed.',
      'The first fallen partner returns as a pursuing shade.',
    ],
  },
  {
    id: 'borrowedFaces',
    name: 'BORROWED FACES',
    cat: 'Swarm',
    mark: '☷',
    unlock: 25,
    r: [
      'Some creatures add an imitation Bolt to enemy fire.',
      'Imitators add two Bolts to their special volleys.',
      'Imitators add three Bolts to their special volleys.',
    ],
  },
  {
    id: 'lastWitness',
    name: 'THE LAST WITNESS',
    cat: 'Swarm',
    mark: 'Ⅰ',
    unlock: 50,
    r: [
      'The last creature in each room grows stronger.',
      'The last creature also recovers health.',
      'The last creature gains more health, speed, and damage.',
    ],
  },
  {
    id: 'broodLaw',
    name: 'BROOD LAW',
    cat: 'Swarm',
    mark: '✥',
    unlock: 75,
    r: [
      'Some fallen creatures hatch two broodlings.',
      'Broods hatch sooner and arrive in groups of three.',
      'Broods hatch quickest and arrive in groups of four.',
    ],
  },
  {
    id: 'hollowFlames',
    name: 'HOLLOW FLAMES',
    cat: 'Hunger',
    mark: '♨',
    unlock: 1,
    r: [
      'Some Resting Flames summon two keepers before healing.',
      'Every Resting Flame summons three keepers.',
      'Every Resting Flame summons four keepers.',
    ],
  },
  {
    id: 'ashCollector',
    name: 'THE ASH COLLECTOR',
    cat: 'Hunger',
    mark: '♜',
    unlock: 1,
    r: [
      'A Collector grabs loose XP and Essence. Defeat it to recover the drops.',
      'Collectors draw drops in faster and can steal healing drops.',
      'Stored drops help the Collector heal and move faster.',
    ],
  },
  {
    id: 'witheringHarvest',
    name: 'WITHERING HARVEST',
    cat: 'Hunger',
    mark: '⌛',
    unlock: 1,
    r: [
      'Dropped rewards slowly fade.',
      'Rewards fade sooner and drift toward nearby creatures.',
      'A faded reward heals and strengthens the creature that takes it.',
    ],
  },
  {
    id: 'bitterCure',
    name: 'BITTER CURE',
    cat: 'Hunger',
    mark: '✚',
    unlock: 25,
    r: [
      'Healing wakes a hostile cinder.',
      'Larger heals wake a small group.',
      'Every cure leaves a burning echo beneath you.',
    ],
  },
  {
    id: 'hoardedLight',
    name: 'HOARDED LIGHT',
    cat: 'Hunger',
    mark: '●',
    unlock: 50,
    r: [
      'Loose rewards nearby dim the edge of your sight.',
      'A Collector carrying stolen drops also dims your sight.',
      'Loose and stolen drops cause deeper darkness until recovered.',
    ],
  },
  {
    id: 'famineClock',
    name: 'THE FAMINE CLOCK',
    cat: 'Hunger',
    mark: '◷',
    unlock: 75,
    r: [
      'Crowded rooms enrage if left uncleared too long.',
      'The clock runs faster and calls reinforcements.',
      'Each expired clock shortens the next.',
    ],
  },
  {
    id: 'bellDebt',
    name: 'THE BELL’S DEBT',
    cat: 'Bell',
    mark: '♢',
    unlock: 1,
    r: [
      'A distant bell releases an expanding ring.',
      'A second ring travels back from the room’s edge.',
      'A third ring expands after the returning toll.',
    ],
  },
  {
    id: 'seventhBeat',
    name: 'THE SEVENTH BEAT',
    cat: 'Bell',
    mark: 'Ⅶ',
    unlock: 1,
    r: [
      'Every seventh enemy volley carries an extra shot.',
      'The seventh volley becomes a narrow fan.',
      'The seventh volley ends in a small ring.',
    ],
  },
  {
    id: 'brokenRhythm',
    name: 'BROKEN RHYTHM',
    cat: 'Bell',
    mark: '⌁',
    unlock: 1,
    r: [
      'Enemies alternate between slow and hurried measures.',
      'The hurried measure lasts longer.',
      'Each switch releases a pulse from nearby creatures.',
    ],
  },
  {
    id: 'doubleToll',
    name: 'DOUBLE TOLL',
    cat: 'Bell',
    mark: '◈',
    unlock: 25,
    r: [
      'A room-wide line strikes twice after a short silence.',
      'The second strike turns a quarter circle.',
      'A third strike leaves a sigil at your position.',
    ],
  },
  {
    id: 'lateChime',
    name: 'THE LATE CHIME',
    cat: 'Bell',
    mark: '◴',
    unlock: 50,
    r: [
      'Every fifth enemy volley sends one delayed shot.',
      'Every fourth volley sends two faster shots.',
      'Every third volley sends three delayed shots aimed at where you moved.',
    ],
  },
  {
    id: 'finalMeasure',
    name: 'FINAL MEASURE',
    cat: 'Bell',
    mark: '𝄂',
    unlock: 75,
    r: [
      'The last ordinary death in a room releases a ring.',
      'The ring rebounds from the room’s edge.',
      'The final note also calls a hunter.',
    ],
  },
  {
    id: 'gatheringDark',
    name: 'GATHERING DARK',
    cat: 'Veil',
    mark: '◑',
    unlock: 1,
    r: [
      'Your light narrows in Endless.',
      'A smaller ring of light surrounds you.',
      'Your light narrows further, but using Flare briefly opens it up.',
    ],
  },
  {
    id: 'falseShapes',
    name: 'FALSE SHAPES',
    cat: 'Veil',
    mark: '♧',
    unlock: 1,
    r: [
      'Some creatures have two harmless doubles.',
      'More creatures have doubles.',
      'Striking a creature with a double can bring a shade to life once per room.',
    ],
  },
  {
    id: 'veiledIntent',
    name: 'VEILED INTENT',
    cat: 'Veil',
    mark: '⌒',
    unlock: 1,
    r: [
      'Wheel hazards give less warning before they strike.',
      'The warning is shorter again.',
      'The warning is shortest, and its opening cue is dimmer.',
    ],
  },
  {
    id: 'moonlessRoom',
    name: 'THE MOONLESS ROOM',
    cat: 'Veil',
    mark: '☾',
    unlock: 25,
    r: [
      'One ordinary room on each floor falls into shadow.',
      'Two rooms on each floor fall into shadow.',
      'Three rooms on each floor fall into shadow.',
    ],
  },
  {
    id: 'wrongReflection',
    name: 'THE WRONG REFLECTION',
    cat: 'Veil',
    mark: '⇆',
    unlock: 50,
    r: [
      'A sigil appears opposite your position across the room.',
      'The reflection appears sooner and a second sigil marks your position.',
      'The reflected sigil drifts while it is active.',
    ],
  },
  {
    id: 'watcher',
    name: 'THE WATCHER',
    cat: 'Veil',
    mark: '◉',
    unlock: 75,
    r: [
      'Remaining still draws a thin watching beam.',
      'The Watcher notices sooner.',
      'A second eye watches your likely escape.',
    ],
  },
  {
    id: 'guardianDue',
    name: 'THE GUARDIAN’S DUE',
    cat: 'Crown',
    mark: '♚',
    unlock: 1,
    r: [
      'Guardians add an expanding ring to their attacks.',
      'The ring strikes more often.',
      'The ring strikes even more often below half Guardian health.',
    ],
  },
  {
    id: 'siegeMemory',
    name: 'SIEGE MEMORY',
    cat: 'Crown',
    mark: '⌑',
    unlock: 1,
    r: [
      'Two firing points volley from the arena corners.',
      'Three firing points volley from the arena corners.',
      'Four firing points volley from the arena corners.',
    ],
  },
  {
    id: 'blackStandard',
    name: 'THE BLACK STANDARD',
    cat: 'Crown',
    mark: '⚑',
    unlock: 1,
    r: [
      'A standard bearer strengthens nearby creatures.',
      'The standard’s reach grows.',
      'The standard remains briefly after its bearer falls.',
    ],
  },
  {
    id: 'inheritedArmor',
    name: 'INHERITED ARMOR',
    cat: 'Crown',
    mark: '⬡',
    unlock: 25,
    r: [
      'One armored creature passes its armor on when it falls.',
      'Passed armor absorbs more damage.',
      'The strongest armor stays in play until there’s no survivor to inherit it.',
    ],
  },
  {
    id: 'finalAudience',
    name: 'THE FINAL AUDIENCE',
    cat: 'Crown',
    mark: '♙',
    unlock: 50,
    r: [
      'Guardians summon two spectators into the fight.',
      'Guardians summon three spectators into the fight.',
      'Guardians summon four spectators. The last living spectator protects the Guardian.',
    ],
  },
  {
    id: 'crownThorns',
    name: 'CROWN OF THORNS',
    cat: 'Crown',
    mark: '✺',
    unlock: 75,
    r: [
      'Two thorn nodes reduce damage to the Guardian.',
      'Three nodes return once the Guardian drops below half health.',
      'The Guardian takes very little damage while any node survives.',
    ],
  },
];
const ENDLESS_CALAMITIES = [
  {
    id: 'forkedNeedle',
    name: 'THE FORKED NEEDLE',
    cat: 'Calamity',
    mark: '⋔',
    desc: 'Every third future spin lands twice.',
  },
  {
    id: 'oldWound',
    name: 'THE OLD WOUND',
    cat: 'Calamity',
    mark: '⌁',
    desc: 'When the wheel repeats a Burden, it gains two ranks if it can.',
  },
  {
    id: 'blackOrbit',
    name: 'BLACK ORBIT',
    cat: 'Calamity',
    mark: '◉',
    desc: 'Every Guardian fight gains a slow revolving line that must be crossed.',
  },
  {
    id: 'convergence',
    name: 'CONVERGENCE',
    cat: 'Calamity',
    mark: '✣',
    desc: 'Two owned Burdens rise by one rank for each floor.',
  },
  {
    id: 'guardianChoice',
    name: 'THE GUARDIAN’S CHOICE',
    cat: 'Calamity',
    mark: '♛',
    desc: 'Every Guardian chooses one owned Burden and brings it to Rank III for the fight.',
  },
  {
    id: 'shatteredSpoke',
    name: 'THE SHATTERED SPOKE',
    cat: 'Calamity',
    mark: '✦',
    desc: 'Each floor adds a changing temporary Burden to the collection.',
  },
  {
    id: 'weightSeven',
    name: 'THE WEIGHT OF SEVEN',
    cat: 'Calamity',
    mark: 'Ⅶ',
    desc: 'Every seventh room wakes up to three collected hazards in sequence.',
  },
  {
    id: 'handBeneath',
    name: 'THE HAND BENEATH',
    cat: 'Calamity',
    mark: '⌄',
    desc: 'The first room of every floor begins under a hidden Rank I Burden.',
  },
];
const ENDLESS_BURDEN_BY_ID = Object.fromEntries(
  ENDLESS_BURDENS.map(function (b) {
    return [b.id, b];
  })
);
const ENDLESS_CALAMITY_BY_ID = Object.fromEntries(
  ENDLESS_CALAMITIES.map(function (b) {
    return [b.id, b];
  })
);
const ENDLESS_CATEGORIES = [
  'All',
  'Hunt',
  'Echo',
  'Ground',
  'Swarm',
  'Hunger',
  'Bell',
  'Veil',
  'Crown',
  'Calamity',
];
const ENDLESS_TONES = {
  Hunt: ['#493124', '#f1b783'],
  Echo: ['#443437', '#e4aeb7'],
  Ground: ['#473a27', '#e6c17b'],
  Swarm: ['#364032', '#bbc58e'],
  Hunger: ['#493723', '#efac64'],
  Bell: ['#4a3c2b', '#efd096'],
  Veil: ['#3d3543', '#d0b2dc'],
  Crown: ['#4b2e29', '#f3a391'],
  Calamity: ['#542629', '#ffaaa2'],
};
const ENDLESS_PERIODIC = [
  'closingHounds',
  'cutoff',
  'writtenAsh',
  'stolenGround',
  'unquietWalls',
  'closingTeeth',
  'rootedStone',
  'fallingSky',
  'bellDebt',
  'doubleToll',
  'wrongReflection',
  'watcher',
  'siegeMemory',
  'finalAudience',
];
let endlessWheelAnimation = 0,
  endlessWheelAngle = 0,
  endlessWheelFilter = 'All',
  endlessLedgerCatalog = false,
  endlessLedgerOrigin = null,
  endlessWheelBuildingFloor = false,
  endlessWheelDamageLink = false,
  endlessWheelHealGuard = false;

function endlessWheelHash(value) {
  let h = 2166136261,
    s = String(value);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h += h << 13;
  h ^= h >>> 7;
  h += h << 3;
  h ^= h >>> 17;
  h += h << 5;
  return h >>> 0;
}
function endlessWheelRandom(key) {
  return endlessWheelHash(endlessWheelData().seed + '|' + key) / 4294967296;
}
function endlessWheelData() {
  if (!G.run) return null;
  let w = G.run.endlessWheel;
  if (!w || typeof w !== 'object') {
    const source = G.run.runner?.seed || G.run.seed || Date.now().toString(36);
    w = {
      version: 1,
      seed: String(source).slice(0, 64),
      burdens: {},
      calamities: {},
      spins: [],
      spinCount: 0,
      lastSpinFloor: 0,
      pending: null,
      runtime: null,
    };
    G.run.endlessWheel = w;
  }
  w.burdens = w.burdens && typeof w.burdens === 'object' ? w.burdens : {};
  w.calamities = w.calamities && typeof w.calamities === 'object' ? w.calamities : {};
  if (!Array.isArray(w.spins)) w.spins = [];
  else if (w.spins.length > 256) w.spins = w.spins.slice(-256);
  w.spinCount = Math.max(0, Math.floor(Number(w.spinCount) || 0));
  return w;
}
function endlessWheelActive() {
  return !!(G.run?.infinite && G.floor > 50);
}
function endlessCalamity(id) {
  return !!endlessWheelData()?.calamities?.[id];
}
function endlessBurdenRank(id) {
  const w = endlessWheelData();
  if (!w) return 0;
  const rt = w.runtime?.floor === G.floor ? w.runtime : null;
  const rank = (w.burdens[id] || 0) + (rt?.tempRanks?.[id] || 0) + Number(rt?.handBurden === id);
  return rt?.guardianBurden === id ? 3 : Math.min(3, rank);
}
function endlessBurdenWeight() {
  const w = endlessWheelData();
  if (!w) return 0;
  return (
    Object.values(w.burdens).reduce(function (a, b) {
      return a + Math.min(3, Math.max(0, b || 0));
    }, 0) +
    Object.keys(w.calamities).length * 4
  );
}
function endlessWheelShuffle(items, key) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(endlessWheelRandom(key + '|' + i) * (i + 1));
    const t = out[i];
    out[i] = out[j];
    out[j] = t;
  }
  return out;
}
function endlessWheelCandidates(floor, spin) {
  const depth = Math.max(1, floor - 50),
    w = endlessWheelData();
  let standard = ENDLESS_BURDENS.filter(function (b) {
    return depth >= b.unlock && (w.burdens[b.id] || 0) < 3;
  });
  if (standard.length < 12)
    standard = standard.concat(
      ENDLESS_BURDENS.filter(function (b) {
        return !standard.includes(b) && (w.burdens[b.id] || 0) < 3;
      })
    );
  standard = endlessWheelShuffle(standard, 'candidates|' + floor + '|' + spin);
  const result = [],
    cats = new Set();
  for (const b of standard) {
    if (result.length >= 12) break;
    if (!cats.has(b.cat)) {
      result.push(b);
      cats.add(b.cat);
    }
  }
  for (const b of standard) {
    if (result.length >= 12) break;
    if (!result.includes(b)) result.push(b);
  }
  const calamities = ENDLESS_CALAMITIES.filter(function (c) {
    return !w.calamities[c.id];
  });
  if (!result.length && !calamities.length) return [];
  if ((!result.length || (depth >= 100 && spin % 4 === 3)) && calamities.length) {
    const c =
      calamities[
        Math.floor(endlessWheelRandom('calamity|' + floor + '|' + spin) * calamities.length)
      ];
    result[
      Math.floor(
        endlessWheelRandom('calamity-slot|' + floor + '|' + spin) * Math.max(1, result.length)
      )
    ] = c;
  }
  const eligible = result.slice();
  while (result.length < 12) result.push(eligible[result.length % eligible.length]);
  return result.slice(0, 12);
}
function endlessWheelBuildUI() {
  if (T('endlessWheel')) return;
  const overlay = document.createElement('div');
  overlay.id = 'endlessWheel';
  overlay.className = 'ov';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-labelledby', 'endlessWheelTitle');
  overlay.innerHTML = `
    <section class="wheel-shell">
      <div class="wheel-stage">
        <i class="wheel-hanger left" aria-hidden="true"></i><i class="wheel-hanger right" aria-hidden="true"></i>
        <canvas id="endlessWheelCanvas" width="720" height="720" aria-label="The Endless wheel"></canvas>
        <div class="wheel-pointer" aria-hidden="true"></div>
      </div>
      <div class="wheel-copy">
        <div class="wheel-kicker" id="endlessWheelKicker"></div>
        <h2 id="endlessWheelTitle">The Wheel Below</h2>
        <p>Every spin adds a Burden to this descent.</p>
        <article class="wheel-result" id="endlessWheelResult" aria-live="polite">
          <span class="wheel-result-mark" id="endlessWheelResultMark" aria-hidden="true">◆</span>
          <small id="endlessWheelResultType"></small>
          <h3 id="endlessWheelResultName"></h3>
          <div class="wheel-rank" id="endlessWheelRank" aria-hidden="true"><i></i><i></i><i></i></div>
          <p id="endlessWheelResultText"></p>
        </article>
        <div class="wheel-actions"><button class="btn primary" id="endlessWheelAction">TURN THE WHEEL</button><button class="btn" id="endlessWheelLedger">VIEW WEIGHT</button></div>
        <div class="wheel-count">
          <span><b id="endlessWheelBurdenCount">0</b> BURDENS</span>
          <span><b id="endlessWheelCalamityCount">0</b> CALAMITIES</span>
          <span><b id="endlessWheelWeight">0</b> WEIGHT</span>
        </div>
      </div>
    </section>`;
  document.body.appendChild(overlay);
  const ledger = document.createElement('div');
  ledger.id = 'burdenLedger';
  ledger.className = 'ov';
  ledger.setAttribute('role', 'dialog');
  ledger.setAttribute('aria-modal', 'true');
  ledger.setAttribute('aria-labelledby', 'burdenLedgerTitle');
  ledger.innerHTML = `
    <section class="burden-shell">
      <header class="burden-head">
        <div><small>ENDLESS</small><h2 id="burdenLedgerTitle">The Weight</h2></div>
        <button class="btn" id="burdenLedgerClose">RETURN</button>
      </header>
      <div class="burden-summary">
        <span><b id="burdenLedgerWeight">0</b>PERMANENT WEIGHT</span>
        <span><b id="burdenLedgerOwned">0</b>BURDENS</span>
        <span><b id="burdenLedgerCalamities">0</b>CALAMITIES</span>
      </div>
      <div class="burden-tabs" aria-label="View burdens">
        <button type="button" id="burdenActive">ACTIVE</button>
        <button type="button" id="burdenCatalog">CATALOGUE</button>
      </div>
      <nav class="burden-filters" id="burdenFilters" aria-label="Burden categories"></nav>
      <div class="burden-grid" id="burdenGrid"></div>
    </section>`;
  document.body.appendChild(ledger);
  const quick = document.createElement('button');
  quick.id = 'endlessWeightButton';
  quick.type = 'button';
  quick.setAttribute('aria-label', 'View collected Endless Burdens');
  quick.setAttribute('aria-controls', 'burdenLedger');
  quick.innerHTML = '<span>Weight</span><b id="endlessWeightBadge">0</b>';
  quick.prepend(endlessWeightIcon('Weight'));
  T('mm').after(quick);
  const pauseButton = document.createElement('button');
  pauseButton.id = 'endlessWeightPause';
  pauseButton.type = 'button';
  pauseButton.className = 'btn endless-weight-pause';
  pauseButton.textContent = 'THE WEIGHT';
  T('btnPauseSettings')?.after(pauseButton);
  on(T('endlessWheelAction'), 'click', endlessWheelAction);
  on(T('endlessWheelLedger'), 'click', () => endlessWheelOpenLedger(T('endlessWheelLedger')));
  on(T('burdenLedgerClose'), 'click', endlessWheelCloseLedger);
  on(quick, 'mousedown', (event) => event.stopPropagation());
  on(quick, 'click', () => {
    if (!endlessWheelActive() || G.state !== 'playing' || anyBlockingOverlay()) return;
    pauseGame(true);
    endlessWheelOpenLedger(quick);
  });
  on(pauseButton, 'click', () => endlessWheelOpenLedger(pauseButton));
  on(T('burdenActive'), 'click', () => {
    endlessLedgerCatalog = false;
    endlessWheelRenderLedger();
  });
  on(T('burdenCatalog'), 'click', () => {
    endlessLedgerCatalog = true;
    endlessWheelRenderLedger();
  });
  const filters = T('burdenFilters');
  for (const cat of ENDLESS_CATEGORIES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = cat;
    b.dataset.cat = cat;
    on(b, 'click', function () {
      endlessWheelFilter = cat;
      endlessWheelRenderLedger();
    });
    filters.appendChild(b);
  }
}
function endlessWheelDraw(angle, lineup = ENDLESS_BURDENS.slice(0, 12), landed = -1) {
  const canvas = T('endlessWheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const step = TAU / 12;
  const ring = (radius, width, color) => {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };
  const polygon = (points, color) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };
  ctx.clearRect(0, 0, 720, 720);
  ctx.save();
  ctx.translate(360, 360);
  const iron = ctx.createLinearGradient(0, -340, 0, 342);
  iron.addColorStop(0, '#73523b');
  iron.addColorStop(0.34, '#3b2b25');
  iron.addColorStop(0.71, '#1b1517');
  iron.addColorStop(1, '#63432e');
  ring(320, 46, '#0b090a');
  ring(317, 39, iron);
  ring(334, 2, '#a27b54');
  ring(325, 3, '#30201b');
  ring(310, 2, '#b38d5d');

  for (let i = 0; i < 24; i++) {
    ctx.save();
    ctx.rotate(angle + (i * TAU) / 24);
    if (i % 2 === 0) {
      polygon(
        [
          [-18, -333],
          [-14, -350],
          [13, -350],
          [18, -333],
        ],
        '#513526'
      );
      polygon(
        [
          [-13, -348],
          [13, -348],
          [9, -344],
          [-14, -344],
        ],
        '#bb8c57'
      );
    }
    ctx.fillStyle = '#1c1413';
    ctx.fillRect(-5, -324, 10, 10);
    ctx.fillStyle = i % 2 ? '#8f6849' : '#e2bb81';
    ctx.fillRect(-3, -322, 6, 6);
    ctx.fillStyle = '#39251b';
    ctx.fillRect(-1, -319, 4, 3);
    ctx.restore();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 0; i < 12; i++) {
    const item = lineup[i];
    const start = angle + i * step;
    const mid = start + step / 2;
    const [base, light] = ENDLESS_TONES[item.cat];
    const active = i === landed;
    const slab = ctx.createRadialGradient(0, 0, 103, 0, 0, 297);
    slab.addColorStop(0, '#171214');
    slab.addColorStop(0.54, base);
    slab.addColorStop(1, active ? light : '#211819');
    ctx.beginPath();
    ctx.arc(0, 0, 298, start + 0.009, start + step - 0.009);
    ctx.arc(0, 0, 109, start + step - 0.009, start + 0.009, true);
    ctx.closePath();
    ctx.fillStyle = slab;
    ctx.fill();
    ctx.strokeStyle = active ? '#ffda99' : '#110d10';
    ctx.lineWidth = active ? 3 : 4;
    ctx.stroke();

    ctx.save();
    ctx.rotate(mid);
    polygon(
      [
        [270, -11],
        [283, 0],
        [270, 11],
        [257, 0],
      ],
      active ? '#fff0bf' : light + '97'
    );
    polygon(
      [
        [270, -6],
        [276, 0],
        [270, 6],
        [264, 0],
      ],
      base
    );
    ctx.fillStyle = light;
    ctx.fillRect(287, -2, 5, 4);
    ctx.restore();

    ctx.save();
    ctx.translate(Math.round(207 * Math.cos(mid)), Math.round(207 * Math.sin(mid)));
    ctx.fillStyle = active ? '#fff2cf' : light;
    ctx.shadowColor = '#080607';
    ctx.shadowBlur = 5;
    ctx.font = '700 25px "Segoe UI Symbol", Georgia, serif';
    ctx.fillText(item.mark + '\uFE0E', 0, -22);
    ctx.font = '700 13px system-ui';
    const words = item.name.split(' ');
    let name = words.shift();
    let rest = words.join(' ');
    while (words.length > 1 && name.length + words[0].length + 1 <= 11) {
      name += ' ' + words.shift();
      rest = words.join(' ');
    }
    ctx.fillText(name, 0, rest ? 2 : 8, 91);
    if (rest) ctx.fillText(rest, 0, 17, 91);
    ctx.shadowBlur = 0;
    ctx.translate(0, 32);
    const isCalamity = item.cat === 'Calamity';
    if (isCalamity)
      polygon(
        [
          [0, -4],
          [7, 0],
          [0, 4],
          [-7, 0],
        ],
        '#ffaaa2'
      );
    else {
      const level = Math.min(3, (endlessWheelData()?.burdens[item.id] || 0) + Number(!active));
      for (let j = 1; j <= 3; j++) {
        ctx.fillStyle = j <= level ? light : '#171115';
        ctx.fillRect((j - 2) * 11 - 3, 0, 7, 3);
      }
    }
    ctx.restore();
  }

  ring(300, 5, '#785239');
  ring(298, 1, '#c2915e');
  ring(108, 10, '#151013');
  ring(105, 2, '#c49664');
  ring(92, 7, '#37251e');
  const core = ctx.createRadialGradient(0, -10, 0, 0, 0, 86);
  core.addColorStop(0, landed >= 0 ? '#6b3828' : '#47271f');
  core.addColorStop(1, '#141015');
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, 88, 0, TAU);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i * TAU) / 8 + angle * 0.45);
    polygon(
      [
        [0, -80],
        [7, -70],
        [0, -57],
        [-7, -70],
      ],
      i % 2 ? '#98704c' : '#c18a52'
    );
    ctx.fillStyle = '#f7ce8b';
    ctx.fillRect(-1, -75, 2, 7);
    ctx.restore();
  }
  polygon(
    [
      [0, -55],
      [14, -31],
      [14, -22],
      [32, 1],
      [32, 18],
      [23, 30],
      [23, 39],
      [0, 51],
      [-20, 43],
      [-31, 29],
      [-33, 11],
      [-20, -7],
      [-22, -25],
      [-13, -21],
    ],
    '#702c22'
  );
  polygon(
    [
      [0, -48],
      [10, -28],
      [10, -17],
      [24, 2],
      [26, 21],
      [14, 36],
      [0, 43],
      [-15, 35],
      [-24, 20],
      [-25, 11],
      [-13, -2],
      [-15, -17],
      [-7, -12],
    ],
    '#e87942'
  );
  polygon(
    [
      [0, -28],
      [1, -8],
      [13, 6],
      [15, 21],
      [8, 33],
      [-2, 37],
      [-12, 27],
      [-13, 13],
      [-5, 5],
    ],
    '#ffc978'
  );
  polygon(
    [
      [-1, 4],
      [7, 17],
      [2, 30],
      [-5, 22],
      [-5, 17],
    ],
    '#fff2cf'
  );
  ctx.restore();
}

function endlessWheelRenderLedger() {
  const w = endlessWheelData();
  if (!w) return;
  setTxt('burdenLedgerOwned', Object.keys(w.burdens).length);
  setTxt('burdenLedgerCalamities', Object.keys(w.calamities).length);
  setTxt('burdenLedgerWeight', endlessBurdenWeight());
  T('burdenActive').setAttribute('aria-pressed', String(!endlessLedgerCatalog));
  T('burdenCatalog').setAttribute('aria-pressed', String(endlessLedgerCatalog));
  const filters = T('burdenFilters');
  filters.hidden = !endlessLedgerCatalog;
  for (const b of filters.children)
    b.setAttribute('aria-pressed', String(b.dataset.cat === endlessWheelFilter));

  const runtime = w.runtime?.floor === G.floor ? w.runtime : null;
  const cards = [];
  for (const burden of [...ENDLESS_BURDENS, ...ENDLESS_CALAMITIES]) {
    const { id, cat, name, mark } = burden;
    const calamity = cat === 'Calamity';
    const permanent = w.burdens[id] || 0;
    const rank = calamity
      ? Number(Boolean(w.calamities[id]))
      : runtime?.guardianBurden === id
        ? 3
        : Math.min(3, permanent + (runtime?.tempRanks?.[id] || 0));
    if (endlessLedgerCatalog ? endlessWheelFilter !== 'All' && cat !== endlessWheelFilter : !rank)
      continue;
    const temp = !calamity && rank > permanent;
    const detail = calamity ? burden.desc : burden.r[Math.max(0, rank - 1)];
    const status = calamity
      ? rank
        ? '+4 weight'
        : 'Unbound'
      : rank
        ? 'Rank ' +
          rank +
          (temp ? (runtime?.guardianBurden === id ? ' · Guardian fight' : ' · This floor') : '')
        : 'Rank 1 preview';
    const pips = calamity
      ? ''
      : '<div class="pips" aria-hidden="true">' +
        [1, 2, 3]
          .map(
            (i) => '<i class="' + (i <= permanent ? 'on' : i <= rank ? 'temporary' : '') + '"></i>'
          )
          .join('') +
        '</div>';
    const card = document.createElement('article');
    card.className = 'burden-card' + (rank ? ' active' : '') + (calamity ? ' calamity' : '');
    card.style.setProperty('--burden-tone', ENDLESS_TONES[cat][1]);
    card.innerHTML =
      '<span class="sigil" aria-hidden="true">' +
      '<span class="weight-engraving">' +
      mark +
      '\uFE0E</span></span><div class="burden-card-copy"><small>' +
      cat +
      ' · ' +
      status +
      '</small><h3>' +
      name +
      '</h3><p>' +
      detail +
      '</p>' +
      pips +
      '</div>';
    card.firstElementChild.prepend(endlessWeightIcon(cat));
    cards.push(card);
  }
  const grid = T('burdenGrid');
  grid.replaceChildren(...cards);
  if (!cards.length) {
    const empty = document.createElement('p');
    empty.className = 'burden-empty';
    empty.textContent = 'No Burdens bound yet. The wheel adds one when you spin.';
    grid.appendChild(empty);
  }
}
function endlessWheelOpenLedger(origin) {
  if (T('burdenLedger').classList.contains('open')) return;
  endlessLedgerOrigin = origin;
  endlessLedgerCatalog = false;
  endlessWheelFilter = 'All';
  if (origin !== T('endlessWheelLedger')) hide('pause');
  endlessWheelRenderLedger();
  T('burdenGrid').scrollTop = 0;
  show('burdenLedger');
  T('burdenLedgerClose').focus({ preventScroll: true });
}
function endlessWheelCloseLedger() {
  const origin = endlessLedgerOrigin;
  endlessLedgerOrigin = null;
  hide('burdenLedger');
  if (origin === T('endlessWeightButton')) {
    pauseGame(false);
    endlessWheelRefreshUI();
  } else if (origin === T('endlessWeightPause') && G.run && G.state === 'paused') {
    show('pause');
  }
  if (origin && !origin.disabled) origin.focus({ preventScroll: true });
  else T('endlessWheelAction')?.focus({ preventScroll: true });
}
function endlessWheelRefreshCounts() {
  const w = endlessWheelData();
  if (!w) return;
  const owned = Object.keys(w.burdens).filter(function (id) {
      return w.burdens[id] > 0;
    }).length,
    cal = Object.keys(w.calamities).length;
  setTxt('endlessWheelBurdenCount', owned);
  setTxt('endlessWheelCalamityCount', cal);
  setTxt('endlessWheelWeight', endlessBurdenWeight());
  const weight = endlessBurdenWeight();
  setTxt('endlessWeightBadge', weight);
  const quick = T('endlessWeightButton');
  const label = 'View Weight, ' + weight + ' total';
  if (quick.getAttribute('aria-label') !== label) quick.setAttribute('aria-label', label);
}
function endlessWheelOffer(floor) {
  if (!G.run?.infinite || floor <= 50) return;
  endlessWheelBuildUI();
  const w = endlessWheelData();
  if (w.lastSpinFloor === floor && !w.pending) return;
  if (!w.pending) {
    const lineup = endlessWheelCandidates(floor, w.spinCount);
    if (!lineup.length) return;
    const outcome = Math.floor(
      endlessWheelRandom('outcome|' + floor + '|' + w.spinCount) * lineup.length
    );
    w.pending = {
      floor,
      lineup: lineup.map(function (b) {
        return b.id;
      }),
      outcome,
      status: 'waiting',
      awards: [],
    };
    w.lastSpinFloor = floor;
  }
  const p = w.pending;
  if (p.status === 'spinning') p.status = 'waiting';
  const lineup = p.lineup
    .map(function (id) {
      return ENDLESS_BURDEN_BY_ID[id] || ENDLESS_CALAMITY_BY_ID[id];
    })
    .filter(Boolean);
  if (!lineup.length) {
    w.pending = null;
    return;
  }
  hide('pause');
  setState('paused');
  T('endlessWheel').dataset.phase = p.status || 'waiting';
  setTxt(
    'endlessWheelKicker',
    'ENDLESS ' + Math.max(1, floor - 50) + ' · SPIN ' + (w.spinCount + 1)
  );
  setTxt('endlessWheelResultType', 'NEXT BURDEN');
  setTxt('endlessWheelResultName', 'Ready to spin');
  setTxt('endlessWheelResultText', 'Each lit segment can add a Burden or raise its rank.');
  setTxt('endlessWheelResultMark', '◆');
  T('endlessWheelResult').dataset.kind = 'burden';
  for (const i of T('endlessWheelRank').children) i.classList.remove('on');
  T('endlessWheelAction').textContent = 'TURN THE WHEEL';
  T('endlessWheelAction').disabled = false;
  endlessWheelDraw(endlessWheelAngle, lineup, -1);
  endlessWheelRefreshCounts();
  show('endlessWheel');
  T('endlessWheelAction').focus({ preventScroll: true });
  saveNow();
  if (p.status === 'result') endlessWheelShowResult(p.awards || [], false);
}
function offerEndlessOath(milestone) {
  endlessWheelOffer(milestone);
}
function endlessWheelApplyOne(id) {
  const w = endlessWheelData(),
    cal = ENDLESS_CALAMITY_BY_ID[id],
    b = ENDLESS_BURDEN_BY_ID[id];
  if (cal) {
    w.calamities[id] = true;
    if (id === 'forkedNeedle') w.forkedAt = w.spinCount + 1;
    return { id: id, old: 0, rank: 1, calamity: true };
  }
  if (!b) return null;
  const old = Math.min(3, w.burdens[id] || 0),
    gain = endlessCalamity('oldWound') && old > 0 ? 2 : 1,
    rank = Math.min(3, old + gain);
  w.burdens[id] = rank;
  return { id: id, old: old, rank: rank, calamity: false };
}
function endlessWheelFinishSpin() {
  const w = endlessWheelData(),
    p = w.pending;
  if (!p || p.status === 'result') return;
  const ids = [p.lineup[p.outcome]],
    double = endlessCalamity('forkedNeedle') && (w.spinCount + 1 - (w.forkedAt || 0)) % 3 === 0;
  if (double) {
    const options = [...new Set(p.lineup)].filter(function (id) {
      return id !== ids[0] && !ENDLESS_CALAMITY_BY_ID[id] && (w.burdens[id] || 0) < 3;
    });
    if (options.length)
      ids.push(
        options[
          Math.floor(endlessWheelRandom('fork|' + p.floor + '|' + w.spinCount) * options.length)
        ]
      );
  }
  const awards = ids.map(endlessWheelApplyOne).filter(Boolean);
  p.awards = awards;
  p.status = 'result';
  w.spinCount++;
  w.spins.push({ floor: p.floor, ids: ids.slice(), at: Math.round(G.run.t || 0) });
  w.spins = w.spins.slice(-256);
  endlessWheelPrepareFloor(false);
  endlessWheelShowResult(awards);
  saveNow();
}
function endlessWheelShowResult(awards, sound = true) {
  const first = awards[0];
  if (!first) return;
  const data = ENDLESS_BURDEN_BY_ID[first.id] || ENDLESS_CALAMITY_BY_ID[first.id],
    cal = first.calamity;
  T('endlessWheel').dataset.phase = 'result';
  T('endlessWheelResult').dataset.kind = cal ? 'calamity' : 'burden';
  setTxt(
    'endlessWheelResultType',
    cal ? 'CALAMITY BOUND' : first.old ? 'BURDEN DEEPENED' : 'BURDEN BOUND'
  );
  setTxt('endlessWheelResultName', data.name);
  setTxt('endlessWheelResultMark', data.mark + '\uFE0E');
  endlessWheelAngle = -Math.PI / 2 - ((endlessWheelData().pending.outcome + 0.5) * TAU) / 12;
  const p = endlessWheelData().pending;
  endlessWheelDraw(
    endlessWheelAngle,
    p.lineup.map((id) => ENDLESS_BURDEN_BY_ID[id] || ENDLESS_CALAMITY_BY_ID[id]),
    p.outcome
  );
  let text = cal ? data.desc : data.r[first.rank - 1];
  if (awards.length > 1) {
    const second = ENDLESS_BURDEN_BY_ID[awards[1].id];
    text += ' The Forked Needle also bound ' + second.name + ' at Rank ' + awards[1].rank + '.';
  }
  setTxt('endlessWheelResultText', text);
  let i = 0;
  for (const pip of T('endlessWheelRank').children) {
    i++;
    pip.classList.toggle('on', !cal && i <= first.rank);
  }
  T('endlessWheelAction').textContent = 'CARRY THE WEIGHT';
  T('endlessWheelAction').disabled = false;
  endlessWheelRefreshCounts();
  if (sound) sfx(cal ? 'boss' : 'mythic');
  T('endlessWheelAction').focus({ preventScroll: true });
}
function endlessWheelAction() {
  const w = endlessWheelData(),
    p = w?.pending;
  if (!p) return;
  if (p.status === 'result') {
    w.pending = null;
    G.run.endlessOathPending = 0;
    hide('endlessWheel');
    setState('playing');
    if (G.player) G.player.hitCd = Math.max(G.player.hitCd || 0, 1.2);
    saveNow();
    return;
  }
  if (p.status === 'spinning') return;
  p.status = 'spinning';
  T('endlessWheelAction').disabled = true;
  setTxt('endlessWheelResultType', 'THE WHEEL IS TURNING');
  T('endlessWheel').dataset.phase = 'spinning';
  setTxt('endlessWheelResultName', 'Spinning');
  setTxt('endlessWheelResultText', 'What lands will remain until this descent ends.');
  const lineup = p.lineup.map(function (id) {
      return ENDLESS_BURDEN_BY_ID[id] || ENDLESS_CALAMITY_BY_ID[id];
    }),
    step = TAU / 12,
    target = -Math.PI / 2 - (p.outcome + 0.5) * step,
    start = endlessWheelAngle,
    reduced = save.motion || matchMedia('(prefers-reduced-motion: reduce)').matches,
    distance = (((target - start) % TAU) + TAU) % TAU,
    destination = start + distance + (reduced ? 0 : 5 * TAU);
  const duration = reduced ? 350 : save.runTimer ? 2200 : 3300,
    began = performance.now();
  let lastTick = -1;
  cancelAnimationFrame(endlessWheelAnimation);
  const frame = function (now) {
    const q = Math.min(1, (now - began) / duration),
      ease = 1 - Math.pow(1 - q, 4);
    endlessWheelAngle = start + (destination - start) * ease;
    const tick = Math.floor((endlessWheelAngle - start) / step);
    if (tick !== lastTick) {
      lastTick = tick;
      try {
        sfx('ui');
      } catch (_) {}
    }
    endlessWheelDraw(endlessWheelAngle, lineup, q === 1 ? p.outcome : -1);
    if (q < 1) {
      endlessWheelAnimation = requestAnimationFrame(frame);
      return;
    }
    endlessWheelAngle = target;
    endlessWheelDraw(endlessWheelAngle, lineup, p.outcome);
    endlessWheelFinishSpin();
  };
  endlessWheelAnimation = requestAnimationFrame(frame);
}
function endlessWheelRuntime(reset) {
  const w = endlessWheelData();
  if (!w) return null;
  if (reset || !w.runtime || w.runtime.floor !== G.floor) {
    w.runtime = {
      floor: G.floor,
      clock: 5.5,
      step: 0,
      events: [],
      hazards: [],
      tempRanks: {},
      room: -1,
      rooms: 0,
      shot: 0,
      dash: 0,
      still: 0,
      lastX: G.player?.x || 0,
      lastY: G.player?.y || 0,
      lastDash: false,
      lastHp: G.player?.hp || 0,
      revived: 0,
      grave: 0,
      pair: 0,
      pickClock: 0,
      bossStarted: false,
      coda: false,
      flameTrial: 0,
      gatekeeper: false,
    };
  }
  return w.runtime;
}
function endlessWheelTemporaryBurden(rt, key, count) {
  const owned = ENDLESS_BURDENS.filter(function (b) {
    return endlessBurdenRank(b.id) < 3;
  });
  if (!owned.length) return;
  for (const b of endlessWheelShuffle(owned, key).slice(0, count))
    rt.tempRanks[b.id] = (rt.tempRanks[b.id] || 0) + 1;
}
function endlessWheelPrepareFloor(reset) {
  if (!endlessWheelActive() || !G.world || !G.player) return;
  const rt = endlessWheelRuntime(reset);
  const legacy = !reset && !rt.calamitiesStarted;
  const started = (rt.calamitiesStarted ??= {});
  if (endlessCalamity('handBeneath') && !started.handBeneath) {
    started.handBeneath = true;
    const eligible = [
      'oldFootsteps',
      'deepCurrent',
      'rootedStone',
      'watcher',
      'stolenGround',
      'writtenAsh',
    ].filter((id) => endlessBurdenRank(id) === 0);
    if (rt.rooms <= 1) rt.handBurden ||= endlessWheelShuffle(eligible, 'hand|' + G.floor)[0];
  }
  if (endlessCalamity('shatteredSpoke') && !started.shatteredSpoke) {
    started.shatteredSpoke = true;
    if (!legacy || !Object.keys(rt.tempRanks).length)
      endlessWheelTemporaryBurden(rt, 'spoke|' + G.floor, 1);
  }
  if (endlessCalamity('convergence') && !started.convergence) {
    started.convergence = true;
    const { burdens } = endlessWheelData();
    const owned = ENDLESS_BURDENS.filter((b) => burdens[b.id] && burdens[b.id] < 3);
    for (const b of endlessWheelShuffle(owned, 'converge|' + G.floor).slice(0, 2))
      rt.tempRanks[b.id] = Math.max(rt.tempRanks[b.id] || 0, 1);
  }
  const stamp = [
    'markedEmber',
    'crownedBlood',
    'sharedBreath',
    'funeralPair',
    'borrowedFaces',
    'ashCollector',
    'blackStandard',
    'inheritedArmor',
    'falseShapes',
  ]
    .map(endlessBurdenRank)
    .join('');
  if (rt.enemyMarks !== stamp) {
    rt.enemyMarks = stamp;
    rt.pair = 0;
    let index = 0;
    for (const e of G.enemies)
      if (!e.dead && !e.isBoss && !e.mechanism) endlessWheelMarkEnemy(e, index++);
  }
  if (endlessBurdenRank('gatekeeper') && !rt.gatekeeper) endlessWheelSpawnGatekeeper(rt);
  endlessWheelRefreshUI();
}
function endlessWheelSpawnGatekeeper(rt) {
  const rank = endlessBurdenRank('gatekeeper'),
    room = G.world.exit,
    roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [];
  if (!room || !roster.length) return;
  const x = (room.x + 1.7) * TILE,
    y = (room.y + room.h * 0.5) * TILE,
    type = roster[Math.floor(endlessWheelRandom('gate|' + G.floor) * roster.length)],
    pos = safePosition(G.world, x, y, ETYPES[type].r);
  if (!pos) return;
  const e = spawnEnemy(type, pos.x, pos.y, true);
  e.aggro = false;
  e.wheelGatekeeper = true;
  e.max *= 1 + 0.3 * rank;
  e.hp = e.max;
  rt.gatekeeper = true;
  for (let i = 0; rank >= 2 && i < 2; i++) {
    const kind = roster[(i + 2) % roster.length];
    const spot = safePosition(G.world, x + 64, y + (i ? 64 : -64), ETYPES[kind].r);
    if (!spot) continue;
    const escort = spawnEnemy(kind, spot.x, spot.y, false);
    escort.aggro = false;
    escort.wheelEscort = true;
  }
}
function endlessWheelMarkEnemy(e, index) {
  if (!e) return;
  const key = 'enemy|' + G.floor + '|' + (e.uid || index),
    rankMarked = endlessBurdenRank('markedEmber'),
    rankCrown = endlessBurdenRank('crownedBlood'),
    rankPair = endlessBurdenRank('sharedBreath'),
    rankFuneral = endlessBurdenRank('funeralPair');
  if (rankMarked && index < Math.min(2, rankMarked)) e.wheelQuarry = true;
  if (rankCrown && index % Math.max(4, 9 - rankCrown) === 0) e.wheelCrown = true;
  if (
    endlessBurdenRank('borrowedFaces') &&
    endlessWheelRandom(key + '|face') < 0.05 * endlessBurdenRank('borrowedFaces')
  )
    e.wheelMimic = true;
  if (endlessBurdenRank('ashCollector') && index === 1 && !e.wheelCollector) {
    e.wheelCollector = true;
    e.wheelStore = 0;
    e.max *= 1 + 0.18 * endlessBurdenRank('ashCollector');
    e.hp = e.max;
  }
  if (
    endlessBurdenRank('blackStandard') &&
    index % Math.max(5, 11 - endlessBurdenRank('blackStandard')) == 2
  )
    e.wheelStandard = true;
  if (endlessBurdenRank('inheritedArmor') && index === 2)
    e.wheelArmor = endlessBurdenRank('inheritedArmor');
  if (
    endlessBurdenRank('falseShapes') &&
    index % Math.max(3, 7 - endlessBurdenRank('falseShapes')) === 0
  )
    e.wheelFalse = true;
  const rt = endlessWheelRuntime();
  if (rankPair && !e.wheelLink && index % Math.max(4, 7 - rankPair) === 0) rt.pair = e.uid;
  else if (rankPair && !e.wheelLink && rt.pair) {
    const other = G.enemies.find(function (o) {
      return o !== e && o.uid === rt.pair && !o.dead && !o.wheelLink;
    });
    if (other) {
      e.wheelLink = other.uid;
      other.wheelLink = e.uid;
    }
    rt.pair = 0;
  }
  if (rankFuneral && !e.wheelFuneral && index % Math.max(5, 8 - rankFuneral) === 1)
    e.wheelFuneral = 'waiting';
  else if (
    rankFuneral &&
    !e.wheelFuneral &&
    G.enemies.some(function (o) {
      return o !== e && o.wheelFuneral === 'waiting' && !o.dead;
    })
  ) {
    const other = G.enemies.find(function (o) {
      return o.wheelFuneral === 'waiting' && !o.dead;
    });
    if (other) {
      other.wheelFuneral = e.uid;
      e.wheelFuneral = other.uid;
    }
  }
}
function endlessWheelRefreshUI() {
  const visible = endlessWheelActive(),
    quick = T('endlessWeightButton'),
    pause = T('endlessWeightPause');
  quick?.classList.toggle('visible', visible && G.state === 'playing');
  pause?.classList.toggle('visible', visible);
  if (visible) endlessWheelRefreshCounts();
}

endlessWheelBuildUI();

function endlessWheelRoom() {
  if (!G.world?.rooms || !G.player) return null;
  for (let i = 0; i < G.world.rooms.length; i++) {
    const r = G.world.rooms[i],
      x = G.player.x / TILE,
      y = G.player.y / TILE;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return { room: r, index: i };
  }
  return null;
}
function endlessWheelBounds() {
  const current = endlessWheelRoom(),
    r = current?.room || G.world?.exit;
  if (!r)
    return {
      left: G.player.x - 260,
      right: G.player.x + 260,
      top: G.player.y - 190,
      bottom: G.player.y + 190,
      cx: G.player.x,
      cy: G.player.y,
    };
  return {
    left: (r.x + 0.5) * TILE,
    right: (r.x + r.w - 0.5) * TILE,
    top: (r.y + 0.5) * TILE,
    bottom: (r.y + r.h - 0.5) * TILE,
    cx: (r.x + r.w * 0.5) * TILE,
    cy: (r.y + r.h * 0.5) * TILE,
  };
}
function endlessWheelDamage(rank, mul) {
  return Math.max(2, Math.round((G.player?.maxHp || 100) * (0.025 + 0.012 * rank) * (mul || 1)));
}
function endlessWheelHazard(type, options) {
  const rt = endlessWheelRuntime(),
    rank = options.rank || 1,
    h = Object.assign(
      {
        type: type,
        age: 0,
        delay: Math.max(0.2, 0.78 - 0.1 * rank),
        life: 0.55,
        rank: rank,
        damage: endlessWheelDamage(rank, 1),
        hit: 0,
      },
      options
    );
  if (rt.handBurden && rt.firingBurden === rt.handBurden) h.fromHand = true;
  if (endlessBurdenRank('veiledIntent')) h.delay *= 1 - 0.12 * endlessBurdenRank('veiledIntent');
  rt.hazards.push(h);
  if (rt.hazards.length > 72) rt.hazards.splice(0, rt.hazards.length - 72);
  return h;
}
function endlessWheelQueue(time, type, data) {
  const rt = endlessWheelRuntime();
  const fromHand = Boolean(
    data?.options?.fromHand || (rt.handBurden && rt.firingBurden === rt.handBurden)
  );
  rt.events.push({ t: Math.max(0.05, time), type: type, data: data || {}, fromHand });
  if (rt.events.length > 96) rt.events.splice(0, rt.events.length - 96);
}
function endlessWheelSpawnHunter(count) {
  const roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [],
    rooms = G.world?.rooms || [];
  if (!roster.length || !rooms.length) return;
  const current = endlessWheelRoom()?.room;
  const spots = current
    ? [
        [current.x + 1.7, current.y + 1.7],
        [current.x + current.w - 1.7, current.y + 1.7],
        [current.x + 1.7, current.y + current.h - 1.7],
        [current.x + current.w - 1.7, current.y + current.h - 1.7],
      ]
        .map(([x, y]) => ({
          x: x * TILE,
          y: y * TILE,
          distance: d2(x * TILE, y * TILE, G.player.x, G.player.y),
        }))
        .filter((point) => point.distance > 96 ** 2)
        .sort((a, b) => b.distance - a.distance)
    : [];
  const candidates = rooms.filter(function (r) {
    return d2(r.cx * TILE, r.cy * TILE, G.player.x, G.player.y) > 300 * 300;
  });
  for (let i = 0; i < count; i++) {
    const room =
        candidates[
          (i +
            Math.floor(
              endlessWheelRandom('hunter|' + G.floor + '|' + endlessWheelRuntime().step) *
                Math.max(1, candidates.length)
            )) %
            Math.max(1, candidates.length)
        ] || rooms[0],
      type = roster[(i + endlessWheelRuntime().step) % roster.length],
      spot = spots[i] || { x: room.cx * TILE, y: room.cy * TILE },
      pos = safePosition(
        G.world,
        spot.x + rand(-16, 16),
        spot.y + rand(-16, 16),
        ETYPES[type]?.r || 12
      );
    if (pos) {
      const e = spawnEnemy(type, pos.x, pos.y, true);
      e.aggro = true;
      e.wheelHunter = true;
    }
  }
}
function endlessWheelSpawnBrood(x, y, count) {
  const roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [],
    type =
      roster.find(function (id) {
        return (ETYPES[id]?.r || 99) < 14;
      }) || roster[0];
  if (!type) return;
  for (let i = 0; i < count; i++) {
    const a = (i * TAU) / count,
      pos = safePosition(G.world, x + Math.cos(a) * 28, y + Math.sin(a) * 28, ETYPES[type]?.r || 9);
    if (pos) {
      const e = spawnEnemy(type, pos.x, pos.y, false);
      e.aggro = true;
      e.wheelBrood = true;
      e.max *= 0.48;
      e.hp = e.max;
      e.dmg = Math.max(1, Math.round(e.dmg * 0.65));
    }
  }
}
function endlessWheelFirePulse(id, rank) {
  if (!rank || G.state !== 'playing' || G.dead) return;
  const p = G.player,
    b = endlessWheelBounds(),
    rt = endlessWheelRuntime(),
    boss = G.bossActive && G.boss && !G.boss.dead,
    base = Math.atan2(p.y - b.cy, p.x - b.cx);
  rt.firingBurden = id;
  if (id === 'longHunt') {
    endlessWheelSpawnHunter(Math.min(3, rank));
    fieldNote('The hunt has found this room.', 1.8);
  } else if (id === 'closingHounds') {
    const n = 1 + rank;
    for (let i = 0; i < n; i++) {
      const side = i % 2,
        angle = side ? 0 : Math.PI,
        x = side ? b.left - 22 : b.right + 22,
        y = clamp(p.y + (i - (n - 1) / 2) * 52, b.top + 20, b.bottom - 20);
      endlessWheelHazard('hound', {
        x: x,
        y: y,
        vx: Math.cos(angle) * 260,
        vy: Math.sin(angle) * 260,
        radius: 15,
        delay: 0.32,
        life: 2.8,
        rank: rank,
      });
    }
  } else if (id === 'cutoff') {
    const a = Math.atan2(p.y - rt.lastY, p.x - rt.lastX) || base + Math.PI / 2;
    endlessWheelHazard('line', {
      x: p.x - Math.cos(a) * 46,
      y: p.y - Math.sin(a) * 46,
      angle: a + Math.PI / 2,
      length: Math.hypot(b.right - b.left, b.bottom - b.top),
      width: 10 + rank * 3,
      delay: 0.46,
      life: 0.55 + rank * 0.18,
      rank: rank,
      move: rank === 3 ? 42 : 0,
    });
    if (rank > 1)
      endlessWheelQueue(0.7, 'hazard', {
        type: 'line',
        options: {
          x: p.x,
          y: p.y,
          angle: a,
          length: Math.hypot(b.right - b.left, b.bottom - b.top),
          width: 10 + rank * 3,
          delay: 0.38,
          life: 0.5,
          rank: rank,
        },
      });
  } else if (id === 'writtenAsh') {
    endlessWheelHazard('sigil', {
      x: rt.lastX,
      y: rt.lastY,
      radius: 30 + rank * 9,
      delay: rank === 1 ? 0.62 : 0.45,
      life: 0.5,
      rank: rank,
    });
    if (rank > 1)
      for (let i = 0; i < 3; i++) {
        const a = base + (i - 1) * 0.58;
        endlessWheelHazard('dart', {
          x: rt.lastX,
          y: rt.lastY,
          vx: Math.cos(a) * 165,
          vy: Math.sin(a) * 165,
          delay: 0.65,
          life: 1.8,
          rank,
        });
      }
    if (rank === 3)
      endlessWheelQueue(0.55, 'hazard', {
        type: 'sigil',
        options: { x: p.x, y: p.y, radius: 45, delay: 0.5, life: 0.5, rank: rank },
      });
  } else if (id === 'stolenGround') {
    for (let i = 0; i < rank + 1; i++) {
      const a = base + (i * TAU) / (rank + 1),
        dist = 42 + i * 19;
      endlessWheelHazard('zone', {
        x: p.x - Math.cos(a) * dist,
        y: p.y - Math.sin(a) * dist,
        radius: 23 + rank * 5,
        delay: 0.5 + i * 0.12,
        life: 2.1 + rank * 0.3,
        rank: rank,
        damage: endlessWheelDamage(rank, 0.75),
      });
    }
  } else if (id === 'unquietWalls') {
    const horizontal = (rt.step + rank) % 2 === 0,
      n = 3 + rank * 2,
      length = (horizontal ? b.right - b.left : b.bottom - b.top) * (0.4 + rank * 0.1),
      fromFarSide = rt.step % 4 >= 2;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        x = horizontal ? (fromFarSide ? b.right : b.left) : lerp(b.left, b.right, t),
        y = horizontal ? lerp(b.top, b.bottom, t) : fromFarSide ? b.bottom : b.top,
        a = (horizontal ? 0 : Math.PI / 2) + (fromFarSide ? Math.PI : 0);
      endlessWheelHazard('line', {
        x: x + (Math.cos(a) * length) / 2,
        y: y + (Math.sin(a) * length) / 2,
        angle: a,
        length,
        width: 7 + rank,
        skin: 'wall-spike',
        delay: 0.68 + i * (0.09 - rank * 0.012),
        life: 0.48 + rank * 0.1,
        rank: rank,
        damage: endlessWheelDamage(rank, 0.89),
      });
    }
  } else if (id === 'closingTeeth') {
    const angle = ((rt.step % 2) * Math.PI) / 2,
      gap = 44 - rank * 5,
      offset = ((rt.step % 3) - 1) * 55;
    endlessWheelHazard('line', {
      x: b.cx + Math.cos(angle + Math.PI / 2) * (offset - gap),
      y: b.cy + Math.sin(angle + Math.PI / 2) * (offset - gap),
      angle: angle,
      length: Math.hypot(b.right - b.left, b.bottom - b.top),
      width: 14 + rank * 2,
      delay: 0.65,
      life: 0.42,
      rank: rank,
    });
    endlessWheelHazard('line', {
      x: b.cx + Math.cos(angle + Math.PI / 2) * (offset + gap),
      y: b.cy + Math.sin(angle + Math.PI / 2) * (offset + gap),
      angle: angle,
      length: Math.hypot(b.right - b.left, b.bottom - b.top),
      width: 14 + rank * 2,
      delay: 0.65,
      life: 0.42,
      rank: rank,
    });
    if (rank > 1)
      endlessWheelQueue(1.05, 'hazard', {
        type: 'line',
        options: {
          x: b.cx,
          y: b.cy,
          angle: angle + Math.PI / 2,
          length: Math.hypot(b.right - b.left, b.bottom - b.top),
          width: 13 + rank * 2,
          delay: 0.45,
          life: 0.38,
          rank: rank,
        },
      });
  } else if (id === 'rootedStone') {
    if (rt.still > 0.45) {
      endlessWheelHazard('roots', {
        x: p.x,
        y: p.y,
        radius: 28 + rank * 10,
        delay: 0.58,
        life: 1.15,
        rank: rank,
      });
      if (rank === 3)
        for (let i = 0; i < 4; i++)
          endlessWheelHazard('roots', {
            x: p.x + Math.cos((i * TAU) / 4) * 56,
            y: p.y + Math.sin((i * TAU) / 4) * 56,
            radius: 20,
            delay: 0.82 + i * 0.06,
            life: 0.8,
            rank: rank,
          });
    }
  } else if (id === 'fallingSky') {
    for (let i = 0; i < rank + 2; i++) {
      const lead = 0.18 * i,
        x = clamp(p.x + (p.vigilVX || 0) * lead + rand(-48, 48), b.left + 24, b.right - 24),
        y = clamp(p.y + (p.vigilVY || 0) * lead + rand(-48, 48), b.top + 24, b.bottom - 24);
      endlessWheelHazard('fall', {
        x: x,
        y: y,
        radius: 22 + rank * 3,
        delay: 0.72 + i * 0.1,
        life: 0.3,
        rank: rank,
      });
      if (rank === 3 && i === rank + 1)
        for (let j = 0; j < 4; j++) {
          const a = (j * Math.PI) / 2;
          endlessWheelHazard('dart', {
            x,
            y,
            vx: Math.cos(a) * 195,
            vy: Math.sin(a) * 195,
            delay: 1.27,
            life: 1.5,
            rank,
          });
        }
    }
  } else if (id === 'bellDebt') {
    endlessWheelHazard('ring', {
      x: b.cx,
      y: b.cy,
      radius: 12,
      endRadius: Math.max(b.right - b.left, b.bottom - b.top) * 0.72,
      width: 9 + rank * 2,
      delay: 0.56,
      life: 1.45 - rank * 0.08,
      rank: rank,
    });
    if (rank > 1)
      endlessWheelQueue(1.6, 'hazard', {
        type: 'ring',
        options: {
          x: b.cx,
          y: b.cy,
          radius: Math.max(b.right - b.left, b.bottom - b.top) * 0.72,
          endRadius: 8,
          width: 10,
          delay: 0.25,
          life: 1.1,
          rank: rank,
        },
      });
    if (rank === 3)
      endlessWheelQueue(2.95, 'hazard', {
        type: 'ring',
        options: {
          x: b.cx,
          y: b.cy,
          radius: 20,
          endRadius: Math.min(b.right - b.left, b.bottom - b.top) * 0.67,
          width: 12,
          delay: 0.37,
          life: 1,
          rank,
        },
      });
  } else if (id === 'doubleToll') {
    endlessWheelHazard('line', {
      x: b.cx,
      y: b.cy,
      angle: base + Math.PI / 2,
      length: Math.hypot(b.right - b.left, b.bottom - b.top),
      width: 10 + rank * 2,
      delay: 0.58,
      life: 0.38,
      rank: rank,
    });
    endlessWheelQueue(0.95, 'hazard', {
      type: 'line',
      options: {
        x: b.cx,
        y: b.cy,
        angle: base + Math.PI / 2 + (rank > 1 ? Math.PI / 2 : 0),
        length: Math.hypot(b.right - b.left, b.bottom - b.top),
        width: 11 + rank * 2,
        delay: 0.4,
        life: 0.42,
        rank: rank,
      },
    });
    if (rank === 3)
      endlessWheelQueue(1.75, 'hazard', {
        type: 'sigil',
        options: { x: p.x, y: p.y, radius: 34, delay: 0.4, life: 0.4, rank: rank },
      });
  } else if (id === 'wrongReflection') {
    const x = b.cx - (p.x - b.cx),
      y = b.cy - (p.y - b.cy);
    endlessWheelHazard('sigil', {
      x: x,
      y: y,
      radius: 30 + rank * 5,
      delay: rank === 1 ? 0.62 : 0.48,
      life: rank === 3 ? 0.75 : 0.45,
      vx: rank === 3 ? Math.cos(base) * 90 : 0,
      vy: rank === 3 ? Math.sin(base) * 90 : 0,
      rank: rank,
    });
    if (rank > 1)
      endlessWheelQueue(0.45, 'hazard', {
        type: 'sigil',
        options: { x: p.x, y: p.y, radius: 28 + rank * 5, delay: 0.42, life: 0.4, rank: rank },
      });
  } else if (id === 'watcher') {
    if (rt.still > 0.7) {
      const edge =
        endlessWheelRandom('eye|' + rt.step) < 0.5
          ? { x: b.left, y: b.top + (b.bottom - b.top) * endlessWheelRandom('ey|' + rt.step) }
          : { x: b.left + (b.right - b.left) * endlessWheelRandom('ex|' + rt.step), y: b.top };
      endlessWheelHazard('line', {
        x: edge.x,
        y: edge.y,
        angle: Math.atan2(p.y - edge.y, p.x - edge.x),
        length: Math.hypot(b.right - b.left, b.bottom - b.top) * 1.4,
        width: 7 + rank * 2,
        delay: 0.62 - rank * 0.08,
        life: 0.46,
        rank: rank,
      });
      if (rank === 3) {
        const x = edge.x === b.left ? b.right : b.left;
        const y = b.bottom;
        const aim = Math.atan2(p.y + (p.y - b.cy) * 0.36 - y, p.x + (p.x - b.cx) * 0.36 - x);
        endlessWheelHazard('line', {
          x,
          y,
          angle: aim,
          length: Math.hypot(b.right - b.left, b.bottom - b.top) * 1.9,
          width: 10,
          delay: 0.85,
          life: 0.42,
          rank,
        });
      }
    }
  } else if (id === 'guardianDue' && boss) {
    const a = arenaBounds();
    endlessWheelHazard('ring', {
      x: a.cx,
      y: a.cy,
      radius: 25,
      endRadius: Math.max(a.right - a.left, a.bottom - a.top) * 0.65,
      width: 8 + rank * 2,
      delay: 0.52,
      life: 1.25,
      rank: rank,
      damage: endlessWheelDamage(rank, 1.2),
    });
  } else if (id === 'siegeMemory' && boss) {
    const a = arenaBounds(),
      n = rank + 1;
    for (let i = 0; i < n; i++) {
      const x = i % 2 ? a.right : a.left,
        y = i < 2 ? a.top : a.bottom,
        ang = Math.atan2(p.y - y, p.x - x);
      for (let j = 0; j < 3; j++)
        endlessWheelHazard('dart', {
          x: x,
          y: y,
          vx: Math.cos(ang + (j - 1) * 0.13) * 250,
          vy: Math.sin(ang + (j - 1) * 0.13) * 250,
          radius: 6,
          delay: 0.46 + i * 0.12,
          life: 3,
          rank: rank,
          damage: endlessWheelDamage(rank, 0.65),
        });
    }
  } else if (id === 'finalAudience' && boss) {
    const roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [],
      a = arenaBounds(),
      n = 1 + rank;
    for (let i = 0; i < n; i++) {
      const ang = (i * TAU) / n,
        pos = safePosition(
          G.world,
          a.cx + Math.cos(ang) * Math.min(150, (a.right - a.left) * 0.32),
          a.cy + Math.sin(ang) * Math.min(110, (a.bottom - a.top) * 0.32),
          12
        );
      if (pos && roster.length) {
        const e = spawnEnemy(roster[(i + rt.step) % roster.length], pos.x, pos.y, false);
        e.aggro = true;
        e.wheelAudience = true;
      }
    }
  }
  if (
    endlessBurdenRank('doubleToll') &&
    id !== 'doubleToll' &&
    id !== 'longHunt' &&
    id !== 'finalAudience' &&
    endlessWheelRandom('double|' + rt.step) < 0.12 * endlessBurdenRank('doubleToll')
  )
    endlessWheelQueue(1.25, 'pulse', { id: id, rank: Math.max(1, rank - 1) });
  rt.firingBurden = null;
}
function endlessWheelPeriodic() {
  const rt = endlessWheelRuntime(),
    pool = ENDLESS_PERIODIC.filter(function (id) {
      const rank = endlessBurdenRank(id);
      return (
        rank > 0 && (!['guardianDue', 'siegeMemory', 'finalAudience'].includes(id) || G.bossActive)
      );
    });
  if (!pool.length) {
    rt.clock = 7;
    return;
  }
  const id = pool[rt.step % pool.length],
    rank = endlessBurdenRank(id);
  rt.step++;
  endlessWheelFirePulse(id, rank);
  const pressure = Math.min(2.6, endlessBurdenWeight() * 0.025),
    boss = G.bossActive ? 1.1 : 0;
  rt.clock = Math.max(
    4.4,
    9.2 - pressure - boss + endlessWheelRandom('clock|' + G.floor + '|' + rt.step) * 2.2
  );
}
function endlessWheelProcessEvent(event) {
  const d = event.data || {};
  if (event.type === 'hazard')
    endlessWheelHazard(d.type, { ...d.options, fromHand: event.fromHand });
  else if (event.type === 'pulse') endlessWheelFirePulse(d.id, d.rank);
  else if (event.type === 'hunter') endlessWheelSpawnHunter(d.count || 1);
  else if (event.type === 'brood') endlessWheelSpawnBrood(d.x, d.y, d.count || 2);
  else if (event.type === 'resurrect') {
    const e = G.enemies.find(function (o) {
      return o.uid === d.uid;
    });
    const origin = e?.dead ? e : !e ? d : null;
    if (origin?.type && ETYPES[origin.type]) {
      const shade = spawnEnemy(origin.type, origin.x, origin.y, Boolean(d.elite));
      shade.max = shade.hp = Math.max(1, shade.max * (d.elite ? 0.42 : 0.5));
      shade.wheelReturned = true;
      shade.aggro = true;
      burst(shade.x, shade.y, 18, '#b9dcff', 150, 0.7, 2.5, true);
    }
  } else if (event.type === 'volley') {
    const e = G.enemies.find(function (o) {
      return o.uid === d.uid && !o.dead;
    });
    if (e) {
      for (let i = 0; i < d.count; i++) {
        const aim = d.track ? Math.atan2(G.player.y - e.y, G.player.x - e.x) : d.angle;
        const a = aim + (i - (d.count - 1) / 2) * 0.13;
        G.ebul.push({
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * d.speed,
          vy: Math.sin(a) * d.speed,
          r: 5,
          dmg: d.damage,
          life: 4.5,
          wheelPale: true,
        });
      }
    }
  }
}
function endlessWheelHazardCollision(h, p) {
  if (
    h.type === 'circle' ||
    h.type === 'sigil' ||
    h.type === 'roots' ||
    h.type === 'fall' ||
    h.type === 'zone'
  )
    return d2(h.x, h.y, p.x, p.y) < Math.pow((h.radius || 24) + p.r, 2);
  if (h.type === 'hound' || h.type === 'dart')
    return d2(h.x, h.y, p.x, p.y) < Math.pow((h.radius || 7) + p.r, 2);
  if (h.type === 'ring') {
    const q = clamp((h.age - h.delay) / Math.max(0.01, h.life), 0, 1),
      r = lerp(h.radius || 0, h.endRadius || 180, q);
    return Math.abs(Math.hypot(p.x - h.x, p.y - h.y) - r) < (h.width || 9) + p.r;
  }
  if (h.type === 'line') {
    const dx = p.x - h.x,
      dy = p.y - h.y,
      a = h.angle || 0,
      along = dx * Math.cos(a) + dy * Math.sin(a),
      across = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a));
    const half = (h.length || 600) / 2;
    const end = h.skin === 'wall-spike' ? -half + endlessSpikeLength(h) : half;
    return along > -half - p.r && along < end + p.r && across < (h.width || 10) + p.r;
  }
  if (h.type === 'rotor') {
    const dx = p.x - h.x,
      dy = p.y - h.y,
      a = (h.angle || 0) + h.age * (h.turn || 0.6),
      arms = h.arms || 2;
    for (let i = 0; i < arms; i++) {
      const arm = a + (i * TAU) / arms,
        along = Math.abs(dx * Math.cos(arm) + dy * Math.sin(arm)),
        across = Math.abs(-dx * Math.sin(arm) + dy * Math.cos(arm));
      if (along < (h.length || 600) / 2 + p.r && across < (h.width || 8) + p.r) return true;
    }
    return false;
  }
  return false;
}
function endlessWheelTickHazards(dt) {
  const rt = endlessWheelRuntime(),
    p = G.player;
  for (let i = rt.hazards.length - 1; i >= 0; i--) {
    const h = rt.hazards[i];
    h.age += dt;
    h.hit = Math.max(0, (h.hit || 0) - dt);
    if (h.vx !== undefined && h.vy !== undefined && h.age >= h.delay) {
      h.x += h.vx * dt;
      h.y += h.vy * dt;
    }
    if (h.type === 'line' && h.move && h.age >= h.delay) {
      h.x += Math.cos((h.angle || 0) + Math.PI / 2) * h.move * dt;
      h.y += Math.sin((h.angle || 0) + Math.PI / 2) * h.move * dt;
    }
    if (
      h.age >= h.delay &&
      h.age <= h.delay + h.life &&
      !h.hit &&
      endlessWheelHazardCollision(h, p)
    ) {
      const hp = p.hp,
        cooldown = p.hitCd;
      hurtPlayer(h.damage || endlessWheelDamage(h.rank || 1, 1), h.x, h.y);
      if (p.hp !== hp || p.hitCd > cooldown) h.hit = 0.6;
    }
    if (h.age > h.delay + h.life + 0.1) rt.hazards.splice(i, 1);
  }
}
function endlessWheelTickProjectiles(dt) {
  for (const b of G.ebul) {
    if (!b.wheelFreeze) continue;
    b.wheelFreeze -= dt;
    if (b.wheelFreeze <= 0 && b.wheelHeld) {
      const rank = endlessBurdenRank('borrowedMoment'),
        speed = Math.hypot(b.wheelVX, b.wheelVY);
      if (rank > 1 && speed) {
        const a = Math.atan2(G.player.y - b.y, G.player.x - b.x);
        b.vx = Math.cos(a) * speed;
        b.vy = Math.sin(a) * speed;
      } else {
        b.vx = b.wheelVX;
        b.vy = b.wheelVY;
      }
      b.wheelHeld = false;
    } else if (b.wheelFreeze > 0 && !b.wheelHeld) {
      b.wheelVX = b.vx;
      b.wheelVY = b.vy;
      b.vx = 0;
      b.vy = 0;
      b.wheelHeld = true;
    }
  }
}
function endlessWheelRoomStep(dt) {
  const rt = endlessWheelRuntime(),
    now = endlessWheelRoom(),
    rankClock = endlessBurdenRank('famineClock');
  if (now && now.index !== rt.room) {
    rt.room = now.index;
    rt.rooms++;
    if (rt.rooms > 1 && rt.handBurden) {
      delete rt.handBurden;
      rt.hazards = rt.hazards.filter((h) => !h.fromHand);
      rt.events = rt.events.filter((event) => !event.fromHand);
    }
    rt.roomAge = 0;
    rt.famineExpired = false;
    const long = endlessBurdenRank('longHunt');
    if (long && rt.rooms % (long === 1 ? 3 : 2) === 0)
      endlessWheelQueue(0.9, 'hunter', { count: Math.min(3, long) });
    if (endlessCalamity('weightSeven') && rt.rooms % 7 === 0) {
      const pool = ENDLESS_PERIODIC.filter(function (id) {
        return endlessBurdenRank(id) > 0;
      });
      for (let i = 0; i < Math.min(3, pool.length); i++)
        endlessWheelQueue(0.6 + i * 1.15, 'pulse', {
          id: pool[(rt.step + i) % pool.length],
          rank: endlessBurdenRank(pool[(rt.step + i) % pool.length]),
        });
      fieldNote('The seventh room bears the whole weight.', 2.2);
    }
  }
  rt.roomAge = (rt.roomAge || 0) + dt;
  if (
    rankClock &&
    now &&
    rt.roomAge >
      Math.max(9, 25 - rankClock * 4 - (rankClock === 3 ? (rt.famineCount || 0) * 2 : 0)) &&
    !rt.famineExpired &&
    G.enemies.some(function (e) {
      return !e.dead && !e.isBoss && !e.mechanism && roomHasPoint(now.room, e.x, e.y);
    })
  ) {
    rt.famineExpired = true;
    rt.famineCount = (rt.famineCount || 0) + 1;
    for (const e of G.enemies)
      if (!e.dead && !e.isBoss && roomHasPoint(now.room, e.x, e.y)) {
        e.wheelFamine = true;
        if (!e.wheelFamineBase) {
          e.wheelFamineBase = e.spd;
          e.spd *= 1 + 0.1 * rankClock;
        }
      }
    if (rankClock > 1) endlessWheelSpawnHunter(rankClock - 1);
    fieldNote('The Famine Clock has emptied.', 2);
  }
}
function endlessWheelTickEnemies(dt) {
  const rt = endlessWheelRuntime(),
    currentBoss = !!(G.bossActive && G.boss && !G.boss.dead);
  const collectorRank = endlessBurdenRank('ashCollector');
  if (rt.fallenStandards)
    rt.fallenStandards = rt.fallenStandards.filter((mark) => (mark.time -= dt) > 0);
  for (const e of G.enemies) {
    if (e.dead) continue;
    if (e.wheelQuarry) {
      e.aggro = true;
      e.wheelQuarryHaste = Math.max(0, (e.wheelQuarryHaste || 0) - dt);
    }
    if (e.wheelStandard) {
      for (const o of G.enemies)
        if (
          o !== e &&
          !o.dead &&
          d2(o.x, o.y, e.x, e.y) < Math.pow(150 + endlessBurdenRank('blackStandard') * 35, 2)
        ) {
          o.hitT = Math.max(o.hitT || 0, 0.02);
        }
    }
    if (collectorRank && e.wheelCollector && G.picks.length) {
      const nearest = G.picks.reduce(function (a, o) {
        if (!['xp', 'ess'].includes(o.kind) && collectorRank < 2) return a;
        return !a || d2(o.x, o.y, e.x, e.y) < d2(a.x, a.y, e.x, e.y) ? o : a;
      }, null);
      if (nearest) {
        const d = Math.sqrt(d2(nearest.x, nearest.y, e.x, e.y)) || 1;
        const pull = Math.min(d, (66 + 24 * collectorRank) * dt);
        nearest.x += ((e.x - nearest.x) / d) * pull;
        nearest.y += ((e.y - nearest.y) / d) * pull;
        if (d < e.r + 10) {
          e.wheelCargo ??= {};
          e.wheelCargo[nearest.kind] = (e.wheelCargo[nearest.kind] || 0) + (nearest.val || 1);
          if (collectorRank === 3) e.hp = Math.min(e.max, e.hp + e.max * 0.022);
          G.picks.splice(G.picks.indexOf(nearest), 1);
        }
      }
    }
  }
  if (currentBoss && !rt.bossStarted) {
    rt.bossStarted = true;
    if (endlessCalamity('guardianChoice')) {
      const owned = ENDLESS_BURDENS.filter(
        (b) => (endlessWheelData().burdens[b.id] || 0) > 0 && endlessBurdenRank(b.id) < 3
      );
      if (owned.length) {
        const choice =
          owned[Math.floor(endlessWheelRandom('guardian-choice|' + G.floor) * owned.length)];
        rt.guardianBurden = choice.id;
        endlessWheelPrepareFloor(false);
        fieldNote('The Guardian chose ' + choice.name + '.', 2.4);
      }
    }
    if (endlessCalamity('blackOrbit')) {
      const a = arenaBounds();
      endlessWheelHazard('rotor', {
        x: a.cx,
        y: a.cy,
        angle: -Math.PI / 2,
        length: Math.hypot(a.right - a.left, a.bottom - a.top) * 1.15,
        width: 7,
        delay: 0.8,
        life: 999,
        rank: 3,
        turn: 0.62,
        arms: 2,
        guardianOnly: true,
        damage: endlessWheelDamage(3, 1.15),
      });
    }
    if (endlessBurdenRank('crownThorns')) endlessWheelSpawnThorns();
  }
  if (
    currentBoss &&
    endlessBurdenRank('crownThorns') > 1 &&
    G.boss.hp < G.boss.max * 0.5 &&
    !rt.thornsReturned &&
    !G.enemies.some(function (e) {
      return !e.dead && e.wheelThorn;
    })
  ) {
    rt.thornsReturned = true;
    endlessWheelSpawnThorns();
  }
  const due = endlessBurdenRank('guardianDue');
  if (currentBoss && due) {
    rt.guardianDueClock = (rt.guardianDueClock ?? 4.5) - dt;
    if (rt.guardianDueClock <= 0) {
      endlessWheelFirePulse('guardianDue', due);
      rt.guardianDueClock = G.boss.hp < G.boss.max * 0.5 && due === 3 ? 4.5 : 11 - due * 1.4;
    }
  }
  const rhythm = endlessBurdenRank('brokenRhythm');
  if (rhythm === 3) {
    const rushed = endlessRhythmRushed(rhythm);
    if (rt.rhythmRushed !== undefined && rushed !== rt.rhythmRushed) {
      const nearby = G.enemies
        .filter(
          (e) =>
            !e.dead && !e.isBoss && !e.mechanism && d2(e.x, e.y, G.player.x, G.player.y) < 380 ** 2
        )
        .slice(0, 3);
      for (const e of nearby)
        endlessWheelHazard('ring', {
          x: e.x,
          y: e.y,
          delay: 0.38,
          life: 0.62,
          endRadius: 82,
          rank: 3,
        });
    }
    rt.rhythmRushed = rushed;
  }
  if (!currentBoss && rt.bossStarted) {
    rt.bossStarted = false;
    delete rt.guardianBurden;
    rt.hazards = rt.hazards.filter((h) => !h.guardianOnly && h.type !== 'rotor');
    delete rt.guardianDueClock;
  }
}
function endlessWheelSpawnThorns() {
  const rank = endlessBurdenRank('crownThorns'),
    a = arenaBounds(),
    roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [],
    type = roster[0];
  if (!type) return;
  for (let i = 0; i < Math.min(3, rank + 1); i++) {
    const ang = (i * TAU) / Math.min(3, rank + 1) - Math.PI / 2,
      pos = safePosition(G.world, a.cx + Math.cos(ang) * 120, a.cy + Math.sin(ang) * 88, 12);
    if (pos) {
      const e = spawnEnemy(type, pos.x, pos.y, true);
      e.wheelThorn = true;
      e.aggro = true;
      e.max *= 1.7;
      e.hp = e.max;
    }
  }
}
function endlessWheelTick(dt) {
  if (!endlessWheelActive() || G.state !== 'playing' || !G.player || !G.world) return;
  const rt = endlessWheelRuntime();
  const moved = Math.hypot(G.player.x - rt.lastX, G.player.y - rt.lastY);
  rt.still = moved < 0.8 ? rt.still + dt : 0;
  if (!rt.still) rt.nextRoots = rt.nextWatcher = 0;
  endlessWheelRoomStep(dt);
  const dashing = G.player.dashT > 0;
  if (dashing && !rt.lastDash) {
    rt.dash++;
    const rank = endlessBurdenRank('oldFootsteps');
    if (rank) {
      const a = Math.atan2(
        G.player.vigilVY || G.player.y - rt.lastY,
        G.player.vigilVX || G.player.x - rt.lastX
      );
      endlessWheelQueue(0.57 - rank * 0.09, 'hazard', {
        type: 'line',
        options: {
          x: G.player.x,
          y: G.player.y,
          angle: a,
          length: 130 + rank * 70,
          width: 8 + rank * 2,
          delay: 0.25,
          life: 0.32,
          rank: rank,
          fromHand: rt.handBurden === 'oldFootsteps',
        },
      });
      if (rank === 3 && rt.dash % 3 === 0)
        endlessWheelQueue(0.7, 'hazard', {
          type: 'line',
          options: {
            x: G.player.x,
            y: G.player.y,
            angle: a + Math.PI / 2,
            length: 240,
            width: 10,
            delay: 0.24,
            life: 0.34,
            rank: rank,
            fromHand: rt.handBurden === 'oldFootsteps',
          },
        });
    }
    if (endlessBurdenRank('markedEmber') === 3)
      for (const e of G.enemies) if (!e.dead && e.wheelQuarry) e.wheelQuarryHaste = 2.2;
  }
  rt.lastDash = dashing;
  rt.clock -= dt;
  if (rt.clock <= 0) endlessWheelPeriodic();
  for (let i = rt.events.length - 1; i >= 0; i--) {
    const e = rt.events[i];
    e.t -= dt;
    if (e.t <= 0) {
      rt.events.splice(i, 1);
      endlessWheelProcessEvent(e);
    }
  }
  endlessWheelTickHazards(dt);
  endlessWheelTickProjectiles(dt);
  endlessWheelTickEnemies(dt);
  const current = endlessWheelRoom(),
    currentRoom = current?.index ?? -1,
    deep = endlessBurdenRank('deepCurrent');
  if (deep) {
    const a = (G.floor * 0.71 + (currentRoom + 1) * 1.37 + Math.sin(G.tAll * 0.12)) * 1.9,
      force = (9 + deep * 7) * dt;
    moveEnt(G.world, G.player, Math.cos(a) * force, Math.sin(a) * force);
    for (const e of G.enemies)
      if (!e.dead && !e.isBoss)
        moveEnt(G.world, e, Math.cos(a) * force * 0.3, Math.sin(a) * force * 0.3);
  }
  const roots = endlessBurdenRank('rootedStone'),
    watcher = endlessBurdenRank('watcher');
  if (roots && rt.still > Math.max(rt.nextRoots || 0, 1.5 - roots * 0.2) && rt.clock > 2.2) {
    endlessWheelFirePulse('rootedStone', roots);
    rt.nextRoots = rt.still + 2.4;
  }
  if (watcher && rt.still > Math.max(rt.nextWatcher || 0, 2 - watcher * 0.23) && rt.clock > 1.8) {
    endlessWheelFirePulse('watcher', watcher);
    rt.nextWatcher = rt.still + 2.6;
  }
  rt.lastX = G.player.x;
  rt.lastY = G.player.y;
  rt.lastHp = G.player.hp;
}
function endlessWheelRegisterShots(e, start) {
  if (!endlessWheelActive() || !e) return;
  const rt = endlessWheelRuntime(),
    shots = G.ebul.slice(start),
    shadow = endlessBurdenRank('secondShadow'),
    moment = endlessBurdenRank('borrowedMoment'),
    late = endlessBurdenRank('lateChime'),
    seventh = endlessBurdenRank('seventhBeat');
  if (!shots.length) return;
  rt.shot++;
  if (moment && rt.shot % Math.max(2, 5 - moment) === 0)
    for (const b of shots) b.wheelFreeze = 0.32 + moment * 0.14;
  if (shadow && rt.shot % Math.max(2, 5 - shadow) === 0)
    for (const b of shots.slice(0, 4)) {
      const speed = Math.hypot(b.vx, b.vy),
        angle = Math.atan2(b.vy, b.vx);
      const data = {
        uid: e.uid,
        count: 1,
        angle,
        speed: speed * 0.92,
        damage: b.dmg * 0.7,
      };
      endlessWheelQueue(0.55, 'volley', data);
      if (shadow === 3) endlessWheelQueue(0.85, 'volley', { ...data, angle: angle + Math.PI });
    }
  if (late && rt.shot % Math.max(2, 6 - late) === 0 && shots[0])
    endlessWheelQueue(0.7, 'volley', {
      uid: e.uid,
      count: Math.min(3, late),
      angle: Math.atan2(G.player.y - e.y, G.player.x - e.x),
      speed: Math.hypot(shots[0].vx, shots[0].vy) * (1 + late * 0.06),
      damage: shots[0].dmg * 0.65,
      track: late === 3,
    });
  if (seventh && rt.shot % 7 === 0) {
    const count = seventh === 1 ? 1 : seventh === 2 ? 3 : 8,
      angle = Math.atan2(G.player.y - e.y, G.player.x - e.x);
    for (let i = 0; i < count; i++) {
      const a = seventh === 3 ? (i * TAU) / count : angle + (i - (count - 1) / 2) * 0.12;
      G.ebul.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(a) * 230,
        vy: Math.sin(a) * 230,
        r: 5,
        dmg: Math.max(1, e.dmg * 0.5),
        life: 4,
        wheelPale: true,
      });
    }
  }
  if (e.wheelMimic && rt.shot % 3 === 0) {
    const a = Math.atan2(G.player.y - e.y, G.player.x - e.x),
      rank = endlessBurdenRank('borrowedFaces');
    for (let i = 0; i < rank; i++)
      G.ebul.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(a + (i - (rank - 1) / 2) * 0.1) * 260,
        vy: Math.sin(a + (i - (rank - 1) / 2) * 0.1) * 260,
        r: 4,
        dmg: Math.max(1, e.dmg * 0.42),
        life: 3.4,
        wheelPale: true,
      });
  }
}
function endlessWheelOnHeal(amount) {
  if (!endlessWheelActive() || endlessWheelHealGuard || amount <= 0) return;
  const rank = endlessBurdenRank('bitterCure');
  if (!rank) return;
  const count = Math.min(4, rank + Math.floor(amount / Math.max(1, G.player.maxHp * 0.24)));
  endlessWheelHealGuard = true;
  endlessWheelQueue(0.45, 'brood', { x: G.player.x, y: G.player.y, count: count });
  if (rank === 3)
    endlessWheelHazard('zone', {
      x: G.player.x,
      y: G.player.y,
      radius: 34,
      delay: 0.55,
      life: 1.8,
      rank: rank,
    });
  endlessWheelHealGuard = false;
}
function endlessWheelReleaseStored(e) {
  const cargo = { ...e.wheelCargo };
  if (e.wheelStore) cargo.xp = (cargo.xp || 0) + e.wheelStore;
  for (const [kind, amount] of Object.entries(cargo))
    if (amount > 0) spawnPick(kind, e.x + rand(-18, 18), e.y + rand(-18, 18), amount);
  delete e.wheelCargo;
  delete e.wheelStore;
}
function endlessWheelAfterDeath(e) {
  if (!endlessWheelActive() || !e?.dead) return;
  const rt = endlessWheelRuntime(),
    grave = endlessBurdenRank('graveChorus'),
    unfinished = endlessBurdenRank('unfinishedDeath'),
    brood = endlessBurdenRank('broodLaw'),
    final = endlessBurdenRank('finalMeasure');
  endlessWheelReleaseStored(e);
  if (
    grave &&
    (e.elite || grave === 3 || (grave === 2 && endlessWheelRandom('grave|' + e.uid) < 0.36))
  ) {
    const n = 5 + grave * 3 + (grave === 3 ? (rt.grave || 0) % 4 : 0);
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n;
      G.ebul.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(a) * (150 + grave * 25),
        vy: Math.sin(a) * (150 + grave * 25),
        r: 4,
        dmg: Math.max(1, e.dmg * 0.3),
        life: 3,
        wheelPale: true,
      });
    }
    rt.grave++;
  }
  if (
    unfinished &&
    !e.isBoss &&
    !e.mechanism &&
    !e.wheelReturned &&
    (e.elite ? unfinished === 3 && !rt.eliteReturned : rt.revived < (unfinished === 1 ? 1 : 3))
  ) {
    if (e.elite) rt.eliteReturned = true;
    else rt.revived++;
    endlessWheelQueue(1.4, 'resurrect', {
      uid: e.uid,
      elite: e.elite,
      x: e.x,
      y: e.y,
      type: e.type,
    });
  }
  if (
    brood &&
    !e.isBoss &&
    !e.mechanism &&
    !e.wheelBrood &&
    endlessWheelRandom('brood|' + e.uid) < 0.13 * brood
  )
    endlessWheelQueue(0.85 - brood * 0.14, 'brood', { x: e.x, y: e.y, count: 1 + brood });
  if (e.wheelCrown && endlessBurdenRank('crownedBlood') >= 2) {
    const next = G.enemies
      .filter(function (o) {
        return !o.dead && !o.isBoss && !o.mechanism;
      })
      .sort(function (a, b) {
        return d2(a.x, a.y, e.x, e.y) - d2(b.x, b.y, e.x, e.y);
      })[0];
    if (next) next.wheelCrown = true;
  }
  if (e.wheelStandard && endlessBurdenRank('blackStandard') === 3) {
    rt.fallenStandards ??= [];
    rt.fallenStandards.push({ x: e.x, y: e.y, time: 5 });
  }
  if (e.wheelArmor) {
    const next = G.enemies.find(function (o) {
      return !o.dead && !o.isBoss && !o.mechanism;
    });
    if (next) next.wheelArmor = Math.max(next.wheelArmor || 0, e.wheelArmor);
  }
  if (e.wheelFuneral && Number.isInteger(e.wheelFuneral)) {
    const mate = G.enemies.find(function (o) {
      return o.uid === e.wheelFuneral && !o.dead;
    });
    const rank = endlessBurdenRank('funeralPair');
    if (mate && rank) {
      mate.spd *= 1 + 0.12 * rank;
      mate.dmg *= 1 + 0.1 * rank;
      mate.wheelMourning = true;
      if (rank === 3 && !e.wheelReturned && !mate.wheelReturned)
        endlessWheelQueue(1, 'resurrect', { uid: e.uid, type: e.type, x: e.x, y: e.y });
    }
  }
  if (e.wheelLink && endlessBurdenRank('sharedBreath') === 3) {
    const next = G.enemies.find(
      (other) =>
        !other.dead &&
        other.wheelLink &&
        other.uid !== e.wheelLink &&
        G.enemies.some((mate) => mate.uid === other.wheelLink && !mate.dead)
    );
    if (next) next.hp = Math.min(next.max, next.hp + next.max * 0.15);
  }
  const room = G.world?.rooms?.find((r) => roomHasPoint(r, e.x, e.y));
  if (!room || e.isBoss || e.mechanism) return;
  const ordinary = G.enemies.filter(function (o) {
    return !o.dead && !o.isBoss && !o.mechanism && roomHasPoint(room, o.x, o.y);
  });
  if (ordinary.length === 1 && endlessBurdenRank('lastWitness')) {
    const last = ordinary[0],
      rank = endlessBurdenRank('lastWitness');
    if (!last.wheelWitness) {
      last.wheelWitness = true;
      last.max *= 1 + 0.22 * rank;
      if (rank > 1) last.hp = Math.min(last.max, last.hp + last.max * 0.22 * rank);
      last.spd *= 1 + 0.08 * rank;
      last.dmg *= 1 + 0.1 * rank;
      fieldNote('The last witness remains.', 1.5);
    }
  }
  const roomIndex = G.world.rooms.indexOf(room);
  const coda = (rt.codaRooms ??= {});
  if (!ordinary.length && final && !coda[roomIndex]) {
    coda[roomIndex] = true;
    const b = {
      cx: (room.x + room.w / 2) * TILE,
      cy: (room.y + room.h / 2) * TILE,
      width: Math.max(room.w, room.h) * TILE,
    };
    endlessWheelHazard('ring', {
      x: b.cx,
      y: b.cy,
      radius: 12,
      endRadius: b.width * 0.7,
      width: 8 + final,
      delay: 0.55,
      life: 1.2,
      rank: final,
    });
    if (final > 1)
      endlessWheelQueue(1.45, 'hazard', {
        type: 'ring',
        options: {
          x: b.cx,
          y: b.cy,
          radius: b.width * 0.7,
          endRadius: 10,
          width: 9,
          delay: 0.2,
          life: 1.1,
          rank: final,
        },
      });
    if (final === 3) endlessWheelQueue(2, 'hunter', { count: 1 });
  }
}
function endlessWheelDrawLinks(ctx) {
  ctx.save();
  ctx.lineWidth = 2;
  for (const e of G.enemies) {
    if (e.dead || !e.wheelLink || e.uid > e.wheelLink) continue;
    const mate = G.enemies.find(function (o) {
      return o.uid === e.wheelLink && !o.dead;
    });
    if (!mate) continue;
    ctx.setLineDash([5, 7]);
    ctx.lineDashOffset = -G.tAll * 18;
    ctx.strokeStyle = 'rgba(193,217,238,.48)';
    ctx.beginPath();
    ctx.moveTo(e.x, e.y);
    ctx.lineTo(mate.x, mate.y);
    ctx.stroke();
  }
  ctx.restore();
}
function endlessWheelDrawMarks(ctx) {
  const t = G.tAll;
  for (const e of G.enemies) {
    if (e.dead) continue;
    ctx.save();
    ctx.translate(e.x, e.y);
    if (e.wheelQuarry) {
      ctx.strokeStyle = 'rgba(255,104,72,.85)';
      ctx.lineWidth = 2;
      ctx.rotate(t * 0.8);
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(e.r + 7, 0);
        ctx.lineTo(e.r + 15, 0);
        ctx.stroke();
      }
    }
    if (e.wheelCrown) {
      ctx.fillStyle = '#e5a153';
      ctx.beginPath();
      ctx.moveTo(-11, -e.r - 11);
      ctx.lineTo(-6, -e.r - 23);
      ctx.lineTo(0, -e.r - 15);
      ctx.lineTo(7, -e.r - 24);
      ctx.lineTo(12, -e.r - 11);
      ctx.closePath();
      ctx.fill();
    }
    if (e.wheelCollector) {
      ctx.strokeStyle = '#b994d2';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 8, t, t + 4.5);
      ctx.stroke();
    }
    if (e.wheelStandard) {
      ctx.fillStyle = '#171219';
      ctx.fillRect(e.r + 5, -e.r - 24, 3, 38);
      ctx.fillStyle = '#9a493c';
      ctx.beginPath();
      ctx.moveTo(e.r + 8, -e.r - 22);
      ctx.lineTo(e.r + 29, -e.r - 15);
      ctx.lineTo(e.r + 8, -e.r - 7);
      ctx.closePath();
      ctx.fill();
    }
    if (e.wheelArmor) {
      ctx.strokeStyle = 'rgba(218,191,141,.75)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, e.r + 5, 0, TAU);
      ctx.stroke();
    }
    if (e.wheelThorn) {
      ctx.strokeStyle = '#c25c4f';
      ctx.lineWidth = 2;
      for (let i = 0; i < 7; i++) {
        const a = (i * TAU) / 7 + t * 0.18;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (e.r + 2), Math.sin(a) * (e.r + 2));
        ctx.lineTo(Math.cos(a) * (e.r + 11), Math.sin(a) * (e.r + 11));
        ctx.stroke();
      }
    }
    if (e.wheelFalse) {
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = '#cce7ff';
      for (let i = 0; i < 2; i++) {
        const a = t * 0.7 + i * Math.PI;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * (e.r + 22), Math.sin(a) * (e.r + 14), e.r * 0.65, 0, TAU);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}
function endlessSpikeLength(hazard) {
  return hazard.length * clamp((hazard.age - hazard.delay) / 0.16, 0, 1);
}
function drawBurdenBeam(ctx, hazard, active, progress) {
  const half = (hazard.length || 600) / 2;
  const width = hazard.width || 9;
  if (hazard.skin === 'wall-spike') {
    ctx.fillStyle = '#392126';
    ctx.fillRect(-half - 6, -width - 4, 13, 2 * width + 8);
    ctx.fillStyle = '#cb855e';
    ctx.fillRect(-half - 4, -width - 2, 3, 2 * width + 4);
    if (active) {
      const end = -half + endlessSpikeLength(hazard);
      for (let x = -half; x < end; x += 29) {
        const tip = Math.min(x + 35, end);
        ctx.fillStyle = '#723546';
        ctx.beginPath();
        ctx.moveTo(x, width);
        ctx.lineTo(x, -width);
        ctx.lineTo(tip, 0);
        ctx.fill();
        ctx.fillStyle = '#ffa77e';
        ctx.beginPath();
        ctx.moveTo(x + 2, -width + 2);
        ctx.lineTo(tip, 0);
        ctx.lineTo(x + 2, 1);
        ctx.fill();
      }
      return;
    }
  }
  const bands = active
    ? [
        [width * 2, '#8e3542'],
        [Math.max(5, width), '#ff885e'],
        [2, '#fff3c6'],
      ]
    : [
        [width * 2, '#7e4a45'],
        [2, progress > 0.65 ? '#f0ba86' : '#98695f'],
      ];
  for (const [size, color] of bands) {
    ctx.beginPath();
    ctx.moveTo(-half, 0);
    ctx.lineTo(half, 0);
    ctx.lineWidth = size;
    ctx.strokeStyle = color;
    ctx.setLineDash(!active && size === 2 ? [9, 8] : []);
    ctx.stroke();
  }
}
function endlessWheelDrawHazards(ctx) {
  if (!endlessWheelActive()) return;
  const rt = endlessWheelRuntime();
  const veiled = endlessBurdenRank('veiledIntent') === 3;
  for (const h of rt.hazards) {
    const active = h.age >= h.delay,
      q = active
        ? clamp((h.age - h.delay) / Math.max(0.01, h.life), 0, 1)
        : clamp(h.age / Math.max(0.01, h.delay), 0, 1),
      alpha = active ? 0.72 : (0.13 + 0.2 * q) * (veiled && q < 0.5 ? 0.62 : 1);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = active ? '#ef7b4a' : '#c7a17c';
    ctx.fillStyle = active ? 'rgba(214,72,42,.18)' : 'rgba(202,153,99,.055)';
    ctx.lineWidth = active ? 3 : 2;
    ctx.setLineDash(active ? [] : [4, 7]);
    if (['circle', 'sigil', 'roots', 'fall', 'zone'].includes(h.type)) {
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.radius || 24, 0, TAU);
      ctx.fill();
      ctx.stroke();
      if (h.type === 'sigil' || h.type === 'roots') {
        for (let i = 0; i < 6; i++) {
          const a = (i * TAU) / 6 + G.tAll * 0.12,
            inner = (h.radius || 24) * 0.35,
            outer = (h.radius || 24) * 0.9;
          ctx.beginPath();
          ctx.moveTo(h.x + Math.cos(a) * inner, h.y + Math.sin(a) * inner);
          ctx.lineTo(h.x + Math.cos(a) * outer, h.y + Math.sin(a) * outer);
          ctx.stroke();
        }
      }
      if (h.type === 'fall' && !active) {
        ctx.beginPath();
        ctx.moveTo(h.x, h.y - 80 * (1 - q));
        ctx.lineTo(h.x, h.y - (h.radius || 20));
        ctx.stroke();
      }
    } else if (h.type === 'ring') {
      const rr = active ? lerp(h.radius || 0, h.endRadius || 180, q) : h.radius || 10;
      ctx.lineWidth = h.width || 9;
      ctx.beginPath();
      ctx.arc(h.x, h.y, rr, 0, TAU);
      ctx.stroke();
    } else if (h.type === 'line') {
      ctx.translate(h.x, h.y);
      ctx.rotate(h.angle || 0);
      drawBurdenBeam(ctx, h, active, q);
    } else if (h.type === 'rotor') {
      ctx.translate(h.x, h.y);
      ctx.rotate((h.angle || 0) + h.age * (h.turn || 0.6));
      const arms = h.arms || 2;
      for (let i = 0; i < (arms % 2 ? arms : arms / 2); i++) {
        drawBurdenBeam(ctx, h, active, q);
        ctx.rotate(TAU / arms);
      }
    } else if (h.type === 'hound' || h.type === 'dart') {
      ctx.translate(h.x, h.y);
      ctx.rotate(Math.atan2(h.vy || 0, h.vx || 1));
      ctx.fillStyle = active ? '#f19a65' : '#a47f67';
      ctx.beginPath();
      ctx.moveTo((h.radius || 7) * 1.5, 0);
      ctx.lineTo(-(h.radius || 7), -(h.radius || 7) * 0.7);
      ctx.lineTo(-(h.radius || 7), (h.radius || 7) * 0.7);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}
function endlessWheelScreen(ctx) {
  if (!endlessWheelActive() || !G.player) return;
  const dark = endlessBurdenRank('gatheringDark'),
    moon = endlessBurdenRank('moonlessRoom'),
    hoard = endlessBurdenRank('hoardedLight'),
    room = moon ? endlessWheelRoom() : null;
  const rt = endlessWheelRuntime();
  if (moon && rt.moonRank !== moon) {
    rt.moonRank = moon;
    const rooms = G.world.rooms.flatMap((r, index) =>
      index > 0 && r !== G.world.exit ? [index] : []
    );
    rt.moonRooms = endlessWheelShuffle(rooms, 'moon|' + G.floor).slice(0, moon);
  }
  const moonlit = moon && room && rt.moonRooms?.includes(room.index);
  const nearbyPicks = hoard
    ? G.picks.some((o) => d2(o.x, o.y, G.player.x, G.player.y) < 460 ** 2)
    : false;
  const collector =
    hoard > 1 &&
    G.enemies.some(
      (e) => !e.dead && e.wheelCollector && (e.wheelStore || Object.keys(e.wheelCargo || {}).length)
    );
  let opacity = dark * 0.08 + (moonlit ? 0.23 : 0) + (nearbyPicks || collector ? 0.1 * hoard : 0);
  if (G.bossActive) opacity *= 0.7;
  if (opacity <= 0.01) return;
  const x = G.player.x - G.cam.x,
    y = G.player.y - G.cam.y,
    radius = Math.max(
      125,
      305 - dark * 37 - (moonlit ? 55 : 0) + (dark === 3 && G.player.meleeHitT > 0 ? 58 : 0)
    );
  ctx.save();
  ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  const g = ctx.createRadialGradient(x, y, radius * 0.42, x, y, radius);
  g.addColorStop(0, 'rgba(2,3,7,0)');
  g.addColorStop(1, 'rgba(1,2,5,' + Math.min(0.76, opacity) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, G.w, G.h);
  ctx.restore();
}

const endlessWheelSetup = setupFloor;
setupFloor = function (f) {
  let out;
  endlessWheelBuildingFloor = true;
  try {
    out = endlessWheelSetup(f);
  } finally {
    endlessWheelBuildingFloor = false;
  }
  if (G.run?.infinite && f > 50) {
    endlessWheelPrepareFloor(true);
    if ((f - 51) % 5 === 0) endlessWheelOffer(f);
  }
  return out;
};
const endlessWheelEnter = enterInfinite;
enterInfinite = function () {
  const out = endlessWheelEnter();
  if (G.run?.infinite) {
    endlessWheelPrepareFloor(false);
    endlessWheelOffer(51);
  }
  return out;
};
const endlessWheelResume = resumeRun;
resumeRun = function () {
  const out = endlessWheelResume();
  if (endlessWheelActive()) {
    endlessWheelPrepareFloor(false);
    const w = endlessWheelData();
    if (w.pending) endlessWheelOffer(w.pending.floor);
  }
  return out;
};
const endlessWheelSpawn = spawnEnemy;
spawnEnemy = function (type, x, y, elite) {
  const e = endlessWheelSpawn(type, x, y, elite);
  if (endlessWheelActive() && !endlessWheelBuildingFloor && e && !e.isBoss && !e.mechanism)
    endlessWheelMarkEnemy(e, G.enemies.length - 1);
  return e;
};
const endlessWheelEnemyShoot = enemyShoot;
enemyShoot = function (e, ang, spd, dmg) {
  const start = G.ebul.length,
    out = endlessWheelEnemyShoot(e, ang, spd, dmg);
  endlessWheelRegisterShots(e, start);
  return out;
};
const endlessWheelLateShot = lateShot;
lateShot = function (e, ang, spd, dmg, col) {
  const start = G.ebul.length,
    out = endlessWheelLateShot(e, ang, spd, dmg, col);
  endlessWheelRegisterShots(e, start);
  return out;
};
const endlessWheelDamageEnemy = damageEnemy;
damageEnemy = function (e, dmg, ang, crit, kb, kind) {
  if (endlessWheelActive() && e && !e.dead) {
    if (e.wheelArmor) dmg *= 1 - (0.1 + 0.06 * e.wheelArmor);
    if (
      e.isBoss &&
      G.enemies.some(function (o) {
        return !o.dead && o.wheelThorn;
      })
    )
      dmg *= endlessBurdenRank('crownThorns') === 3 ? 0.08 : 0.48;
    const banner = endlessBurdenRank('blackStandard');
    if (banner && endlessStandardNear(e, banner)) dmg *= 1 - 0.08 * banner;
    if (
      e.isBoss &&
      endlessBurdenRank('finalAudience') === 3 &&
      G.enemies.filter((other) => !other.dead && other.wheelAudience).length === 1
    )
      dmg *= 0.77;
    const rt = endlessWheelRuntime();
    rt.falseRooms ??= {};
    const roomIndex =
      e.wheelFalse && endlessBurdenRank('falseShapes') === 3
        ? G.world.rooms.findIndex((room) => roomHasPoint(room, e.x, e.y))
        : -1;
    if (roomIndex >= 0 && !e.wheelFalseDouble && !rt.falseRooms[roomIndex]) {
      e.wheelFalseWoke = true;
      const pos = safePosition(G.world, e.x + rand(-35, 35), e.y + rand(-35, 35), e.r);
      if (pos) {
        rt.falseRooms[roomIndex] = true;
        const double = spawnEnemy(e.type, pos.x, pos.y, false);
        double.aggro = true;
        double.wheelFalseDouble = true;
        double.max *= 0.55;
        double.hp = double.max;
        double.dmg *= 0.7;
      }
    }
  }
  const before = e?.hp,
    out = endlessWheelDamageEnemy(e, dmg, ang, crit, kb, kind);
  if (
    endlessWheelActive() &&
    !endlessWheelDamageLink &&
    e &&
    before > e.hp &&
    e.wheelLink &&
    endlessBurdenRank('sharedBreath')
  ) {
    const mate = G.enemies.find(function (o) {
      return o.uid === e.wheelLink && !o.dead;
    });
    if (mate) {
      endlessWheelDamageLink = true;
      endlessWheelDamageEnemy(
        mate,
        (before - e.hp) * (0.12 + 0.08 * endlessBurdenRank('sharedBreath')),
        ang,
        false,
        0,
        'shared'
      );
      endlessWheelDamageLink = false;
    }
  }
  return out;
};
const endlessWheelKill = killEnemy;
killEnemy = function (e) {
  const alive = e && !e.dead,
    out = endlessWheelKill(e);
  if (alive && e.dead) endlessWheelAfterDeath(e);
  return out;
};
const endlessWheelHurt = hurtPlayer;
hurtPlayer = function (dmg, sx, sy) {
  const before = G.player?.hp,
    out = endlessWheelHurt(dmg, sx, sy);
  if (
    endlessWheelActive() &&
    before > G.player?.hp &&
    endlessBurdenRank('bloodScent') === 3 &&
    G.player.hp < G.player.maxHp * 0.34 &&
    !endlessWheelRuntime().bloodHunter
  ) {
    endlessWheelRuntime().bloodHunter = true;
    endlessWheelQueue(0.8, 'hunter', { count: 1 });
  }
  return out;
};
const endlessWheelHeal = cardHeal;
cardHeal = function (amount, label) {
  const before = G.player?.hp,
    out = endlessWheelHeal(amount, label);
  if (G.player && G.player.hp > before) endlessWheelOnHeal(G.player.hp - before);
  return out;
};
const endlessWheelFlame = useRestingFlame;
useRestingFlame = function (o) {
  const rank = endlessWheelActive() ? endlessBurdenRank('hollowFlames') : 0;
  if (!rank || o.lit) {
    return endlessWheelFlame(o);
  }
  const chosen =
    rank > 1 ||
    endlessWheelHash('flame|' + G.floor + '|' + Math.round(o.x) + '|' + Math.round(o.y)) % 2 === 0;
  if (!chosen) return endlessWheelFlame(o);
  const origin = o.x + ':' + o.y;
  const living = G.enemies.some(
    (e) => !e.dead && (e.wheelFlameKeeper === origin || e.wheelFlameKeeper === true)
  );
  if (o.wheelTrial === 'pending' && living) {
    fieldNote('The Hollow Flame is still guarded.', 1.8);
    return;
  }
  if (o.wheelTrial === 'pending' && !living) {
    o.wheelTrial = 'cleared';
    return endlessWheelFlame(o);
  }
  o.wheelTrial = 'pending';
  const roster = LATE_ROSTERS?.[lateRegion(G.floor).key] || [];
  for (let i = 0; i < rank + 1; i++) {
    const a = (i * TAU) / (rank + 1),
      type = roster[(i + 2) % roster.length],
      pos =
        type &&
        safePosition(
          G.world,
          o.x + Math.cos(a) * 75,
          o.y + Math.sin(a) * 75,
          ETYPES[type]?.r || 12
        );
    if (pos) {
      const e = spawnEnemy(type, pos.x, pos.y, true);
      e.aggro = true;
      e.wheelFlameKeeper = origin;
    }
  }
  fieldNote('The flame asks for proof.', 2);
  sfx('charge');
  saveNow();
};
const endlessWheelPicks = updatePicks;
updatePicks = function (dt) {
  if (endlessWheelActive()) {
    const rank = endlessBurdenRank('witheringHarvest'),
      ttl = Math.max(7, 17 - rank * 3);
    for (let i = G.picks.length - 1; rank && i >= 0; i--) {
      const o = G.picks[i];
      o.wheelAge = (o.wheelAge || 0) + dt;
      let enemy = null;
      let distance = 260 ** 2;
      if (rank > 1 && o.wheelAge > ttl / 2)
        for (const e of G.enemies) {
          if (e.dead || e.isBoss || e.mechanism) continue;
          const near = d2(e.x, e.y, o.x, o.y);
          if (near >= distance) continue;
          distance = near;
          enemy = e;
        }
      if (enemy) {
        const pull = Math.min(1, (65 * dt) / Math.max(1, Math.sqrt(distance)));
        o.x += (enemy.x - o.x) * pull;
        o.y += (enemy.y - o.y) * pull;
      }
      if (o.wheelAge > ttl) {
        if (rank === 3 && enemy) {
          enemy.hp = Math.min(enemy.max, enemy.hp + enemy.max * 0.04 * rank);
          enemy.dmg *= 1 + 0.008 * rank;
        }
        G.picks.splice(i, 1);
      }
    }
  }
  return endlessWheelPicks(dt);
};
const endlessWheelLateAI = lateEnemyAI;
function endlessRhythmRushed(rank) {
  return G.run.t % (5 - rank * 0.25) < 1.45 + rank * 0.42;
}
function endlessStandardNear(e, rank) {
  const range = (150 + rank * 35) ** 2;
  return (
    G.enemies.some((o) => !o.dead && o.wheelStandard && d2(o.x, o.y, e.x, e.y) < range) ||
    endlessWheelRuntime().fallenStandards?.some((o) => d2(o.x, o.y, e.x, e.y) < range)
  );
}
lateEnemyAI = function (e, dt, d, dx, dy) {
  if (!endlessWheelActive()) return endlessWheelLateAI(e, dt, d, dx, dy);
  const rhythm = endlessBurdenRank('brokenRhythm'),
    crown = endlessBurdenRank('crownedBlood');
  const standard = endlessBurdenRank('blackStandard'),
    blood = endlessBurdenRank('bloodScent');
  let factor = rhythm
    ? endlessRhythmRushed(rhythm)
      ? 1 + 0.09 * rhythm
      : Math.max(0.72, 1 - 0.08 * rhythm)
    : 1;
  if (crown && G.enemies.some((o) => !o.dead && o.wheelCrown && d2(o.x, o.y, e.x, e.y) < 190 ** 2))
    factor *= 1 + 0.04 * crown;
  if (standard && endlessStandardNear(e, standard)) factor *= 1 + 0.035 * standard;
  if (blood && G.player.hp < G.player.maxHp * (blood === 1 ? 0.7 : 0.5)) factor *= 1 + 0.07 * blood;
  if (e.wheelQuarryHaste > 0) factor *= 1.22;
  if (
    e.wheelCollector &&
    endlessBurdenRank('ashCollector') === 3 &&
    Object.keys(e.wheelCargo || {}).length
  )
    factor *= 1.13;
  return endlessWheelLateAI(e, dt * factor, d, dx, dy);
};
const endlessWheelBeforeUpdate = hollowBeforeUpdate;
hollowBeforeUpdate = function (dt) {
  const stopped = endlessWheelBeforeUpdate(dt);
  if (!stopped) endlessWheelTick(dt);
  return stopped;
};
const endlessWheelDrawEnemiesBase = drawEnemies;
drawEnemies = function (ctx) {
  if (endlessWheelActive()) endlessWheelDrawLinks(ctx);
  endlessWheelDrawEnemiesBase(ctx);
  if (endlessWheelActive()) endlessWheelDrawMarks(ctx);
};
const endlessWheelCombatFX = drawCombatFX;
drawCombatFX = function (ctx) {
  endlessWheelCombatFX(ctx);
  endlessWheelDrawHazards(ctx);
};
const endlessWheelRenderBase = render;
render = function () {
  endlessWheelRenderBase();
  endlessWheelScreen(G.ctx);
};
const endlessWheelHUD = updateHUD;
updateHUD = function (dt) {
  const out = endlessWheelHUD(dt);
  if (endlessWheelActive()) {
    const w = endlessWheelData(),
      latest = w.spins[w.spins.length - 1],
      last =
        latest && (ENDLESS_BURDEN_BY_ID[latest.ids[0]] || ENDLESS_CALAMITY_BY_ID[latest.ids[0]]);
    setTxt(
      'floorObjective',
      'ENDLESS ' +
        (G.floor - 50) +
        ' · WEIGHT ' +
        endlessBurdenWeight() +
        (last ? ' · ' + last.name : '')
    );
  }
  endlessWheelRefreshUI();
  return out;
};
const endlessWheelBack = backToMenu;
backToMenu = function () {
  cancelAnimationFrame(endlessWheelAnimation);
  hide('endlessWheel');
  hide('burdenLedger');
  T('endlessWeightButton')?.classList.remove('visible');
  return endlessWheelBack();
};
const endlessWheelBlocking = anyBlockingOverlay;
anyBlockingOverlay = function () {
  return (
    T('endlessWheel')?.classList.contains('open') ||
    T('burdenLedger')?.classList.contains('open') ||
    endlessWheelBlocking()
  );
};
const endlessWheelEscape = onEscKey;
onEscKey = function () {
  if (T('burdenLedger')?.classList.contains('open')) {
    endlessWheelCloseLedger();
    return;
  }
  if (T('endlessWheel')?.classList.contains('open')) return;
  return endlessWheelEscape();
};
const endlessWheelValidateSave = validateSave;
validateSave = function (raw) {
  const clean = endlessWheelValidateSave(raw);
  return clean;
};
const endlessWheelValidateCheckpoint = validateCheckpoint;
validateCheckpoint = function (r) {
  endlessWheelValidateCheckpoint(r);
  const w = r.run?.endlessWheel,
    fail = function () {
      throw Error('Invalid Endless wheel data');
    };
  if (w !== undefined) {
    if (
      !w ||
      typeof w !== 'object' ||
      w.version !== 1 ||
      typeof w.seed !== 'string' ||
      w.seed.length > 64 ||
      !Number.isInteger(w.spinCount) ||
      w.spinCount < 0 ||
      w.spinCount > 20000 ||
      !Array.isArray(w.spins) ||
      w.spins.length > 256
    )
      fail();
    for (const id of Object.keys(w.burdens || {}))
      if (
        !ENDLESS_BURDEN_BY_ID[id] ||
        !Number.isInteger(w.burdens[id]) ||
        w.burdens[id] < 1 ||
        w.burdens[id] > 3
      )
        fail();
    for (const id of Object.keys(w.calamities || {}))
      if (!ENDLESS_CALAMITY_BY_ID[id] || w.calamities[id] !== true) fail();
    if (w.pending) {
      if (
        !Number.isInteger(w.pending.floor) ||
        !Array.isArray(w.pending.lineup) ||
        w.pending.lineup.length !== 12 ||
        !Number.isInteger(w.pending.outcome) ||
        w.pending.outcome < 0 ||
        w.pending.outcome >= 12 ||
        !['waiting', 'spinning', 'result'].includes(w.pending.status)
      )
        fail();
      for (const id of w.pending.lineup)
        if (!ENDLESS_BURDEN_BY_ID[id] && !ENDLESS_CALAMITY_BY_ID[id]) fail();
    }
    if (
      w.runtime &&
      (!Number.isInteger(w.runtime.floor) ||
        !Array.isArray(w.runtime.events) ||
        w.runtime.events.length > 96 ||
        !Array.isArray(w.runtime.hazards) ||
        w.runtime.hazards.length > 72)
    )
      fail();
  }
  return r;
};
