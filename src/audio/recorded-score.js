'use strict';

const TSE_RECORDED_POOLS = Object.freeze({
  title: ['13_Title_Screen'],
  pause: ['26_Pause_Menu'],
  hollow: ['01_Hollow_Gate', '13_Title_Screen'],
  garden: ['02_Rootbound_Gardens_I', '14_Rootbound_Gardens_II'],
  reservoir: ['03_Drowned_Reservoir_I', '15_Drowned_Reservoir_II'],
  foundry: ['04_Ember_Foundry_I', '16_Ember_Foundry_II'],
  observatory: ['05_Shattered_Observatory_I', '17_Shattered_Observatory_II'],
  archive: ['06_Buried_Archive_I', '18_Buried_Archive_II'],
  court: ['07_Twin_Regents', '19_Silent_Court'],
  choir: ['08_Choir_Spire_I', '20_Choir_Spire_II'],
  citadel: ['09_Black_Citadel_I', '21_Black_Citadel_II'],
  heart: ['10_First_Keeper', '22_Heart_of_the_Star'],
  endless: ['11_Endless_I', '23_Endless_II', '16_Ember_Foundry_II', '21_Black_Citadel_II'],
  moth: ['12_Moth_Shop_I', '24_Moth_Shop_II'],
  memory: ['25_Echoes', '26_Pause_Menu'],
  guardian: ['27_Guardian_Battles_I', '28_Guardian_Battles_II'],
});

const TSE_RECORDED_SCORE = {
  decks: [],
  active: null,
  currentKey: '',
  pendingKey: '',
  token: 0,
  timer: 0,
  muted: true,
  pauseToken: 0,
  cache: new Map(),
  positions: new Map(),
  failures: new Map(),
  error: '',
};

function tseRecordedRegion() {
  if (G.state === 'echo') return 'memory';
  if (
    G.state === 'secret' &&
    typeof currentSecret === 'function' &&
    currentSecret()?.type === 'shop'
  )
    return 'moth';
  if (!G.run) return 'title';
  if (G.state === 'paused' && T('pause').classList.contains('open')) return 'pause';
  const region =
    G.run.infinite && G.floor > 50
      ? 'endless'
      : G.world?.region === 'late'
        ? G.world.lateKey || 'heart'
        : G.floor <= 5
          ? 'hollow'
          : 'garden';
  if (G.bossActive) {
    if (region === 'court') return 'court';
    if (region === 'heart') return 'heart';
    return 'guardian';
  }
  return region;
}

function tseRecordedTrack() {
  if (G.state === 'ending' || (G.bossActive && tseRecordedRegion() === 'heart'))
    return '10_First_Keeper';
  const region = tseRecordedRegion(),
    pool = TSE_RECORDED_POOLS[region] || TSE_RECORDED_POOLS.title;
  let variation = save.totalRuns || 0;
  if (region === 'memory' && typeof activeMemoryEcho !== 'undefined')
    for (const c of activeMemoryEcho?.id || '') variation += c.charCodeAt(0);
  else if (region === 'endless') variation += Math.floor(Math.max(0, G.floor - 51) / 10);
  else if (region === 'guardian') variation += Math.floor(G.floor / 5);
  else if (region !== 'title') variation += Math.floor((G.floor - 1) / 5);
  if (region === 'court' && G.bossActive) return TSE_RECORDED_POOLS.court[0];
  return pool[Math.abs(variation) % pool.length];
}

function tseRecordedCanPlay() {
  return !!(
    AC &&
    save.music &&
    (save.musicVolume ?? 0.82) > 0 &&
    AC.state === 'running' &&
    !document.hidden
  );
}

function tseRecordedHold(param, now) {
  if (typeof param.cancelAndHoldAtTime === 'function') param.cancelAndHoldAtTime(now);
  else {
    const value = param.value;
    param.cancelScheduledValues(now);
    param.setValueAtTime(value, now);
  }
}

function tseRecordedRamp(deck, value, time) {
  if (!AC || !deck) return;
  const now = AC.currentTime;
  tseRecordedHold(deck.gain.gain, now);
  deck.gain.gain.linearRampToValueAtTime(value, now + time);
}

function tseRecordedDeck() {
  const gain = AC.createGain();
  gain.gain.value = 0;
  gain.connect(musDry);
  return {
    gain,
    key: '',
    buffer: null,
    source: null,
    audio: null,
    media: null,
    playback: null,
    offset: 0,
    startedAt: 0,
    startedOffset: 0,
    generation: 0,
  };
}

function tseRecordedPrepare() {
  if (!TSE_RECORDED_SCORE.decks.length && AC)
    TSE_RECORDED_SCORE.decks = [tseRecordedDeck(), tseRecordedDeck()];
}

