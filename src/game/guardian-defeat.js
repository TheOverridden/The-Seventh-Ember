const guardianFalls = new WeakMap();
const fallenGuardians = new WeakSet();
const guardianFallCuts = {
  warden: [
    2.55,
    [
      [0.46, 'fallLatch'],
      [0.55, 'fallIron'],
    ],
  ],
  matriarch: [
    3.25,
    [
      [0.18, 'fallRoots'],
      [0.7, 'fallBloom'],
      [0.87, 'fallBloom'],
    ],
  ],
  bellkeeper: [
    2.9,
    [
      [0.33, 'fallWater'],
      [0.73, 'fallDistantBell'],
    ],
  ],
  colossus: [
    2.4,
    [
      [0.12, 'fallSteam'],
      [0.58, 'fallLatch'],
      [0.73, 'fallFurnace'],
    ],
  ],
  astronomer: [
    2.75,
    [
      [0.44, 'fallConstellation'],
      [0.74, 'fallConstellation'],
    ],
  ],
  scribe: [
    3.05,
    [
      [0.28, 'fallPaper'],
      [0.59, 'fallQuill'],
      [0.83, 'fallLatch'],
    ],
  ],
  regents: [
    2.3,
    [
      [0.25, 'regentBell'],
      [0.43, 'regentBell'],
      [0.58, 'regentBell'],
    ],
  ],
  seraph: [
    2.8,
    [
      [0.27, 'fallChoir'],
      [0.65, 'fallGust'],
    ],
  ],
  tyrant: [
    2.2,
    [
      [0.19, 'fallIron'],
      [0.38, 'fallStone'],
      [0.59, 'fallStone'],
      [0.79, 'fallStone'],
    ],
  ],
  keeper: [
    3.6,
    [
      [0.19, 'fallLatch'],
      [0.45, 'fallLatch'],
      [0.77, 'fallConstellation'],
    ],
  ],
  uncounted: [
    2.45,
    [
      [0.32, 'fallGust'],
      [0.9, 'fallLatch'],
    ],
  ],
  trialGuardian: [
    2.6,
    [
      [0.48, 'fallForge'],
      [0.64, 'fallForge'],
      [0.77, 'fallForge'],
    ],
  ],
};
const bladeRegentCut = [
  2.12,
  [
    [0.27, 'fallGust'],
    [0.72, 'fallPaper'],
  ],
];

const archiveFallCues = [
  [0.3, 'archiveStencil'],
  [0.56, 'fallQuill'],
  [0.87, 'archiveImprint'],
];

function clearGuardianFightEffects() {
  G.bullets = [];
  G.ebul = [];
  G.parts = [];
  G.texts = [];
  G.run.cardFields = [];
  if (G.run.guardianFX) G.run.guardianFX = [];
  const combos = blessingComboState();
  if (combos) {
    combos.fields = [];
    combos.effects = [];
  }
  const expansion = G.run.blessingExpansion;
  if (expansion) {
    for (const key of ['pins', 'mines', 'lines', 'echoShots', 'echoFlares', 'bankStars', 'livingStars', 'suns', 'returnShots'])
      expansion[key] = [];
  }
  COMBAT_FEEL.impacts = [];
  COMBAT_FEEL.deaths = [];
  COMBAT_POLISH.debris = [];
  COMBAT_FINALE.finishers = [];
}

function finishGuardianWipe() {
  const fade = T('fade');
  fade.style.opacity = '0';
  setTimeout(() => {
    if (fade.style.opacity === '0') fade.classList.remove('guardian-wipe');
  }, 350);
}

function passGuardianPortal(leave) {
  const run = G.run;
  const world = G.world;
  const fade = T('fade');
  if (G.descending) return;
  clearInput();
  G.descending = true;
  fade.classList.add('guardian-wipe');
  fade.style.opacity = '1';
  sfx('portal');
  setTimeout(() => {
    if (G.run === run && G.world === world && G.state === 'playing') {
      G.descending = false;
      if (leave() === false) return;
    } else if (G.run === run) G.descending = false;
    finishGuardianWipe();
  }, save.motion ? 85 : 310);
}

