document.documentElement.dataset.saveSystem = 'loading';
const SAVE_SCHEMA = 3;
const PROGRESSION_RESET_MARKER = 'the_seventh_ember_progression_reset_20260914';
const LEGACY_SAVE_KEY = ['void', 'fall_save_v1'].join('');
const LEGACY_RESET_MARKER = ['void', 'fall_progression_reset_20260914'].join('');
const SAVE_SLOT_KEYS = [SAVE_KEY + '_slot_a', SAVE_KEY + '_slot_b'];
const SAVE_EMERGENCY_KEY = SAVE_KEY + '_emergency';
const SAVE_MANIFEST_KEY = SAVE_KEY + '_manifest';
const SAVE_PRIMARY_META_KEY = SAVE_KEY + '_primary_meta';
const SAVE_WRITER =
  (globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2)) + ':' + Date.now();
let saveRevision = 0;
let saveLastHash = '';
let saveLastTime = 0;
let saveRemoteRevision = 0;
let saveRecovered = false;
let saveObservedManifest = '';
let saveConflicted = false;
let saveStorageUnavailable = false;
let saveManifestUnavailable = false;
let progressionMigration = { status: 'unknown', applied: false, removed: 0 };

function withoutRetiredRunData(raw) {
  if (!raw || typeof raw !== 'object') return raw;
  const clean = { ...raw };
  delete clean.lastRunRecap;
  if (raw.resume?.run) {
    clean.resume = { ...raw.resume, run: { ...raw.resume.run } };
    delete clean.resume.run.recapGuardians;
  }
  return clean;
}
const retiredRunValidateSave = validateSave;
validateSave = function (raw) {
  return retiredRunValidateSave(withoutRetiredRunData(raw));
};
const retiredRunValidateCheckpoint = validateCheckpoint;
validateCheckpoint = function (raw) {
  const clean = retiredRunValidateCheckpoint(raw);
  delete clean.run.recapGuardians;
  return clean;
};
function migrateRetiredRunData() {
  let changed = 0;
  for (const [key, source] of [
    [SAVE_KEY, 'primary'],
    [SAVE_EMERGENCY_KEY, 'emergency'],
    ...SAVE_SLOT_KEYS.map((key, i) => [key, 'slot-' + i]),
  ]) {
    try {
      const text = readSaveValue(key);
      if (!text) continue;
      const raw = JSON.parse(text),
        envelope = raw?.schema === SAVE_SCHEMA && raw.payload,
        payload = envelope ? raw.payload : raw;
      if (
        !payload ||
        (!Object.hasOwn(payload, 'lastRunRecap') &&
          !Object.hasOwn(payload.resume?.run || {}, 'recapGuardians')) ||
        !parseSaveEnvelope(text, source)
      )
        continue;
      const clean = withoutRetiredRunData(payload),
        body = JSON.stringify(clean),
        packed = envelope
          ? JSON.stringify({ ...raw, payload: clean, checksum: saveHash(body) })
          : body;
      if (readSaveValue(key) !== text || !verifiedSet(key, packed)) continue;
      if (source === 'primary' && !envelope) {
        const metadata = JSON.parse(readSaveValue(SAVE_PRIMARY_META_KEY) || 'null');
        if (metadata?.checksum === saveHash(JSON.stringify(payload)))
          verifiedSet(
            SAVE_PRIMARY_META_KEY,
            JSON.stringify({ ...metadata, checksum: saveHash(body) })
          );
      }
      changed++;
    } catch (_) {}
  }
  return changed;
}

function readSaveValue(key) {
  try {
    return localStorage.getItem(key);
  } catch (_) {
    saveStorageUnavailable = true;
    return null;
  }
}

function manifestIdentity(manifest) {
  if (!manifest) return '';
  return [manifest.writer, manifest.seq, manifest.savedAt, manifest.active].join(':');
}

function blockStaleSave(message) {
  saveConflicted = true;
  if (typeof wickGuideStop === 'function') wickGuideStop();
  if (G.state === 'playing') pauseGame(true);
  storageMessage = message;
  syncSaveStatus();
  if (!T('saveConflict')) {
    const overlay = document.createElement('div');
    overlay.id = 'saveConflict';
    overlay.className = 'ov open';
    overlay.style.zIndex = '10000';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'saveConflictTitle');
    overlay.setAttribute('aria-describedby', 'saveConflictText');
    overlay.innerHTML =
      '<div class="panel"><h2 id="saveConflictTitle">PROGRESS CHANGED</h2>' +
      '<p id="saveConflictText">Another window saved newer progress. Reload this window to use that save before continuing.</p>' +
      '<button id="saveConflictReload" class="btn primary" type="button">RELOAD GAME</button></div>';
    document.body.appendChild(overlay);
    on(T('saveConflictReload'), 'click', () => location.reload());
    clearInput();
    T('saveConflictReload').focus();
  }
  return false;
}

