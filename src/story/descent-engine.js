'use strict';
const DS_DEMO = window.DS_DEMO === true;
const descentEndingWalk = { x: 318, y: 281 };
const CHAPTER_RESIDENT_RANGE = 82;
let descentClock = 0;

function cleanDescentData(raw) {
  const out = {
    version: 2,
    chapters: {},
    residents: {},
    endingSeen: raw?.endingSeen === true,
    legacyCredit: clamp(Math.floor(Number(raw?.legacyCredit) || 0), 0, 50),
  };
  for (const chapter of DESCENT_CHAPTERS) {
    const record = raw?.chapters?.[chapter.id];
    out.chapters[chapter.id] = {
      cleared: record?.cleared === true || record?.main === true,
      talked: record?.talked === true || record?.met === true || record?.help === true,
    };
  }
  for (const id of ['oren', 'nell', 'mara']) out.residents[id] = raw?.residents?.[id] === true;
  return out;
}

function descentData() {
  const s = storyData();
  if (s.descent?.version !== 2) s.descent = cleanDescentData(s.descent);
  return s.descent;
}

function descentChapter(floor = G.floor) {
  return DESCENT_CHAPTERS.find((chapter) => floor >= chapter.from && floor <= chapter.to);
}

function inStoryDescent() {
  return G.run && !G.run.infinite && !isGuardianMode() && !isHearthTrial();
}

function installChapterResident() {
  const world = G.world;
  if (!world || !inStoryDescent()) return;
  prepareEchoSanctuaries();
  const chapter = descentChapter(),
    room = world.rooms[0],
    scene = 'ds-' + chapter?.id + '-intro';
  if (!room || chapter?.mainFloor !== G.floor || !HOLLOW_SCENES[scene]) return;

  const cx = (room.cx + 0.5) * TILE,
    cy = (room.cy + 0.5) * TILE,
    fixtures = [
      ...(world.torches || []),
      ...(world.fixtures || []),
      ...(world.lateFixtures || []),
      ...(world.props || []),
    ],
    spots = [
      [2, 1],
      [-2, 1],
      [2, 0],
      [-2, 0],
      [0, 2],
      [1, 1],
      [-1, 1],
      [1, 0],
      [-1, 0],
    ];
  for (const [dx, dy] of spots) {
    const x = cx + dx * TILE,
      y = cy + dy * TILE,
      overlapsFixture = fixtures.some((fixture) => d2(x, y - 24, fixture.x, fixture.y) < 35 ** 2);
    if (
      overlapsFixture ||
      !roomHasPoint(room, x, y - 48, 10) ||
      !roomHasPoint(room, x, y, 22) ||
      !los(world, cx, cy, x, y)
    )
      continue;
    world.chapterResident = { npc: chapter.npc, scene, x, y };
    return;
  }
}

function nearestChapterResident() {
  const resident = G.world?.chapterResident,
    player = G.player;
  if (!resident || !player || G.dead || G.bossActive) return null;
  return d2(player.x, player.y, resident.x, resident.y - 18) < CHAPTER_RESIDENT_RANGE ** 2 &&
    los(G.world, player.x, player.y, resident.x, resident.y)
    ? resident
    : null;
}

function descentRegisterScenes() {
  installDescentDialogueCopy();
  for (const chapter of DESCENT_CHAPTERS) {
    if (chapter.id === 'gate' || !chapter.intro?.length) continue;
    HOLLOW_SCENES['ds-' + chapter.id + '-intro'] = {
      title: chapter.title,
      where: chapter.title,
      lines: chapter.intro,
    };
  }
}

function descentGuardianComplete() {
  const chapter = descentChapter();
  if (!chapter || !inStoryDescent()) return;
  const progress = descentData();
  progress.chapters[chapter.id].cleared = true;
  if (chapter.id === 'gate') progress.residents.mara = true;
}

function migrateRetiredResidentStations(checkpoint) {
  const world = checkpoint?.world;
  if (!world || !checkpoint.run) return;
  const scene = checkpoint.dialogue?.id;
  if (
    (Array.isArray(world.descentEvents) && /^ds-/.test(scene)) ||
    /^ds-(?:gate-intro|[a-z]+-(?:after|optional|helped))$/.test(scene)
  )
    checkpoint.dialogue = null;
  if (Array.isArray(world.torches)) world.torches = world.torches.filter((item) => !item?.descent);
  if (Array.isArray(world.props)) world.props = world.props.filter((item) => !item?.descent);
  delete world.descentEvents;
  delete world.descentReserved;
  delete world.descentEventSlots;
  delete checkpoint.run.residentStops;
}

const descentCheckpoint = validateCheckpoint;
validateCheckpoint = function (raw) {
  migrateRetiredResidentStations(raw);
  return descentCheckpoint(raw);
};