function tseRecordedPosition(deck) {
  if (deck.audio && !deck.buffer) return deck.audio.currentTime || 0;
  if (!deck.buffer) return 0;
  return (
    (deck.source
      ? deck.startedOffset + Math.max(0, AC.currentTime - deck.startedAt)
      : deck.offset) % deck.buffer.duration
  );
}

function tseRecordedStop(deck) {
  if (!deck) return;
  deck.generation++;
  deck.playback = null;
  deck.offset = tseRecordedPosition(deck);
  if (deck.key) TSE_RECORDED_SCORE.positions.set(deck.key, deck.offset);
  if (deck.source) {
    deck.source.stop();
    deck.source = null;
  }
  if (deck.audio) deck.audio.pause();
}

function tseRecordedRelease(deck) {
  tseRecordedStop(deck);
  deck.buffer = null;
  deck.key = '';
  if (deck.audio) {
    deck.audio.removeAttribute('src');
    deck.audio.load();
  }
}

function tseRecordedStart(deck) {
  if (deck.audio && !deck.buffer) {
    if (deck.playback) return;
    const generation = deck.generation;
    const promise = deck.audio.play();
    if (promise) {
      deck.playback = promise;
      promise
        .catch(() => {
          if (deck.generation === generation && deck === TSE_RECORDED_SCORE.active)
            TSE_RECORDED_SCORE.muted = true;
        })
        .finally(() => {
          if (deck.playback === promise) deck.playback = null;
        });
    }
    return;
  }
  if (!deck.buffer || deck.source) return;
  const source = AC.createBufferSource();
  source.buffer = deck.buffer;
  source.loop = true;
  source.loopStart = 0;
  source.loopEnd = deck.buffer.duration;
  source.connect(deck.gain);
  deck.startedAt = AC.currentTime + 0.015;
  deck.startedOffset = deck.offset % deck.buffer.duration;
  deck.source = source;
  source.onended = () => source.disconnect();
  source.start(deck.startedAt, deck.startedOffset);
}

function tseRecordedTrimCache() {
  const score = TSE_RECORDED_SCORE;
  for (const [key, entry] of score.cache) {
    if (score.cache.size <= 2) break;
    if (entry.buffer && key !== score.currentKey && key !== score.pendingKey)
      score.cache.delete(key);
  }
}

async function tseRecordedLoad(key) {
  const score = TSE_RECORDED_SCORE;
  if (score.cache.has(key)) {
    const entry = score.cache.get(key);
    score.cache.delete(key);
    score.cache.set(key, entry);
    return entry.promise;
  }
  const entry = { buffer: null, promise: null };
  entry.promise = (async () => {
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 12000);
    try {
      const response = await fetch('assets/music/' + key + '.ogg?v=2026102001', {
        credentials: 'same-origin',
        signal: request.signal,
      });
      if (!response.ok) throw new Error('Music ' + response.status);
      const buffer = await AC.decodeAudioData(await response.arrayBuffer());
      entry.buffer = buffer;
      tseRecordedTrimCache();
      return buffer;
    } finally {
      clearTimeout(timeout);
    }
  })().catch((error) => {
    score.cache.delete(key);
    throw error;
  });
  score.cache.set(key, entry);
  return entry.promise;
}

function tseRecordedNative(deck, key) {
  if (!deck.audio) {
    deck.audio = new Audio();
    deck.audio.preload = 'auto';
    deck.audio.playsInline = true;
    deck.audio.loop = true;
    deck.media = AC.createMediaElementSource(deck.audio);
    deck.media.connect(deck.gain);
  }
  deck.audio.src = 'assets/music/' + key + '.ogg?v=2026102001';
  deck.audio.load();
  const restore = () => {
    if (deck.audio.duration > deck.offset) deck.audio.currentTime = deck.offset;
  };
  deck.audio.addEventListener('loadedmetadata', restore, { once: true });
}

