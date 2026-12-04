const ACHIEVEMENT_CATEGORIES = {
  descent: 'The Descent',
  combat: 'Combat',
  blessings: 'Blessings',
  mastery: 'Mastery',
  exploration: 'Exploration',
  endless: 'Endless',
  archive: 'The Archive',
  trials: 'The Hearth',
};
const ACHIEVEMENTS = [];
function achievementSeries(category, stat, rows) {
  for (const [id, name, target, description, secret = false, demoOnly = false] of rows)
    if (!demoOnly || window.DS_DEMO === true)
      ACHIEVEMENTS.push({ id, name, target, description, secret, category, stat });
}
achievementSeries('descent', 'runs', [
  ['firstDescent', 'Into the Hollow', 1, 'Begin your first descent.'],
  ['runs10', 'Still Burning', 10, 'Begin 10 descents.'],
  ['runs50', 'Habit of Returning', 50, 'Begin 50 descents.'],
  ['runs100', 'A Hundred Sparks', 100, 'Begin 100 descents.'],
]);
achievementSeries('descent', 'floor', [
  ['floor5', 'The Last Watch', 5, 'Reach floor 5.'],
  ['floor10', 'Under the Roots', 10, 'Reach floor 10.'],
  ['floor15', 'Below the Waterline', 15, 'Reach floor 15.'],
  ['floor20', 'Into the Furnace', 20, 'Reach floor 20.'],
  ['floor25', 'An Impossible Sky', 25, 'Reach floor 25.'],
  ['floor30', 'The Missing Pages', 30, 'Reach floor 30.'],
  ['floor35', 'Two Empty Thrones', 35, 'Reach floor 35.'],
  ['floor40', 'Above the Choir', 40, 'Reach floor 40.'],
  ['floor45', 'Walls Turned Inward', 45, 'Reach floor 45.'],
  ['floor50', 'At the Heart', 50, 'Reach floor 50.'],
]);
achievementSeries('descent', 'victories', [
  ['firstDawn', 'First Dawn', 1, 'Complete the campaign.'],
  ['dawn5', 'Dawn Returns', 5, 'Complete the campaign 5 times.'],
  ['dawn10', 'The Dark Remembers', 10, 'Complete the campaign 10 times.'],
]);
achievementSeries('descent', 'level', [
  ['level10', 'A Growing Flame', 10, 'Reach level 10 in one descent.'],
  ['level25', 'Gathering Heat', 25, 'Reach level 25 in one descent.'],
  ['level50', 'White Heat', 50, 'Reach level 50 in one descent.'],
  ['level80', 'Still Room to Grow', 80, 'Reach level 80 in one descent.'],
]);
achievementSeries('combat', 'kills', [
  ['kills100', 'Ash on the Floor', 100, 'Defeat 100 enemies.'],
  ['kills1000', 'A Thousand Cinders', 1000, 'Defeat 1,000 enemies.'],
  ['kills10000', 'The Long Burn', 10000, 'Defeat 10,000 enemies.'],
  ['kills50000', 'Nothing Left Cold', 50000, 'Defeat 50,000 enemies.'],
]);
achievementSeries('combat', 'runKills', [
  ['runKills100', 'Room to Breathe', 100, 'Defeat 100 enemies in one descent.'],
  ['runKills500', 'Through the Crowd', 500, 'Defeat 500 enemies in one descent.'],
  ['runKills1000', 'An Ember Army', 1000, 'Defeat 1,000 enemies in one descent.'],
]);
achievementSeries('combat', 'flareKills', [
  ['flare1', 'Close Enough', 1, 'Defeat an enemy with Flare.'],
  ['flare100', 'Keep Your Distance', 100, 'Defeat 100 enemies with Flare.'],
  ['flare1000', 'Within Reach', 1000, 'Defeat 1,000 enemies with Flare.'],
]);
achievementSeries('combat', 'cleanRooms', [
  ['cleanRoom1', 'Untouched', 1, 'Clear a combat room without losing health.'],
  ['cleanRoom25', 'Light on Your Feet', 25, 'Clear 25 combat rooms without losing health.'],
  ['cleanRoom100', 'No Loose Steps', 100, 'Clear 100 combat rooms without losing health.'],
]);
achievementSeries('combat', 'cleanGuardian', [
  ['cleanGuardian1', 'Unbroken Flame', 1, 'Defeat a Guardian without losing health.'],
]);
for (const g of GUARDIAN_ROSTER)
  achievementSeries('combat', 'guardian:' + g.key, [
    [
      'guardian_' + g.key,
      g.name
        .replace(/^THE /, '')
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      1,
      'Defeat ' + g.name.toLowerCase() + '.',
    ],
  ]);