descentRegisterScenes();
for (const id of Object.keys(HOLLOW_SCENES))
  if (/^(echo|trace)\d+$/.test(id)) delete HOLLOW_SCENES[id];

const descentOldValidate = validateSave;
validateSave = function (raw) {
  const clean = descentOldValidate(raw);
  clean.story = clean.story || { seen: {}, choices: {} };
  const data = cleanDescentData(raw?.story?.descent);
  data.legacyCredit = Math.max(
    data.legacyCredit,
    Object.values(raw?.story?.archive?.echoes || {}).filter((echo) => echo?.completed).length
  );
  clean.story.descent = data;
  return clean;
};

const descentOldSetup = setupFloor;
setupFloor = function (floor) {
  const out = descentOldSetup(floor);
  installChapterResident();
  return out;
};

const descentOldResume = resumeRun;
resumeRun = function () {
  migrateRetiredResidentStations(save.resume);
  const out = descentOldResume();
  installChapterResident();
  return out;
};

const descentOldFinish = finishDialogue;
finishDialogue = function () {
  const id = dialogue?.id,
    replay = dialogue?.replay;
  descentOldFinish();
  if (replay || !inStoryDescent()) return;
  if (GUARDIAN_SCENES.has(id) && id?.endsWith('After')) {
    descentGuardianComplete();
    saveNow('story-guardian');
  } else if (id === 'walks' || id?.startsWith('ds-')) {
    const chapter = descentChapter();
    if (
      chapter &&
      (id === 'walks' ? chapter.id === 'gate' : id === 'ds-' + chapter.id + '-intro')
    ) {
      descentData().chapters[chapter.id].talked = true;
      saveNow('story-conversation');
    }
  }
  if (id?.startsWith('ds-') && !dialogue && G.state === 'playing' && G.pendingLevels > 0)
    triggerLevelup();
};

const descentOldBefore = hollowBeforeUpdate;
hollowBeforeUpdate = function (dt) {
  if (interactQueued && G.state === 'playing' && !anyBlockingOverlay()) {
    const resident = nearestChapterResident();
    if (resident) {
      interactQueued = false;
      if (beginDialogue(resident.scene, Boolean(storyData().seen[resident.scene]), 0, 'playing'))
        return true;
    }
  }
  return descentOldBefore(dt);
};

const descentOldTick = hollowTick;
hollowTick = function (dt) {
  descentClock += Math.min(dt, 0.05);
  if (G.state === 'ending' && G.run?.endingStep >= 6) {
    const x =
        (keyboardActionDown('right') ? 1 : 0) -
        (keyboardActionDown('left') ? 1 : 0) +
        (controllerInput?.moveX || 0),
      y =
        (keyboardActionDown('down') ? 1 : 0) -
        (keyboardActionDown('up') ? 1 : 0) +
        (controllerInput?.moveY || 0),
      m = Math.max(1, Math.hypot(x, y));
    descentEndingWalk.x = clamp(descentEndingWalk.x + (x / m) * 55 * dt, 255, 385);
    descentEndingWalk.y = clamp(descentEndingWalk.y + (y / m) * 55 * dt, 235, 317);
  }
  return descentOldTick(dt);
};

const descentOldDrawProps = drawProps;
drawProps = function (ctx) {
  descentOldDrawProps(ctx);
  const resident = G.world?.chapterResident;
  if (!resident) return;
  const { x, y } = resident;
  if (x < G.cam.x - 55 || x > G.cam.x + G.w + 55 || y < G.cam.y - 65 || y > G.cam.y + G.h + 65)
    return;
  drawDescentResident(
    ctx,
    resident,
    descentClock,
    dialogue?.id === resident.scene ? 'talk' : 'idle'
  );
};

const descentOldHUD = updateHUD;
updateHUD = function (dt) {
  descentOldHUD(dt);
  if (G.state !== 'playing') return;
  const resident = nearestChapterResident();
  if (!resident) return;
  T('promptTxt').textContent = 'TALK TO ' + resident.npc.toUpperCase();
  T('prompt').classList.add('on');
};