async function tseRecordedSwitch(key, restart = false) {
  const score = TSE_RECORDED_SCORE;
  if (!AC) return;
  tseRecordedPrepare();
  if (!restart && score.currentKey === key) {
    score.pendingKey = '';
    score.token++;
    tseRecordedResume();
    return;
  }
  if (!restart && score.pendingKey === key) return;
  if ((score.failures.get(key) || 0) > Date.now()) return;
  const token = ++score.token;
  score.pendingKey = key;
  let buffer = null;
  try {
    if (location.protocol !== 'file:') buffer = await tseRecordedLoad(key);
  } catch (error) {
    if (token === score.token) {
      score.pendingKey = '';
      score.error = error.message;
      score.failures.set(key, Date.now() + 15000);
    }
    return;
  }
  if (token !== score.token) return;
  const old = score.active,
    next = score.decks.find((deck) => deck !== old) || score.decks[0];
  tseRecordedRelease(next);
  next.key = key;
  next.buffer = buffer;
  next.offset = restart ? 0 : score.positions.get(key) || 0;
  next.gain.gain.cancelScheduledValues(AC.currentTime);
  next.gain.gain.setValueAtTime(0, AC.currentTime);
  if (!buffer) tseRecordedNative(next, key);
  score.active = next;
  score.currentKey = key;
  score.pendingKey = '';
  score.error = '';
  score.muted = !tseRecordedCanPlay();
  score.pauseToken++;
  if (!score.muted) {
    tseRecordedStart(next);
    tseRecordedRamp(next, 1, old ? 1.5 : 0.6);
  }
  if (old) {
    tseRecordedRamp(old, 0, 1.5);
    const generation = old.generation;
    setTimeout(() => {
      if (score.active !== old && old.generation === generation) tseRecordedRelease(old);
    }, 1550);
  }
  tseRecordedTrimCache();
}

function tseRecordedPause() {
  const score = TSE_RECORDED_SCORE;
  if (score.muted) return;
  score.muted = true;
  const token = ++score.pauseToken;
  for (const deck of score.decks) tseRecordedRamp(deck, 0, 0.15);
  setTimeout(() => {
    if (score.muted && score.pauseToken === token)
      for (const deck of score.decks) tseRecordedStop(deck);
  }, 170);
}

function tseRecordedResume() {
  const score = TSE_RECORDED_SCORE,
    deck = score.active;
  if (!deck || !tseRecordedCanPlay()) return;
  if (
    !score.muted &&
    (deck.source || deck.playback || (deck.audio && !deck.audio.paused && !deck.buffer))
  )
    return;
  score.muted = false;
  score.pauseToken++;
  tseRecordedStart(deck);
  tseRecordedRamp(deck, 1, 0.3);
  for (const other of score.decks) if (other !== deck) tseRecordedStop(other);
}

function tseRecordedTick() {
  if (!tseRecordedCanPlay()) {
    tseRecordedPause();
    return;
  }
  const score = TSE_RECORDED_SCORE,
    key = tseRecordedTrack();
  if (score.currentKey !== key && score.pendingKey !== key) {
    tseRecordedSwitch(key);
    return;
  }
  if (score.currentKey === key && score.pendingKey) {
    score.token++;
    score.pendingKey = '';
  }
  tseRecordedResume();
}

const tseRecordedInitAudio = initAudio;
initAudio = function () {
  tseRecordedInitAudio();
  if (!AC) return;
  tseRecordedPrepare();
  applyAudioSettings();
  tseRecordedTick();
  if (!TSE_RECORDED_SCORE.timer) {
    TSE_RECORDED_SCORE.timer = setInterval(tseRecordedTick, 250);
    AC.addEventListener('statechange', tseRecordedTick);
  }
};

function applyAudioSettings() {
  if (!AC) return;
  const now = AC.currentTime,
    music = save.music ? clamp(save.musicVolume ?? 0.82, 0, 1) : 0,
    effects = save.sfx ? clamp(save.sfxVolume ?? 0.86, 0, 1) : 0;
  sfxDry.gain.setTargetAtTime(0.58 * effects, now, 0.1);
  sfxSend.gain.setTargetAtTime(0.27 * effects, now, 0.1);
  musDry.gain.setTargetAtTime(0.86 * music, now, 0.12);
  if (!music) tseRecordedPause();
  else tseRecordedTick();
}

function endingMusic() {
  if (AC && save.music) tseRecordedSwitch('10_First_Keeper', true);
}
const tseRecordedSetState = setState;
setState = function (state) {
  tseRecordedSetState(state);
  if (['menu', 'paused', 'playing'].includes(state)) applyAudioSettings();
  else tseRecordedTick();
};
function tseRecordedUnlock() {
  if (!AC || AC.state !== 'running' || (TSE_RECORDED_SCORE.muted && tseRecordedCanPlay()))
    initAudio();
}
document.addEventListener('pointerdown', tseRecordedUnlock, { capture: true, passive: true });
document.addEventListener('keydown', tseRecordedUnlock, { capture: true });
window.addEventListener(
  'load',
  () => {
    initAudio();
    if (AC && save.music && location.protocol !== 'file:')
      tseRecordedLoad(TSE_RECORDED_POOLS.title[0]).catch(() => {});
  },
  { once: true }
);
document.addEventListener('visibilitychange', tseRecordedTick);