function migrateLegacyStorage() {
  const pairs = [
    [LEGACY_SAVE_KEY, SAVE_KEY],
    [LEGACY_SAVE_KEY + '_slot_a', SAVE_SLOT_KEYS[0]],
    [LEGACY_SAVE_KEY + '_slot_b', SAVE_SLOT_KEYS[1]],
    [LEGACY_SAVE_KEY + '_emergency', SAVE_EMERGENCY_KEY],
    [LEGACY_SAVE_KEY + '_manifest', SAVE_MANIFEST_KEY],
    [LEGACY_SAVE_KEY + '_primary_meta', SAVE_PRIMARY_META_KEY],
    [LEGACY_RESET_MARKER, PROGRESSION_RESET_MARKER],
  ];
  let moved = 0;
  for (const [oldKey, newKey] of pairs) {
    try {
      const oldValue = localStorage.getItem(oldKey);
      if (oldValue === null) continue;
      if (localStorage.getItem(newKey) === null) localStorage.setItem(newKey, oldValue);
      if (localStorage.getItem(newKey) !== null) {
        localStorage.removeItem(oldKey);
        moved++;
      }
    } catch (_) {}
  }
  return moved;
}

function applyProgressionMigration() {
  try {
    const moved = migrateLegacyStorage();
    const recorded = localStorage.getItem(PROGRESSION_RESET_MARKER);
    if (recorded) {
      try {
        progressionMigration = {
          ...progressionMigration,
          ...JSON.parse(recorded),
          applied: moved > 0,
          renamed: moved,
        };
      } catch (_) {
        progressionMigration = {
          status: recorded === 'reset' ? 'reset' : 'fresh',
          applied: false,
          removed: 0,
        };
      }
      return progressionMigration;
    }
    const saveKeys = [
      SAVE_KEY,
      SAVE_PRIMARY_META_KEY,
      SAVE_MANIFEST_KEY,
      SAVE_EMERGENCY_KEY,
      ...SAVE_SLOT_KEYS,
    ];
    const present = saveKeys.filter((key) => readSaveValue(key) !== null);
    const damaged = present.length > 0 && readSaveCandidates().length === 0;
    progressionMigration = {
      status: damaged ? 'damaged' : moved ? 'renamed' : present.length ? 'preserved' : 'fresh',
      applied: moved > 0,
      removed: 0,
      renamed: moved,
      at: Date.now(),
      epoch: SAVE_PROGRESSION_EPOCH,
    };
    localStorage.setItem(PROGRESSION_RESET_MARKER, JSON.stringify(progressionMigration));
  } catch (_) {
    progressionMigration = { status: 'unavailable', applied: false, removed: 0 };
  }
  return progressionMigration;
}

function saveHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ('00000000' + (h >>> 0).toString(16)).slice(-8);
}
function saveEnvelope(payload, seq, reason = 'auto', savedAt = Date.now()) {
  const body = JSON.stringify(payload);
  return {
    schema: SAVE_SCHEMA,
    seq,
    savedAt,
    reason: String(reason).slice(0, 32),
    checksum: saveHash(body),
    payload,
  };
}
function recoverSaveCheckpoints(payload) {
  const clean = validateSave(permanentSaveCopy(payload));
  if (payload.resume) {
    try {
      clean.resume = validateCheckpoint(deepCopy(payload.resume));
    } catch (_) {}
  }
  if (payload.guardianSession) {
    try {
      clean.guardianSession = validateSave({ ...payload, resume: null }).guardianSession;
    } catch (_) {}
  }
  return clean;
}
function parseSaveEnvelope(text, source, priority = 0) {
  if (!text) return null;
  let raw;
  try {
    raw = JSON.parse(text);
  } catch (_) {
    return null;
  }
  let seq = 0,
    savedAt = 0,
    payload = raw,
    verified = false;
  if (raw?.schema === SAVE_SCHEMA && raw.payload && Number.isSafeInteger(raw.seq) && raw.seq >= 0) {
    const body = JSON.stringify(raw.payload);
    if (raw.checksum !== saveHash(body)) return null;
    payload = raw.payload;
    seq = Math.max(0, Math.floor(raw.seq));
    savedAt = Math.max(0, Number(raw.savedAt) || 0);
    verified = true;
  } else if (source === 'primary') {
    try {
      const meta = JSON.parse(localStorage.getItem(SAVE_PRIMARY_META_KEY) || 'null');
      if (meta && meta.checksum === saveHash(JSON.stringify(payload))) {
        seq = Math.max(0, Math.floor(meta.seq) || 0);
        savedAt = Math.max(0, Number(meta.savedAt) || 0);
        verified = true;
      }
    } catch (_) {}
  }
  if (payload?.progressionEpoch !== SAVE_PROGRESSION_EPOCH) return null;
  let clean,
    stripped = false;
  try {
    clean = validateSave(payload);
  } catch (_) {
    try {
      clean = recoverSaveCheckpoints(payload);
      stripped = true;
    } catch (__) {
      return null;
    }
  }
  return {
    source,
    priority,
    seq,
    savedAt,
    payload: clean,
    verified,
    stripped,
    hasRun: !!clean.resume,
    hasGuardian: !!clean.guardianSession,
    recoverRun:
      source === 'emergency' && verified && typeof payload.recoverRun === 'string'
        ? payload.recoverRun
        : null,
  };
}
function readSaveCandidates() {
  const candidates = [];
  for (let i = 0; i < SAVE_SLOT_KEYS.length; i++) {
    const candidate = parseSaveEnvelope(readSaveValue(SAVE_SLOT_KEYS[i]), 'slot-' + i, 40 - i);
    if (candidate) candidates.push(candidate);
  }
  const primary = parseSaveEnvelope(readSaveValue(SAVE_KEY), 'primary', 60);
  const emergency = parseSaveEnvelope(readSaveValue(SAVE_EMERGENCY_KEY), 'emergency', 10);
  if (primary) candidates.push(primary);
  if (emergency) candidates.push(emergency);
  return candidates.sort(
    (a, b) =>
      b.seq - a.seq ||
      b.hasRun + b.hasGuardian - (a.hasRun + a.hasGuardian) ||
      b.savedAt - a.savedAt ||
      b.priority - a.priority
  );
}
function currentManifest() {
  let text;
  saveManifestUnavailable = false;
  try {
    text = localStorage.getItem(SAVE_MANIFEST_KEY);
  } catch (_) {
    saveStorageUnavailable = saveManifestUnavailable = true;
    return null;
  }
  try {
    const manifest = JSON.parse(text || 'null');
    return manifest?.schema === SAVE_SCHEMA &&
      Number.isSafeInteger(manifest.seq) &&
      manifest.seq >= 0
      ? manifest
      : null;
  } catch (_) {
    return null;
  }
}
function verifiedSet(key, value) {
  localStorage.setItem(key, value);
  return localStorage.getItem(key) === value;
}
function permanentSaveCopy(payload) {
  return { ...payload, resume: null, guardianSession: null };
}

function loadSave() {
  saveRevision = saveRemoteRevision = 0;
  saveLastHash = '';
  saveLastTime = 0;
  saveRecovered = saveConflicted = saveStorageUnavailable = false;
  applyProgressionMigration();
  migrateRetiredRunData();
  const manifest = currentManifest();
  saveObservedManifest = manifestIdentity(manifest);
  const candidates = readSaveCandidates();
  if (!candidates.length) {
    const hadSave = [SAVE_KEY, SAVE_EMERGENCY_KEY, ...SAVE_SLOT_KEYS].some(
      (key) => readSaveValue(key) !== null
    );
    save = DEF_SAVE();
    storageMessage = saveStorageUnavailable
      ? 'Saved progress is unavailable in this browser. Export a backup before leaving.'
      : hadSave
        ? 'The save was damaged and no recovery copy was available. Import a backup in Settings.'
        : '';
    return;
  }
  const chosen = candidates[0];
  save = chosen.payload;
  const checkpoint =
    chosen.recoverRun !== null
      ? candidates.find(
          (candidate) =>
            candidate.hasRun &&
            candidate.payload.totalRuns === save.totalRuns &&
            (candidate.payload.resume.run.runner?.seed ?? '') === chosen.recoverRun
        )
      : null;
  if (checkpoint) save.resume = deepCopy(checkpoint.payload.resume);
  saveRevision = chosen.seq;
  saveLastTime = chosen.savedAt;
  saveLastHash = saveHash(JSON.stringify(save));
  saveRecovered = chosen.source !== 'primary' || chosen.stripped;
  saveRemoteRevision = Math.max(saveRevision, manifest?.seq || 0);
  storageMessage = checkpoint
    ? 'Recovered your permanent progress and restored the last valid run checkpoint.'
    : chosen.stripped
      ? 'Recovered all permanent progress. A damaged run checkpoint was removed.'
      : saveRecovered
        ? 'Recovered your latest verified save automatically.'
        : '';
  if (saveRevision === 0 || saveRecovered) setTimeout(() => saveNow('recovery'), 0);
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch (_) {}
}