achievementSeries('blessings', 'blessingCount', [
  ['blessings10', 'A Handful of Light', 10, 'Discover 10 different blessings.'],
  ['blessings25', 'New Ways to Burn', 25, 'Discover 25 different blessings.'],
  ['blessings50', 'A Full Deck', 50, 'Discover 50 different blessings.'],
  ['blessings100', 'Collector of Sparks', 100, 'Discover 100 different blessings.'],
  ['blessings150', 'The Growing Library', 150, 'Discover 150 different blessings.'],
]);
achievementSeries('blessings', 'mythicCount', [
  ['mythic1', 'Something Rare', 1, 'Discover your first Mythic blessing.'],
  ['mythic5', 'Five Impossible Things', 5, 'Discover 5 different Mythic blessings.'],
  ['mythic15', 'A Pocket of Miracles', 15, 'Discover 15 different Mythic blessings.'],
]);
achievementSeries('blessings', 'runBlessings', [
  ['build10', 'Finding a Shape', 10, 'Hold 10 different blessings in one descent.'],
  ['build30', 'Many Moving Parts', 30, 'Hold 30 different blessings in one descent.'],
  ['build60', 'A Walking Constellation', 60, 'Hold 60 different blessings in one descent.'],
]);
achievementSeries('blessings', 'runMythics', [
  ['runMythic3', 'Three Wishes', 3, 'Hold 3 different Mythics in one descent.'],
  ['runMythic7', 'Seven Impossible Things', 7, 'Hold 7 different Mythics in one descent.'],
]);
achievementSeries('blessings', 'maxedBlessings', [
  ['blessingMax1', 'A Spark Perfected', 1, 'Master every rank of a blessing.'],
  ['blessingMax10', 'Ten Bright Sparks', 10, 'Master 10 different blessings.'],
]);
achievementSeries('blessings', 'stitchPins', [
  ['stitch3', 'Connect the Stars', 3, 'Hold three Starstitch pins at once.'],
  ['stitch7', 'The Seventh Constellation', 7, 'Hold seven Starstitch pins at once.'],
]);
achievementSeries('blessings', 'wishDrafts', [
  ['wish1', 'Make Another Wish', 1, 'Finish a Seventh Wish draft with two different choices.'],
]);
achievementSeries('blessings', 'hearthGrowth', [
  [
    'hearth50',
    'A Hearth That Grows',
    50,
    'Gain 50 maximum health through Hearth of the World in one descent.',
  ],
]);
achievementSeries('mastery', 'sigils', [
  ['sigil1', 'The First Mark', 1, 'Purchase a Skill Tree sigil.'],
  ['sigils10', 'Taking Root', 10, 'Purchase 10 sigils.'],
  ['sigils25', 'Spreading Branches', 25, 'Purchase 25 sigils.'],
  ['sigils50', 'Deep Roots', 50, 'Purchase 50 sigils.'],
  ['sigilsAll', 'The Whole Tree', TREE_NODES.length, 'Purchase every Skill Tree sigil.'],
]);
achievementSeries('mastery', 'essence', [
  ['essence1000', 'A Little to Keep', 1000, 'Recover 1,000 permanent Essence.'],
  ['essence10000', 'A Full Lantern', 10000, 'Recover 10,000 permanent Essence.'],
  ['essence100000', 'The Ember Hoard', 100000, 'Recover 100,000 permanent Essence.'],
  ['essenceMillion', 'A Million Lights', 1000000, 'Recover 1,000,000 permanent Essence.'],
]);
achievementSeries('mastery', 'forms', [
  ['form1', 'A Different Flame', 1, 'Unlock an additional Ember form.'],
  ['forms5', 'Changing Shape', 5, 'Unlock 5 additional forms.'],
  [
    'formsAll',
    'Every Shape of Fire',
    EMBER_FORMS.filter((f) => f.req.length).length,
    'Unlock every additional form.',
  ],
]);
achievementSeries('mastery', 'evolutions', [
  ['evolution1', 'Something New', 1, 'Awaken a form evolution.'],
  ['evolutions3', 'Threefold Flame', 3, 'Awaken three different form evolutions.'],
]);
achievementSeries('exploration', 'secrets', [
  ['secret1', 'A Seam in the Stone', 1, 'Unseal a hidden passage.', false, true],
]);
achievementSeries('exploration', 'shopBuys', [
  ['moth1', 'Marks on the Table', 1, 'Buy something from Moth.', false, true],
]);
achievementSeries('exploration', 'echoes', [
  ['echo1', 'A Familiar Voice', 1, 'Complete a story conversation or defeat the guardian in one region.'],
  ['echo5', 'Word Gets Around', 5, 'Complete a story conversation or defeat the guardian in five regions.'],
  ['echo15', 'Ready to Leave', 10, 'Complete a story conversation or defeat the guardian in all ten regions.'],
]);
achievementSeries('endless', 'depth', [
  ['depth1', 'Past the Dawn', 1, 'Reach Endless depth 1.'],
  ['depth10', 'Below the Ending', 10, 'Reach Endless depth 10.'],
  ['depth25', 'A Longer Night', 25, 'Reach Endless depth 25.'],
  ['depth50', 'Another Fifty', 50, 'Reach Endless depth 50.'],
  ['depth100', 'A Hundred Below', 100, 'Reach Endless depth 100.'],
  ['depth150', 'The Far Dark', 150, 'Reach Endless depth 150.'],
  ['depth200', 'Two Hundred Below', 200, 'Reach Endless depth 200.'],
]);
achievementSeries('endless', 'wheelSpins', [
  ['wheel1', 'The First Turn', 1, 'Accept a Burden from the Endless wheel.'],
  ['wheel10', 'The Weight Grows', 10, 'Accept 10 wheel results in one descent.'],
  ['wheel25', 'Keep Turning', 25, 'Accept 25 wheel results in one descent.'],
]);
achievementSeries('endless', 'burdenKinds', [
  ['burdens10', 'Ten Bad Things', 10, 'Carry 10 different Burdens at once.'],
  ['burdens25', 'A Heavy Collection', 25, 'Carry 25 different Burdens at once.'],
]);
achievementSeries('endless', 'calamities', [
  ['calamity1', 'It Gets Worse', 1, 'Carry a Calamity.'],
  ['calamities3', 'Against the Odds', 3, 'Carry three Calamities at once.'],
]);
achievementSeries('archive', 'archiveWins', [
  ['archive1', 'Answer the Record', 1, 'Clear a Guardian in the Archive.'],
  ['archive10', 'All Ten Records', 10, 'Clear the ten campaign Guardians in the Archive.'],
]);
achievementSeries('archive', 'ascendantWins', [
  ['ascendant1', 'The Higher Bell', 1, 'Clear an Ascendant Guardian record.'],
  ['ascendant10', 'Nothing Left Unanswered', 10, 'Clear the ten Ascendant campaign Guardian records.'],
]);
achievementSeries('archive', 'rushStandard', [
  ['rush1', 'Ten Bells', 1, 'Complete the standard Boss Rush.'],
]);
achievementSeries('archive', 'rushNightfall', [
  ['nightfall1', 'Through Nightfall', 1, 'Complete the Nightfall Boss Rush.'],
]);
achievementSeries('archive', 'rushClean', [
  ['rushClean1', 'Not a Scratch', 1, 'Complete a Boss Rush without taking a hit.'],
]);
achievementSeries('archive', 'lastGuest', [
  ['lastGuest', 'One More Thing', 1, 'Answer the bell that should not have rung.', true],
]);
achievementSeries('trials', 'trialTiers', [
  ['trial1', 'First Trial', 1, 'Clear any trial difficulty at the Hearth.'],
]);
achievementSeries('trials', 'trialBoardAll', [
  ['trialBoardAll', 'The Whole Board', 1, 'Clear every trial on all three difficulties.'],
]);
achievementSeries('trials', 'cosmeticsAll', [
  ['dressedHearth', 'A Place to Come Home To', 1, 'Unlock every Hearth furnishing, trail, shard finish, and Ember core.'],
]);
achievementSeries('trials', 'vowCrown', [
  ['sixVows', 'The Crown Above the Hearth', 1, 'Finish the campaign with all six Vow Bindings active together.'],
]);
achievementSeries('archive', 'archiveComplete', [
  ['archiveComplete', 'The Complete Archive', 1, 'Beat every Guardian in the Archive on both difficulties.'],
]);
achievementSeries('archive', 'archiveHitless', [
  ['archiveHitless', 'All Ascendant', 1, 'Beat every Ascendant Guardian in the Archive hitless.'],
]);
const ACHIEVEMENT_BY_ID = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
const ACHIEVEMENT_STATS = new Set(ACHIEVEMENTS.map((a) => a.stat));
const achievementQueue = [];
let achievementRevision = 0,
  achievementRendered = -1;