function recordGuardianFall(b) {
  const id = b.warden ? 'warden' : b.matriarch ? 'matriarch' : b.bossKey || b.type;
  if (!Object.hasOwn(guardianFallCuts, id) || !G.world) return;
  const [duration, cues] =
    id === 'regents' && b.twinRole === 'blade' ? bladeRegentCut : guardianFallCuts[id];
  const trialArchive = isHearthTrial() && !!hearthTrial.archiveDifficulty;
  const archive = G.run?.mode === 'practice' || trialArchive;
  const total = duration + (archive ? 1.04 : 0);
  if (archive && !trialArchive) countGuardianContact(G.run.guardianMode);
  let scene = guardianFalls.get(G.world);
  if (!scene) {
    scene = { falls: [], exit: null, lines: null };
    guardianFalls.set(G.world, scene);
  }
  const fall = {
    id,
    x: b.x,
    y: b.y,
    size: b.r,
    boss: b,
    floor: G.floor,
    time: G.tAll,
    portraitX: archive && G.world.archiveArena
      ? (G.world.exit.cx + 0.5 + (b.twinRole ? (b.twinRole === 'blade' ? -3.4 : 3.4) : 0)) * TILE
      : b.x,
    portraitY: archive && G.world.archiveArena ? (G.world.exit.y + 1.45) * TILE : b.y,
    elapsed: 0,
    archive,
    hitless: false,
    guardian: trialArchive ? ARCHIVE_RESERVES[0] : archive ? archiveGuardians()[G.run.guardianMode.index] : null,
    bodyDuration: duration,
    duration: total,
    cues: archive
      ? [
          ...cues.map(([time, sound]) => [(time * duration) / total, sound]),
          ...archiveFallCues.map(([time, sound]) => [(duration + 1.04 * time) / total, sound]),
        ]
      : cues,
    exitAngle: G.portal ? Math.atan2(G.portal.y - b.y, G.portal.x - b.x) : 0,
  };
  captureGuardianDeathEarly(fall);
  if (typeof captureGuardianDeathMiddle === 'function') captureGuardianDeathMiddle(fall);
  if (b.crucible) {
    const step = save.motion ? 0 : b.crucible.step;
    fall.cruciblePose = hearthGuardianPose(
      b,
      step,
      hearthGuardianExposed(b),
      Math.sin(step * 3.2) * 2
    );
  }
  scene.falls.push(fall);
  const other = id === 'regents' && G.enemies.some((e) => e !== b && !e.dead && e.bossKey === id);
  if (other) {
    G.ebul = G.ebul.filter((shot) => shot.ownerUid !== b.uid);
    G.world.lateHazards = G.world.lateHazards.filter((hazard) => hazard.ownerUid !== b.uid);
    return;
  }
  scene.last = fall;
  clearGuardianFightEffects();
  scene.scrubAfterHit = true;
  if (archive && (trialArchive ? hearthTrial.hits : G.run.guardianMode.hits) === 0) {
    for (const record of scene.falls) {
      record.hitless = true;
      delete record.remains;
      quietGuardianFrames.delete(record);
    }
  }
  if (G.portal) G.portal.active = false;
  G.ebul.length = 0;
  if (G.world.lateHazards)
    G.world.lateHazards = G.world.lateHazards.filter(
      (h) => !h.boss && !h.ownerUid && !h.midGuardianHazard
    );
  if (!isGuardianMode() && !isHearthTrial()) {
    G.run.guardianClearedFloor = G.floor;
    if (G.floor <= 50 && !G.run.infinite) grantGuardianPower(id);
    descentGuardianComplete();
    const farewell = id + 'After';
    if (
      !G.run.infinite &&
      id !== 'keeper' &&
      HOLLOW_SCENES[farewell] &&
      !storyData().seen[farewell]
    ) {
      scene.farewell = farewell;
      scene.lines = storyLines(farewell);
      scene.lineIndex = -1;
      scene.lineTime = 0;
    }
  }
}

function guardianExitAction() {
  return guardianFalls.get(G.world)?.exit;
}

function onGuardianExit(label, leave) {
  const scene = guardianFalls.get(G.world);
  if (!scene?.last) return leave();
  scene.exit = { label, leave };
}

function guardianPortalLabel() {
  const action = guardianExitAction();
  if (action) return action.label;
  if (G.floor === 50 && !G.run?.infinite) return 'OPEN THE RELEASE';
  if (DS_DEMO && G.floor === 10) return 'LEAVE THE GARDENS';
  return 'DESCEND TO FLOOR ' + (G.floor + 1);
}

function guardianDraftDeferred() {
  return G.run?.guardianClearedFloor === G.floor && G.run.guardianPortalChosen !== G.floor;
}

function claimGuardianPortalBlessings() {
  if (!G.pendingLevels || G.run?.guardianClearedFloor !== G.floor) return false;
  G.run.guardianPortalChosen = G.floor;
  triggerLevelup();
  saveNow('guardian-blessings');
  return true;
}

function tickGuardianDeaths(dt) {
  const scene = guardianFalls.get(G.world);
  const subtitle = T('guardianFarewell');
  if (!scene || G.dead || G.descending) {
    if (subtitle && !subtitle.hidden) subtitle.hidden = true;
    return;
  }
  if (scene.scrubAfterHit) {
    clearGuardianFightEffects();
    scene.scrubAfterHit = false;
  }
  for (const fall of scene.falls) {
    if (fall.elapsed >= fall.duration) continue;
    const previous = fall.elapsed / fall.duration;
    fall.elapsed = Math.min(fall.duration, fall.elapsed + dt);
    const current = fall.elapsed / fall.duration;
    for (const [at, sound] of fall.cues) if (previous < at && current >= at) sfx(sound);
  }
  if (!scene.last || scene.last.elapsed < scene.last.duration) return;
  if (!scene.opened) {
    scene.opened = true;
    if (G.portal) {
      G.portal.active = true;
      sfx(scene.last.hitless ? 'fallConstellation' : 'portal');
    }
    if (!isGuardianMode() && !isHearthTrial()) saveNow('guardian-portal');
  }
  if (!scene.lines || !subtitle) return;
  const distance = d2(scene.last.x, scene.last.y, G.player.x, G.player.y);
  if (distance > 550 * 550 || scene.lineIndex >= scene.lines.length) {
    subtitle.hidden = true;
    return;
  }
  scene.lineTime -= dt;
  if (scene.lineTime <= 0) {
    const line = scene.lines[++scene.lineIndex];
    if (!line) {
      subtitle.hidden = true;
      storyData().seen[scene.farewell] = true;
      saveNow('guardian-farewell');
      return;
    }
    subtitle.firstElementChild.textContent = line.speaker;
    subtitle.lastElementChild.textContent = line.text;
    scene.lineTime = Math.max(2.8, 1.05 + line.text.length / 17);
  }
  subtitle.hidden = false;
}