function saveNow(reason = 'auto') {
  const manifest = currentManifest();
  if (saveManifestUnavailable) {
    storageMessage = 'Automatic saving is unavailable. Export a save to keep your progress.';
    syncSaveStatus();
    return false;
  }
  const changedManifest = manifestIdentity(manifest) !== saveObservedManifest;
  if (saveConflicted || (changedManifest && manifest?.writer !== SAVE_WRITER)) {
    return blockStaleSave(
      'Progress changed in another tab. Reload this tab before continuing so it cannot overwrite that save.'
    );
  }
  const previousResume = save.resume,
    previousGuardian = save.guardianSession;
  try {
    snapshotRun();
  } catch (_) {
    save.resume = previousResume;
    save.guardianSession = previousGuardian;
  }
  let payload,
    checkpointWarning = '';
  try {
    payload = validateSave(JSON.parse(JSON.stringify(save)));
  } catch (_) {
    try {
      payload = recoverSaveCheckpoints(JSON.parse(JSON.stringify(save)));
      const candidates = readSaveCandidates(),
        previous = candidates.find(
          (c) =>
            c.payload.totalRuns === payload.totalRuns &&
            c.hasRun &&
            (!save.resume?.run?.runner?.seed ||
              c.payload.resume.run.runner?.seed === save.resume.run.runner.seed)
        ),
        guardian = candidates.find(
          (c) => c.payload.totalRuns === payload.totalRuns && c.hasGuardian
        );
      if (!payload.resume && save.resume && previous)
        payload.resume = deepCopy(previous.payload.resume);
      if (!payload.guardianSession && save.guardianSession && guardian)
        payload.guardianSession = deepCopy(guardian.payload.guardianSession);
      checkpointWarning =
        'The current run checkpoint could not be verified. Permanent progress was saved' +
        (payload.resume || payload.guardianSession
          ? ', and the last valid checkpoint was kept.'
          : '. Export a backup in Settings.');
    } catch (__) {
      storageMessage = 'This save could not be verified. Your last good copy is still safe.';
      syncSaveStatus();
      return false;
    }
  }
  const body = JSON.stringify(payload),
    hash = saveHash(body);
  const newest = Math.max(saveRevision, saveRemoteRevision, Number(manifest?.seq) || 0);
  if (hash === saveLastHash && saveRevision > 0 && saveRevision === newest && !saveRecovered) {
    storageMessage = checkpointWarning;
    syncSaveStatus();
    return true;
  }
  const seq = newest + 1,
    envelope = saveEnvelope(payload, seq, reason),
    packed = JSON.stringify(envelope),
    emergency = { ...payload, resume: null };
  if (payload.resume) emergency.recoverRun = payload.resume.run.runner?.seed ?? '';
  const emergencyPacked = JSON.stringify(
    saveEnvelope(emergency, seq, 'emergency', envelope.savedAt)
  );
  let fullGood = false,
    primaryGood = false,
    emergencyGood = false,
    active = manifest?.active === 0 ? 0 : 1,
    next = active === 0 ? 1 : 0;
  const transferCommit = reason === 'demo-progress-import';
  if (!transferCommit)
    try {
      emergencyGood =
        verifiedSet(SAVE_EMERGENCY_KEY, emergencyPacked) &&
        !!parseSaveEnvelope(localStorage.getItem(SAVE_EMERGENCY_KEY), 'emergency', 10);
    } catch (_) {}
  try {
    fullGood =
      verifiedSet(SAVE_SLOT_KEYS[next], packed) &&
      !!parseSaveEnvelope(localStorage.getItem(SAVE_SLOT_KEYS[next]), 'slot-' + next, 40 - next);
  } catch (_) {}
  if (!transferCommit || fullGood)
    try {
      const primaryText = JSON.stringify(payload);
      primaryGood = verifiedSet(SAVE_KEY, primaryText);
      if (primaryGood) {
        const metadata = {
          schema: SAVE_SCHEMA,
          seq,
          savedAt: envelope.savedAt,
          checksum: saveHash(primaryText),
        };
        try {
          primaryGood = verifiedSet(SAVE_PRIMARY_META_KEY, JSON.stringify(metadata));
        } catch (_) {
          primaryGood = false;
        }
        if (!primaryGood)
          primaryGood =
            verifiedSet(SAVE_KEY, packed) &&
            !!parseSaveEnvelope(readSaveValue(SAVE_KEY), 'primary', 60);
      }
    } catch (_) {}
  if (transferCommit && (fullGood || primaryGood))
    try {
      emergencyGood =
        verifiedSet(SAVE_EMERGENCY_KEY, emergencyPacked) &&
        !!parseSaveEnvelope(readSaveValue(SAVE_EMERGENCY_KEY), 'emergency', 10);
    } catch (_) {}
  if (fullGood || primaryGood || emergencyGood) {
    try {
      const nextManifest = {
        schema: SAVE_SCHEMA,
        active: fullGood ? next : active,
        seq,
        savedAt: envelope.savedAt,
        writer: SAVE_WRITER,
      };
      if (verifiedSet(SAVE_MANIFEST_KEY, JSON.stringify(nextManifest)))
        saveObservedManifest = manifestIdentity(nextManifest);
    } catch (_) {}
    saveRemoteRevision = seq;
  }
  if (fullGood || primaryGood) {
    save = payload;
    saveRevision = seq;
    saveLastHash = hash;
    saveLastTime = envelope.savedAt;
    storageMessage = checkpointWarning;
    saveRecovered = false;
    syncSaveStatus();
    return true;
  }
  storageMessage = emergencyGood
    ? 'The full checkpoint could not be written. Permanent progress is protected.'
    : 'Automatic saving is unavailable. Export a save to keep your progress.';
  syncSaveStatus();
  return false;
}