let achievementClock = 0,
  achievementToastClock = 0,
  achievementReturnFocus = null,
  achievementCategory = 'all',
  achievementStatus = 'all';
const achievementInert = [];

function cleanAchievements(raw) {
  const out = {
    version: 1,
    unlocked: {},
    completionRead: false,
    stats: {},
    blessings: [],
    mastered: [],
    evolutions: [],
    guardians: [],
  };
  if (!raw || typeof raw !== 'object') return out;
  out.completionRead = raw.completionRead === true;
  for (const id of Object.keys(ACHIEVEMENT_BY_ID)) {

    const at = raw.unlocked?.[id];
    if (Number.isFinite(at) && at > 0) out.unlocked[id] = Math.min(Date.now(), Math.floor(at));
  }
  for (const key of ACHIEVEMENT_STATS) {
    const value = raw.stats?.[key];
    if (Number.isFinite(value) && value >= 0) out.stats[key] = Math.min(1e12, Math.floor(value));
  }
  const ids = new Set(POOL.map((o) => o.id));
  for (const key of ['blessings', 'mastered'])
    if (Array.isArray(raw[key])) out[key] = [...new Set(raw[key].filter((id) => ids.has(id)))];
  if (Array.isArray(raw.evolutions))
    out.evolutions = [
      ...new Set(raw.evolutions.filter((id) => Object.hasOwn(EVOLUTION_BY_ID, id))),
    ].slice(0, 100);
  if (Array.isArray(raw.guardians))
    out.guardians = [
      ...new Set(raw.guardians.filter((id) => GUARDIAN_ROSTER.some((g) => g.key === id))),
    ];
  return out;
}
function achievementData() {
  if (save.achievements?.version !== 1) save.achievements = cleanAchievements(save.achievements);
  return save.achievements;
}
function achievementMax(key, value) {
  const a = achievementData(),
    n = Math.max(0, Math.floor(Number(value) || 0));
  if (n > (a.stats[key] || 0)) {
    a.stats[key] = Math.min(n, 1e12);
    achievementRevision++;
  }
}
function achievementAdd(key, n = 1) {
  achievementMax(key, (achievementData().stats[key] || 0) + n);
}
function achievementRemember(key, id) {
  const a = achievementData();
  if (!a[key].includes(id)) {
    a[key].push(id);
    achievementRevision++;
  }
}
function achievementSync() {
  const a = achievementData(),
    stats = {
      runs: save.totalRuns,
      floor: save.bestFloor,
      victories: Math.max(save.victories || 0, save.campaignMedal ? 1 : 0),
      level: save.bestLevel,
      kills: save.totalKills,
      essence: save.totalEssence,
      depth: save.bestEndless,
      sigils: TREE_NODES.filter((n) => save.nodes?.[n.id]).length,
      forms: EMBER_FORMS.filter((f) => f.req.length && save.forms?.[f.id]).length,
    };
  for (const g of GUARDIAN_ROSTER) {
    const records = save.guardianRecords?.[g.key];
    if (records?.standard?.wins || records?.ascendant?.wins || save.campaignMedal)
      achievementRemember('guardians', g.key);
  }
  stats.archiveWins = GUARDIAN_ROSTER.filter(
    (g) =>
      save.guardianRecords?.[g.key]?.standard?.wins > 0 ||
      save.guardianRecords?.[g.key]?.ascendant?.wins > 0
  ).length;
  stats.ascendantWins = GUARDIAN_ROSTER.filter(
    (g) => save.guardianRecords?.[g.key]?.ascendant?.wins > 0
  ).length;
  if (!DS_DEMO) {
    const roster = archiveGuardians(), h = hearthData();
    stats.archiveComplete = Number(roster.every((g) =>
      ['standard', 'ascendant'].every((d) => save.guardianRecords?.[g.key]?.[d]?.wins > 0)
    ));
    stats.archiveHitless = Number(roster.every((g) => {
      const record = save.guardianRecords?.[g.key]?.ascendant;
      return record?.wins > 0 && record.bestHits === 0;
    }));
    stats.trialTiers = HEARTH_TRIALS.reduce((n, trial) => n + trial.tiers.filter((_, tier) =>
      hearthTrialRecord(trial.id, tier)?.clears > 0
    ).length, 0);
    stats.trialBoardAll = Number(HEARTH_TRIALS.every((trial) =>
      trial.tiers.every((_, tier) => hearthTrialRecord(trial.id, tier)?.clears > 0)
    ));
    stats.cosmeticsAll = Number(
      HEARTH_DECOR.every((item) => hearthCosmeticUnlocked('decor', item.id)) &&
      ['trail', 'shards'].every((kind) => HEARTH_PALETTES.every((item) => hearthCosmeticUnlocked(kind, item.id))) &&
      HEARTH_CORES.every((item) => hearthCoreUnlocked(item.id))
    );
    stats.vowCrown = Number(h.crowns.includes((1 << HEARTH_VOWS.length) - 1));
  }
  stats.rushStandard = save.bossRush?.standard?.bestTime > 0 ? 1 : 0;
  stats.rushNightfall = save.bossRush?.nightfall?.bestTime > 0 ? 1 : 0;
  stats.rushClean = ['standard', 'nightfall'].some(
    (d) => save.bossRush?.[d]?.bestTime > 0 && save.bossRush[d].bestHits === 0
  )
    ? 1
    : 0;
  stats.cleanGuardian = GUARDIAN_ROSTER.some((g) =>
    ['standard', 'ascendant'].some(
      (d) =>
        save.guardianRecords?.[g.key]?.[d]?.wins > 0 &&
        save.guardianRecords[g.key][d].bestHits === 0
    )
  )
    ? 1
    : 0;
  stats.echoes = Math.max(
    a.guardians.length,
    Object.values(save.story?.archive?.echoes || {}).filter((e) => e.completed).length
  );
  const activeRun = G.run && !G.run.guardianMode ? G.run : !G.run ? save.resume?.run : null;
  if (activeRun) {
    const run = activeRun,
      s = run.blessingExpansion || {},
      cards = POOL.filter((o) => run.up?.[o.id] > 0 && s.archiveBorrowed?.id !== o.id);
    for (const o of cards) {
      achievementRemember('blessings', o.id);
      if (run.up[o.id] >= o.max) achievementRemember('mastered', o.id);
    }
    for (const id of run.evolutions || []) achievementRemember('evolutions', id);
    stats.floor = Math.max(stats.floor || 0, G.run ? G.floor : save.resume.floor);
    stats.level = Math.max(stats.level || 0, run.level);
    stats.runKills = run.kills;
    stats.runBlessings = cards.length;
    stats.runMythics = cards.filter((o) => o.r === 3).length;
    stats.stitchPins = s.pins?.length || 0;
    stats.wishDrafts = s.wishLevels?.length || 0;
    stats.hearthGrowth = s.hearthWorldHp || 0;
    stats.secrets = run.secretRoomsFound || 0;
    if (run.infinite) {
      const w = run.endlessWheel || {};
      stats.wheelSpins = w.spinCount;
      stats.burdenKinds = Object.values(w.burdens || {}).filter((v) => v > 0).length;
      stats.calamities = Object.values(w.calamities || {}).filter(Boolean).length;
    }
  }
  stats.blessingCount = a.blessings.length;
  stats.mythicCount = a.blessings.filter((id) => POOL.find((o) => o.id === id)?.r === 3).length;
  stats.maxedBlessings = a.mastered.length;
  stats.evolutions = a.evolutions.length;
  for (const g of a.guardians) stats['guardian:' + g] = 1;
  for (const [key, value] of Object.entries(stats)) achievementMax(key, value);
}
function checkAchievements(silent = false) {
  achievementSync();
  const data = achievementData();
  let changed = false;
  for (const a of ACHIEVEMENTS) {
    if (!data.unlocked[a.id] && (data.stats[a.stat] || 0) >= a.target) {
      data.unlocked[a.id] = Date.now();
      changed = true;
      if (!silent) achievementQueue.push(a.id);
    }
  }
  if (changed) {
    achievementRevision++;
    updateAchievementButtons();
  }
  return changed;
}