function drawGuardianDeaths(ctx) {
  const scene = guardianFalls.get(G.world);
  if (!scene) return;
  for (const fall of scene.falls) {
    if (!combatVisualVisible(fall.x, fall.y, 260) && !combatVisualVisible(fall.portraitX, fall.portraitY, 210)) continue;
    if (fall.elapsed >= fall.duration) {
      if (fall.id === 'uncounted' && !fall.archive) continue;
      if (!fall.remains) {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 408;
        const ink = canvas.getContext('2d');
        ink.translate(204, 204);
        const plate = fall.archive ? { ...fall, x: fall.portraitX, y: fall.portraitY } : fall;
        drawAnimatedGuardianFallFrame(ink, plate, 1);
        fall.remains = canvas;
      }
      const x = fall.archive ? fall.portraitX : fall.x;
      const y = fall.archive ? fall.portraitY : fall.y;
      ctx.drawImage(fall.remains, Math.round(x) - 204, Math.round(y) - 204);
      continue;
    }
    ctx.save();
    ctx.translate(Math.round(fall.x), Math.round(fall.y));
    drawGuardianFallFrame(ctx, fall, fall.elapsed / fall.duration);
    ctx.restore();
  }
}
function drawGuardianFallFrame(ctx, fall, t) {
  if (save.motion) return drawQuietGuardianFall(ctx, fall, t, drawAnimatedGuardianFallFrame);
  return drawAnimatedGuardianFallFrame(ctx, fall, t);
}

function drawAnimatedGuardianFallFrame(ctx, fall, t) {
  if (fall.archive) return drawArchiveGuardianFall(ctx, fall, t, drawGuardianBodyFall);
  return drawGuardianBodyFall(ctx, fall, t);
}

function drawGuardianBodyFall(ctx, fall, t) {
  ctx.imageSmoothingEnabled = false;
  if (
    !drawGuardianDeathEarly(ctx, fall, t) &&
    !(typeof drawGuardianDeathMiddle === 'function' && drawGuardianDeathMiddle(ctx, fall, t)) &&
    typeof drawGuardianDeathCrown === 'function'
  )
    drawGuardianDeathCrown(ctx, fall, t);
  drawGuardianAftermath(ctx, fall, t);
}

const resolveFallenGuardian = killBoss;
killBoss = function (b) {
  if (isHearthTrial()) return resolveFallenGuardian(b);
  if (fallenGuardians.has(b)) return;
  fallenGuardians.add(b);
  recordGuardianFall(b);
  const out = resolveFallenGuardian(b);
  if (guardianFalls.get(G.world)?.last?.boss === b && !isGuardianMode()) {
    if (G.portal) G.portal.active = false;
    saveNow('guardian-defeated');
  }
  return out;
};

const enterGuardianPortal = descend;
descend = function () {
  const scene = guardianFalls.get(G.world);
  if (scene?.last) {
    if (!scene.opened || !G.portal?.active || G.state !== 'playing' || G.dead) return;
    if (scene.exit) {
      if (G.descending) return;
      const action = scene.exit;
      scene.exit = null;
      G.portal.active = false;
      guardianFalls.delete(G.world);
      return passGuardianPortal(action.leave);
    }
  }
  if (G.state === 'playing' && claimGuardianPortalBlessings()) return;
  return enterGuardianPortal();
};

function restoreGuardianPortal(r) {
  if (!r || r.bossUid || !r.portal || !r.run || r.run.mode || !bossFloorAt(r.floor)) return;
  if (r.run.guardianClearedFloor !== r.floor && !r.world?.wardCleared && !r.world?.lateCleared)
    return;
  r.run.guardianClearedFloor = r.floor;
  r.portal.active = !r.ending;
  if (r.chapter) delete r.chapter;
  const scene = r.dialogue?.id;
  if (scene && GUARDIAN_SCENES.has(scene) && scene.endsWith('After') && scene !== 'keeperAfter')
    r.dialogue = null;
}
const restoreAfterGuardian = resumeRun;
resumeRun = function () {
  restoreGuardianPortal(save.resume);
  return restoreAfterGuardian();
};