const verifiedSyncSaveStatus = syncSaveStatus;
syncSaveStatus = function () {
  verifiedSyncSaveStatus();
  if (storageMessage) return;
  const time = saveLastTime
    ? new Date(saveLastTime).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    : '';
  if (T('saveStatus'))
    T('saveStatus').textContent = 'PROGRESS VERIFIED' + (time ? ' · ' + time : '');
  if (T('settingsSave')) {
    T('settingsSave').textContent =
      'Automatic saving uses two rotating checkpoints plus a compact emergency copy. Boss Rush saves at every bell and your campaign run is kept separately.';
    T('settingsSave').classList.remove('warning');
  }
};

const verifiedResetEverything = resetEverything;
resetEverything = function () {
  T('saveConflict')?.remove();
  for (const key of [
    SAVE_KEY,
    SAVE_PRIMARY_META_KEY,
    SAVE_MANIFEST_KEY,
    SAVE_EMERGENCY_KEY,
    ...SAVE_SLOT_KEYS,
  ])
    try {
      localStorage.removeItem(key);
    } catch (_) {}
  saveRevision = saveRemoteRevision = 0;
  saveLastHash = '';
  saveLastTime = 0;
  saveRecovered = saveConflicted = false;
  saveObservedManifest = manifestIdentity(currentManifest());
  verifiedResetEverything();
};

addEventListener('storage', (event) => {
  if (event.key !== SAVE_MANIFEST_KEY && event.key !== null) return;
  const manifest = currentManifest();
  if (saveManifestUnavailable) return;
  if (manifestIdentity(manifest) === saveObservedManifest || manifest?.writer === SAVE_WRITER)
    return;
  saveRemoteRevision = Math.max(saveRemoteRevision, manifest?.seq || 0);
  blockStaleSave(
    'Progress changed in another tab. Reload this tab before continuing so it cannot overwrite that save.'
  );
});

document.documentElement.dataset.saveSystem = 'ready-v3';
addEventListener(
  'keydown',
  (event) => {
    if (!saveConflicted || event.ctrlKey || event.metaKey || event.altKey || event.code === 'F5')
      return;
    const button = T('saveConflictReload');
    if (event.target !== button || !['Enter', 'Space'].includes(event.code)) {
      event.preventDefault();
      button?.focus();
    }
    event.stopImmediatePropagation();
  },
  true
);