let completionOverlay;
function completionEarned(data = achievementData()) {
  return !DS_DEMO && ACHIEVEMENTS.every((a) => data.unlocked[a.id]);
}
function showCompletionIfReady() {
  if (DS_DEMO || document.hidden || !['menu', 'playing', 'paused'].includes(G.state)) return;
  const data = achievementData();
  if (completionOverlay || data.completionRead || !completionEarned(data)) return;
  const fall = guardianFalls.get(G.world)?.last;
  if (dialogue || G.descending || (fall && fall.elapsed < fall.duration)) return;
  openCompletionOverlay();
}

function openCompletionOverlay(atHall = false) {
  if (completionOverlay || !completionEarned()) return;
  if (G.state === 'playing') pauseGame(true);
  clearInput();
  const previous = document.activeElement;
  const inert = [...document.querySelectorAll('.ov.open,#cv,#hud')].map((el) => [el, el.inert]);
  for (const [el] of inert) el.inert = true;
  const film = document.createElement('section');
  film.id = 'completionLetter';
  film.className = 'ov open';
  film.setAttribute('role', 'dialog');
  film.setAttribute('aria-modal', 'true');
  film.setAttribute('aria-labelledby', 'completionHeading');
  film.classList.toggle('quiet', !!save.motion || matchMedia('(prefers-reduced-motion: reduce)').matches);
  document.body.append(film);
  completionOverlay = film;
  const close = () => {
    for (const [el, old] of inert) el.inert = old;
    film.remove();
    completionOverlay = null;
    previous?.focus({ preventScroll: true });
  };
  const revealHall = () => showCompletionHall(film, close);
  film.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      film.querySelector('button')?.focus({ preventScroll: true });
    }
    if (event.key === 'Escape' && film.classList.contains('hall')) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  });
  if (atHall) return revealHall();
  film.innerHTML = `<article class="completion-page">
    <h2 id="completionHeading">Dear Player,</h2>
    <p>I thank you so much for playing my game. I never thought it would get this far, and it was just a side project.</p>
    <p>Thanks for your support, and congratulations on 100%ing the game!</p>
    <p class="completion-signature">Sincerely,<br>Lincoln Moore, the creator of <em>The Seventh Ember</em>.</p>
    <button type="button" id="completionContinue">Continue</button>
    </article><canvas class="completion-embers" aria-hidden="true"></canvas>`;
  const button = T('completionContinue');
  button.focus({ preventScroll: true });
  button.addEventListener('click', () => {
    button.disabled = true;
    if (film.classList.contains('quiet')) return revealHall();
    burnCompletionLetter(film, revealHall);
  }, { once: true });
}