const descentOldPortrait = drawPortrait;
drawPortrait = function () {
  if (!dialogue) return;
  const cv = T('speakerPortrait'),
    speaker = dialogue.lines[dialogue.index]?.speaker;
  if (
    typeof drawDescentPortrait === 'function' &&
    drawDescentPortrait(cv.getContext('2d'), speaker, portraitClock)
  )
    return;
  return descentOldPortrait();
};
const descentOldLine = renderDialogueLine;
renderDialogueLine = function () {
  descentOldLine();
  if (dialogue) {
    const speaker = dialogue.lines[dialogue.index].speaker,
      tag = {
        You: 'THE EMBER',
        Oren: 'MAINTENANCE',
        Nell: 'GARDENS',
        'The Star Warden': 'MARA',
        'The Ember Colossus': 'FOUNDRY',
        'The Glass Astronomer': 'OBSERVATORY',
        'The Pale Scribe': 'ARCHIVE',
        'The First Regent': 'FIRST REGENT',
        'The Second Regent': 'SECOND REGENT',
        'The Void Seraph': 'BELFRY',
        'The Obsidian Tyrant': 'CITADEL',
        'The First Keeper': 'CONTROL ROOM',
      }[speaker];
    if (tag) T('speakerTag').textContent = tag;
  }
};
const descentOldHearth = drawHearthRoom;
drawHearthRoom = function (ctx, t) {
  descentOldHearth(ctx, t);
  if (typeof drawHearthResidents === 'function') drawHearthResidents(ctx, t);
};
if (!DS_DEMO) {
  ENDING_SCENES.splice(0, ENDING_SCENES.length, ...DESCENT_ENDING_LINES);
  const oldBegin = beginEnding;
  beginEnding = function () {
    if (
      G.run &&
      !G.dead &&
      !G.run.infinite &&
      !isGuardianMode() &&
      !isHearthTrial() &&
      G.floor === 50 &&
      !G.run.campaignComplete &&
      !storyData().seen.keeperAfter
    ) {
      collectGuardianRewards();
      if (G.pendingLevels > 0) return oldBegin();
      if (!dialogue) beginDialogue('keeperAfter', false, 0, 'playing');
      return;
    }
    descentGuardianComplete();
    return oldBegin();
  };
  const oldEndingText = updateEndingText;
  const endingImages = [
    'The Ember and Wick reach the release in the Keeper’s control room.',
    'The power comes back on across the archive.',
    'The maintenance frames wake and their lights move out into the room.',
    'A lift carries people up through the archive.',
    'Nell and Oren welcome the arrivals into the Hearth.',
    'The Star Warden waits beside the open gate.',
    'The Ember and Wick step out into the daylight.',
    'The Ember and Wick wait in the sunlight.',
  ];
  const endingMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let endingDissolve;
  updateEndingText = function () {
    oldEndingText();
    if (!G.run) return;
    const step = G.run.endingStep,
      done = step >= ENDING_SCENES.length,
      stage = T('finale'),
      canvas = T('endingCanvas');

    stage.toggleAttribute('data-ending-complete', done);
    stage.dataset.endingPalette =
      step < 1 ? 'release' : step < 4 ? 'supply' : step < 6 ? 'hearth' : 'dawn';
    stage.style.setProperty(
      '--ending-progress',
      Math.min((step + 1) / ENDING_SCENES.length, 1) * 100 + '%'
    );
    T('endingProgress').textContent = done
      ? 'CAMPAIGN COMPLETE'
      : 'SCENE ' + (step + 1) + ' / ' + ENDING_SCENES.length;
    T('endingSpeaker').hidden = done;
    canvas.setAttribute('aria-label', endingImages[Math.min(step, endingImages.length - 1)]);

    T('endingNext').textContent =
      step === 0
        ? 'OPEN THE RELEASE'
        : step === ENDING_SCENES.length - 1
          ? 'FINISH THE DESCENT'
          : 'CONTINUE';

    endingDissolve?.cancel();
    if (!save.motion && !endingMotion?.matches && canvas.animate) {
      drawEnding();
      endingDissolve = canvas.animate([{ opacity: 0.13 }, { opacity: 1 }], {
        duration: step === 0 || step === 6 ? 560 : 360,
        easing: 'ease-out',
      });
    }

    if (done) {
      T('endingFinish').focus();
      descentData().endingSeen = true;
      saveNow('story-ending');
    }
  };
  drawEnding = function () {
    const cv = T('endingCanvas');
    if (typeof drawDescentEnding === 'function')
      drawDescentEnding(
        cv.getContext('2d'),
        G.run?.endingStep || 0,
        save.motion || endingMotion?.matches ? 4 : endingClock,
        descentEndingWalk
      );
  };
}
const descentOldAchievementSync = achievementSync;
achievementSync = function () {
  descentOldAchievementSync();
  const progress = descentData(),
    count = Object.values(progress.chapters).filter(
      (chapter) => chapter.cleared || chapter.talked
    ).length;
  achievementMax('echoes', Math.max(count, progress.legacyCredit));
};

const descentOldInit = init;
init = function () {
  document.body.classList.add('descent-story');
  const canvas = T('endingCanvas');
  canvas.width = 640;
  canvas.height = 360;
  const out = descentOldInit();
  if (save.campaignMedal) descentData().endingSeen = true;
  else descentData();
  return out;
};