function showCompletionHall(film, close) {
  const data = achievementData();
  if (!data.completionRead) {
    data.completionRead = true;
    achievementRevision++;
    saveNow('completion-letter');
  }
  const completed = Math.max(...ACHIEVEMENTS.map((a) => data.unlocked[a.id] || 0));
  film.classList.add('hall');
  film.innerHTML = `<section class="completion-hall">
    <div class="hall-crest" aria-hidden="true"><b>✦</b></div>
    <h2 id="completionHeading">Hall of Fame</h2>
    <div class="hall-record"><strong>100%</strong><span>All achievements complete</span><time></time></div>
    <p class="hall-shared">The shared Hall of Fame will open on Steam.</p>
    <button id="completionReturn" type="button" class="btn">RETURN</button>
    </section>`;
  const date = new Date(completed);
  const time = film.querySelector('time');
  time.dateTime = date.toISOString();
  time.textContent = new Intl.DateTimeFormat(undefined,{dateStyle:'long'}).format(date);
  const button = T('completionReturn');
  button.addEventListener('click', close, { once: true });
  button.focus({ preventScroll: true });
}

function readLetterInk(article, pixel) {
  const bounds = article.getBoundingClientRect();
  const mask = document.createElement('canvas');
  mask.width = Math.ceil(bounds.width / pixel);
  mask.height = Math.ceil(bounds.height / pixel);
  const ink = mask.getContext('2d', { willReadFrequently: true });
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  const body = [];
  ink.fillStyle = '#fff';
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim()) continue;
    const style = getComputedStyle(node.parentElement);
    ink.font = [style.fontStyle, style.fontWeight, parseFloat(style.fontSize) / pixel + 'px', style.fontFamily].join(' ');
    const metrics = ink.measureText('Hg');
    const baseline = (metrics.fontBoundingBoxAscent - metrics.fontBoundingBoxDescent) / 2;
    let offset = 0;
    for (const char of node.textContent) {
      range.setStart(node, offset);
      offset += char.length;
      range.setEnd(node, offset);
      if (/\s/.test(char)) continue;
      const box = range.getBoundingClientRect();
      if (!box.width || !box.height) continue;
      const x = (box.left - bounds.left) / pixel;
      const y = (box.top + box.height / 2 - bounds.top) / pixel + baseline;
      ink.fillText(style.textTransform === 'uppercase' ? char.toUpperCase() : char, x, y);
    }
  }
  const rgba = ink.getImageData(0, 0, mask.width, mask.height).data;
  const stride = 4;
  for (let y = 0; y < mask.height; y += stride) {
    const pixels = new Uint8Array(mask.width);
    for (let sample = y; sample < Math.min(mask.height, y + stride); sample++) {
      for (let x = 0; x < pixels.length; x++) {
        const index = (sample * mask.width + x) * 4 + 3;
        pixels[x] = Math.max(pixels[x], rgba[index]);
      }
    }
    body.push({ y, pixels, heat: 0, anchor: 0, edge: 0, emitAt: 0 });
  }
  return { body, width: bounds.width / pixel, height: bounds.height / pixel, x: bounds.left / pixel, y: bounds.top / pixel };
}

function drawLetterFlame(ctx, x, y, heat, seed, time) {
  const riffle = 0.63 + 0.21 * Math.sin(time * 0.012 + seed) + 0.12 * Math.sin(time * 0.023 - seed * 2);
  const height = Math.max(1, Math.ceil((7 + riffle * 13) * heat));
  const spread = 2.4 + 2.6 * heat * riffle;
  const lean = 2.3 + Math.sin(seed * 0.7 + time * 0.012) * 2.1;
  const colors = ['#702725', '#b63a24', '#ea602c', '#ff9941', '#ffd079', '#fff0b2'];
  for (let j = 0; j <= height; j++) {
    const t = j / height;
    const wind = t * lean + Math.sin(seed + j * 0.46 - time * 0.012) * t * 1.3;
    const width = Math.max(1, Math.round(spread * (1 - t ** 0.74)));
    const px = Math.round(x + wind);
    const py = Math.round(y - j);
    ctx.fillStyle = colors[Math.min(4, Math.floor((1 - t) * 4.4))];
    ctx.fillRect(px - Math.floor(width / 2), py, width, 1);
    if (t < 0.54 && width > 2 && heat > 0.48) {
      ctx.fillStyle = t < 0.27 ? colors[5] : colors[4];
      ctx.fillRect(px, py, 1, 1);
    }
  }
}

function burnCompletionLetter(film, revealHall) {
  const canvas = film.querySelector('canvas');
  const article = film.querySelector('article');
  const pixel = 2;
  const ink = readLetterInk(article, pixel);
  canvas.width = Math.ceil(innerWidth / pixel);
  canvas.height = Math.ceil(innerHeight / pixel);
  const ctx = canvas.getContext('2d');
  const palette = ['#ffe4a2', '#ffaf55', '#f17034', '#b74930', '#65272b'];
  const sparks = [];
  const start = performance.now();
  let previous = start;

  function draw(now) {
    const elapsed = now - start;
    if (elapsed >= 2240) return revealHall();
    const step = Math.min(40, now - previous);
    previous = now;
    const p = clamp((elapsed - 55) / 1690, 0, 1);
    const travel = (ink.width + 20) * (p - 0.042 * Math.sin(p * Math.PI * 2)) - 10;
    const uneven = 0.25 + 0.7 * Math.sin(Math.PI * p);
    const fade = clamp((2240 - elapsed) / 300, 0, 1);
    const edgePoints = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < ink.body.length; i++) {
      const row = ink.body[i];
      const ripple = Math.sin(i * 0.13) * 4.7 + Math.sin(i * 0.28 - elapsed * 0.004) * 2.6;
      const before = row.edge;
      row.edge = Math.max(before, clamp(travel + ripple * uneven, 0, ink.width));
      const edge = row.edge;
      edgePoints.push([
        (edge / ink.width * 100).toFixed(2) + '%',
        (row.y / ink.height * 100).toFixed(2) + '%',
      ]);

      let glowing = -1;
      if (p > 0 && p < 1) {
        const left = Math.max(0, Math.floor(Math.min(before, edge - 3)));
        const right = Math.min(row.pixels.length - 1, Math.ceil(edge + 1));
        for (let x = left; x <= right; x++)
          if (row.pixels[x] > 85) glowing = x;
      }
      const targetHeat = glowing >= 0 ? 0.62 + row.pixels[glowing] / 670 : 0;
      const warmth = 1 - Math.exp(-step / (targetHeat ? 34 : 103));
      const wasCold = row.heat < 0.075;
      row.heat += (targetHeat - row.heat) * warmth;
      if (glowing >= 0) {
        row.anchor = wasCold ? glowing : row.anchor + (glowing - row.anchor) * (1 - Math.exp(-step / 28));
        if (elapsed >= row.emitAt && edge > before && sparks.length < 165) {
          const roll = Math.random();
          row.emitAt = elapsed + 78 + roll * 125;
          if (roll > 0.39) sparks.push({
            start: elapsed,
            x: ink.x + glowing,
            y: ink.y + row.y + 2,
            dx: (Math.random() - 0.54) * 27,
            lift: 13 + roll * 24,
            seed: i * 1.79,
            life: 380 + Math.random() * 290,
            size: roll > 0.89 ? 2 : 1,
          });
        }
      }
      if (row.heat < 0.06) continue;
      ctx.globalAlpha = fade * Math.min(1, row.heat * 1.26);
      drawLetterFlame(ctx, ink.x + row.anchor, ink.y + row.y + 2, row.heat, i * 1.7, elapsed);
    }
    if (p > 0 && p < 1) {
      const top = edgePoints[0][0];
      const bottom = edgePoints.at(-1)[0];
      const clip = [top + ' 0', '100% 0', '100% 100%', bottom + ' 100%'];
      for (let i = edgePoints.length - 1; i >= 0; i--) clip.push(edgePoints[i].join(' '));
      article.style.clipPath = 'polygon(' + clip.join(',') + ')';
    } else if (p === 1) {
      article.style.clipPath = 'inset(0 0 0 100%)';
    }

    for (let j = sparks.length - 1; j >= 0; j--) {
      const spark = sparks[j];
      const age = (elapsed - spark.start) / spark.life;
      if (age > 1) {
        sparks.splice(j, 1);
        continue;
      }
      const x = Math.round(spark.x + spark.dx * age + Math.sin(age * 8 + spark.seed) * 3 * age);
      const y = Math.round(spark.y - spark.lift * age ** 0.72);
      ctx.globalAlpha = fade * (1 - age) ** 1.25;
      ctx.fillStyle = palette[Math.min(palette.length - 1, Math.floor(age * palette.length))];
      ctx.fillRect(x, y, spark.size, spark.size);
      if (spark.size === 2 && age < 0.4) {
        ctx.fillStyle = '#c14b2c';
        ctx.fillRect(x, y + 2, 1, 2);
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

function updateAchievementButtons() {
  const count = Object.keys(achievementData().unlocked).length;
  const b = T('btnAchievements');
  if (b) {
    b.querySelector('small').textContent = count + ' / ' + ACHIEVEMENTS.length;
    b.setAttribute(
      'aria-label',
      'Achievements: ' + count + ' of ' + ACHIEVEMENTS.length + ' unlocked'
    );
  }
}
function achievementBadge(a, unlocked) {
  const marks = {
    descent: 'M16 5v15m-6-6 6 6 6-6M8 26h16',
    combat: 'M7 25 25 7M7 7l18 18M6 22l4 4M22 6l4 4',
    blessings: 'M16 4l4 8 9 4-9 4-4 8-4-8-9-4 9-4Z',
    mastery: 'M16 26V6M16 18l-7-5V8M16 14l7-5V5M16 23l9-6M16 23l-9-5',
    exploration: 'M8 26V12l8-8 8 8v14M12 26V14h8v12M19 19h1',
    endless: 'M7 16c0-9 9-9 18 0s0 9-9 0-9-9-9 0 9 9 18 0',
    archive: 'M7 7h8v18H7ZM17 7h8v18h-8M11 11v10M21 11v10',
  };
  return (
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path class="badge-frame" d="M8 1h16l7 7v16l-7 7H8l-7-7V8Z"/><path class="badge-symbol" d="' +
    (a.secret && !unlocked ? 'M12 11a4 4 0 1 1 6 3l-2 2v3M16 23h.1' : marks[a.category]) +
    '"/></svg>'
  );
}
function renderAchievements() {
  achievementRendered = achievementRevision;
  const data = achievementData(),
    count = Object.keys(data.unlocked).length,
    search = T('achievementSearch').value.trim().toLowerCase();
  T('achievementCount').textContent = count + ' / ' + ACHIEVEMENTS.length;
  T('achievementProgress').style.width = (count / ACHIEVEMENTS.length) * 100 + '%';
  const list = ACHIEVEMENTS.filter(
    (a) =>
      (achievementCategory === 'all' || a.category === achievementCategory) &&
      (achievementStatus === 'all' ||
        (achievementStatus === 'unlocked') === !!data.unlocked[a.id]) &&
      (!search ||
        (a.secret && !data.unlocked[a.id] ? 'hidden achievement' : a.name + ' ' + a.description)
          .toLowerCase()
          .includes(search))
  );
  list.sort(
    (a, b) =>
      Number(!!data.unlocked[b.id]) - Number(!!data.unlocked[a.id]) ||
      Object.keys(ACHIEVEMENT_CATEGORIES).indexOf(a.category) -
        Object.keys(ACHIEVEMENT_CATEGORIES).indexOf(b.category)
  );
  const grid = T('achievementGrid');
  grid.replaceChildren();
  for (const a of list) {
    const unlocked = !!data.unlocked[a.id],
      hidden = a.secret && !unlocked,
      card = document.createElement('article'),
      progress = Math.min(a.target, data.stats[a.stat] || 0);
    card.className = 'achievement-card' + (unlocked ? ' unlocked' : '') + (hidden ? ' secret' : '');
    card.dataset.id = a.id;
    card.innerHTML =
      '<div class="achievement-badge">' +
      achievementBadge(a, unlocked) +
      '</div><div class="achievement-copy"><small>' +
      ACHIEVEMENT_CATEGORIES[a.category] +
      '</small><h3></h3><p></p><div class="achievement-meter"><i style="width:' +
      (progress / a.target) * 100 +
      '%"></i></div><span class="achievement-card-state"></span></div>';
    card.querySelector('h3').textContent = hidden ? 'Hidden Achievement' : a.name;
    card.querySelector('p').textContent = hidden
      ? 'There is something left to find.'
      : a.description;
    card.querySelector('.achievement-card-state').textContent = unlocked
      ? 'UNLOCKED · ' + new Date(data.unlocked[a.id]).toLocaleDateString()
      : hidden
        ? 'UNDISCOVERED'
        : progress.toLocaleString() + ' / ' + a.target.toLocaleString();
    if (hidden) card.querySelector('.achievement-meter').hidden = true;
    grid.appendChild(card);
  }
  T('achievementEmpty').hidden = !!list.length;
  T('achievementHall').hidden = !data.completionRead || !completionEarned(data);
  T('achievementResults').textContent = list.length + ' achievements';
  for (const b of T('achievementCategories').children)
    b.setAttribute('aria-pressed', String(b.dataset.category === achievementCategory));
}
function openAchievements() {
  if (T('achievements').classList.contains('open')) return;
  achievementReturnFocus = document.activeElement;
  if (G.state === 'playing') pauseGame(true);
  clearInput();
  checkAchievements(true);
  renderAchievements();
  for (const el of [...document.querySelectorAll('.ov.open'), T('cv'), T('hud')].filter(Boolean)) {
    if (el.id === 'achievements') continue;
    achievementInert.push([el, el.inert]);
    el.inert = true;
  }
  show('achievements');
  T('achievementClose').focus({ preventScroll: true });
}
function closeAchievements() {
  hide('achievements');
  for (const [el, inert] of achievementInert.splice(0)) el.inert = inert;
  (achievementReturnFocus?.isConnected
    ? achievementReturnFocus
    : T(G.state === 'menu' ? 'btnAchievements' : 'btnResume')
  )?.focus({ preventScroll: true });
}
function installAchievements() {
  if (T('achievements')) return;
  const b = document.createElement('button');
  b.id = 'btnAchievements';
  b.className = 'btn achievement-menu-btn';
  b.type = 'button';
  b.innerHTML = '<span aria-hidden="true">✦</span> ACHIEVEMENTS <small></small>';
  T('menuStats').before(b);
  on(b, 'click', openAchievements);
  const pause = document.createElement('button');
  pause.id = 'btnPauseAchievements';
  pause.className = 'btn';
  pause.textContent = 'ACHIEVEMENTS';
  T('btnPauseSettings').after(pause);
  on(pause, 'click', openAchievements);
  const panel = document.createElement('div');
  panel.id = 'achievements';
  panel.className = 'ov';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-modal', 'true');
  panel.setAttribute('aria-labelledby', 'achievementTitle');
  panel.innerHTML =
    '<section class="achievement-shell"><header><div><small class="achievement-kicker">THE RECORD OF YOUR FLAME</small><h2 id="achievementTitle">Achievements</h2></div><button class="btn" id="achievementClose" type="button" aria-label="Close achievements">BACK <kbd>Esc</kbd></button></header><div class="achievement-summary"><span>Every descent leaves a mark.</span><b id="achievementCount"></b><div><i id="achievementProgress"></i></div></div><nav id="achievementCategories" aria-label="Achievement categories"></nav><div class="achievement-filters"><label><span>SEARCH</span><input id="achievementSearch" type="search" placeholder="Find an achievement" maxlength="80"></label><label><span>SHOW</span><select id="achievementStatus"><option value="all">All achievements</option><option value="unlocked">Unlocked</option><option value="locked">Locked</option></select></label><span id="achievementResults" aria-live="polite"></span></div><div class="achievement-scroll"><div id="achievementGrid"></div><p id="achievementEmpty" hidden>No achievements match these filters.</p></div><footer>Progress saves with your game. Archive loadouts do not count as discovered blessings.<button id="achievementHall" type="button" class="btn" hidden>HALL OF FAME</button></footer></section>';
  document.body.appendChild(panel);
  for (const [id, name] of [['all', 'All'], ...Object.entries(ACHIEVEMENT_CATEGORIES)]) {
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.dataset.category = id;
    tab.textContent = name;
    on(tab, 'click', () => {
      achievementCategory = id;
      renderAchievements();
    });
    T('achievementCategories').appendChild(tab);
  }
  on(T('achievementClose'), 'click', closeAchievements);
  on(T('achievementHall'), 'click', () => openCompletionOverlay(true));
  on(T('achievementSearch'), 'input', renderAchievements);
  on(T('achievementStatus'), 'change', (e) => {
    achievementStatus = e.target.value;
    renderAchievements();
  });
  on(panel, 'keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeAchievements();
    }
    if (e.key === 'Tab') {
      const items = [...panel.querySelectorAll('button,input,select')].filter(
          (el) => !el.disabled && el.getClientRects().length
        ),
        first = items[0],
        last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

const achievementValidateSave = validateSave;
validateSave = function (raw) {
  const clean = achievementValidateSave(raw);
  clean.achievements = cleanAchievements(raw?.achievements);
  return clean;
};
const achievementLoadSave = loadSave;
loadSave = function () {
  achievementLoadSave();
  checkAchievements(true);
};
const achievementBlocking = anyBlockingOverlay;
anyBlockingOverlay = function () {
  return achievementBlocking() || !!completionOverlay || T('achievements')?.classList.contains('open');
};
const achievementInit = init;
init = function () {
  installAchievements();
  achievementInit();
  checkAchievements(true);
  updateAchievementButtons();
};
const achievementMenu = refreshMenuStats;
refreshMenuStats = function () {
  achievementMenu();
  checkAchievements(true);
  updateAchievementButtons();
};
const achievementReset = resetEverything;
resetEverything = function () {
  achievementQueue.length = 0;
  achievementClock = achievementToastClock = 0;
  closeAchievements();
  achievementReset();
  updateAchievementButtons();
};
const achievementHurt = hurtPlayer;
hurtPlayer = function (...args) {
  const p = G.player,
    before = p?.hp,
    hitCd = p?.hitCd,
    valid = p && p.hitCd <= 0 && p.dashT <= 0 && G.state === 'playing' && !G.dead;
  const out = achievementHurt(...args);
  if (p && valid && (p.hp < before || p.hitCd > hitCd) && G.run) {
    const track = G.run.achievementTrack || (G.run.achievementTrack = {});
    track.floorHits = (track.floorHits || 0) + 1;
  }
  return out;
};
const achievementSetupFloor = setupFloor;
setupFloor = function (f) {
  const out = achievementSetupFloor(f);
  if (G.run) {
    G.run.achievementTrack = G.run.achievementTrack || {};
    G.run.achievementTrack.floorHits = 0;
  }
  checkAchievements();
  return out;
};
const achievementDamage = damageEnemy;
damageEnemy = function (e, amount, angle, crit, kb, kind = 'shot') {
  const alive = e && !e.dead,
    out = achievementDamage(e, amount, angle, crit, kb, kind);
  if (alive && e.dead && !e.isBoss && !e.mechanism && /melee|flare/i.test(kind))
    achievementAdd('flareKills');
  return out;
};
const achievementKillBoss = killBoss;
killBoss = function (b) {
  const other =
      b?.bossKey === 'regents' &&
      G.enemies.some((e) => e !== b && !e.dead && e.bossKey === 'regents'),
    key = b?.warden ? 'warden' : b?.matriarch ? 'matriarch' : b?.bossKey;
  const out = achievementKillBoss(b);
  if (!other && GUARDIAN_ROSTER.some((g) => g.key === key)) {
    achievementRemember('guardians', key);
    if (
      !(
        G.run?.achievementTrack?.floorHits ??
        G.run?.archiveGuardianHits ??
        G.run?.guardianMode?.hits ??
        0
      )
    )
      achievementAdd('cleanGuardian');
  }
  checkAchievements();
  return out;
};
const achievementRoomTick = expansionRoomTick;
expansionRoomTick = function (dt) {
  const before = expansionState(),
    room = before?.roomIndex,
    fighting = before?.roomCombat,
    hit = before?.roomHit;
  achievementRoomTick(dt);
  if (fighting && !hit && room === before?.roomIndex && !before.roomCombat && room >= 0) {
    const track = G.run.achievementTrack || (G.run.achievementTrack = {});
    track.cleanRooms = track.cleanRooms || {};
    const id = G.floor + ':' + room;
    if (!track.cleanRooms[id]) {
      track.cleanRooms[id] = true;
      achievementAdd('cleanRooms');
    }
  }
};
const achievementRevealSecret = revealSecret;
revealSecret = function (s = currentSecret()) {
  const discovered = s?.discovered,
    out = achievementRevealSecret(s);
  if (DS_DEMO && !discovered && s?.discovered) {
    achievementAdd('secrets');
    checkAchievements();
  }
  return out;
};
const achievementShop = buySecretItem;
buySecretItem = function (id) {
  const s = currentSecret(),
    before = s?.purchased?.length || 0,
    out = achievementShop(id);
  if (DS_DEMO && (s?.purchased?.length || 0) > before) {
    achievementAdd('shopBuys');
    checkAchievements();
  }
  return out;
};
const achievementRush = finishBossRush;
finishBossRush = function () {
  const out = achievementRush();
  if (G.run?.guardianMode?.secretDefeated) achievementAdd('lastGuest');
  checkAchievements();
  return out;
};
const achievementSnapshot = snapshotRun;
snapshotRun = function () {
  checkAchievements();
  return achievementSnapshot();
};
const achievementChooseCard = chooseCard;
chooseCard = function (i) {
  const out = achievementChooseCard(i);
  checkAchievements();
  return out;
};
const achievementPin = starstitchPin;
starstitchPin = function (...args) {
  const out = achievementPin(...args);
  achievementMax('stitchPins', G.run?.blessingExpansion?.pins?.length || 0);
  return out;
};
const achievementTick = hollowTick;
hollowTick = function (dt) {
  achievementTick(dt);
  achievementClock -= dt;
  achievementToastClock -= dt;
  if (achievementClock <= 0) {
    achievementClock = 1;
    checkAchievements();
    showCompletionIfReady();
    if (
      T('achievements')?.classList.contains('open') &&
      achievementRendered !== achievementRevision
    )
      renderAchievements();
  }
  if (
    achievementToastClock <= 0 &&
    achievementQueue.length &&
    !document.hidden &&
    G.state !== 'menu' &&
    !anyBlockingOverlay() &&
    G.state !== 'dialogue'
  ) {
    const a = ACHIEVEMENT_BY_ID[achievementQueue.shift()];
    toast('ACHIEVEMENT UNLOCKED', a.name);
    achievementToastClock = 5;
  }
};

const achievementEsc = onEscKey;
onEscKey = function () {
  if (completionOverlay) return;
  if (T('achievements')?.classList.contains('open')) {
    closeAchievements();
    return;
  }
  return achievementEsc();
};
