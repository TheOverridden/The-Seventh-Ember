let traceReturn = 'playing';
function nearestTrace() {
  const list = G.world?.region === 'late' ? G.world.lateFixtures : G.world?.fixtures;
  if (!list || !G.player) return null;
  let best = null,
    dist = 72 ** 2;
  for (const o of list) {
    if (o.kind !== 'echo' && o.kind !== 'trace') continue;
    const dd = d2(o.x, o.y, G.player.x, G.player.y);
    if (dd < dist) {
      dist = dd;
      best = o;
    }
  }
  return best;
}

const LATE_BOSS_SPEAKERS = new Map([
  ['The Bellkeeper', 'bellkeeper'],
  ['The Ember Colossus', 'colossus'],
  ['The Glass Astronomer', 'astronomer'],
  ['The Pale Scribe', 'scribe'],
  ['The First Regent', 'regents'],
  ['The Second Regent', 'regents'],
  ['The Void Seraph', 'seraph'],
  ['The Obsidian Tyrant', 'tyrant'],
  ['The First Keeper', 'keeper'],
]);
const beforeLateSpeakerKind = speakerKind;
speakerKind = function (name) {
  return LATE_BOSS_SPEAKERS.has(name) ? 'guardian' : beforeLateSpeakerKind(name);
};
const beforeLateRenderDialogueLine = renderDialogueLine;
renderDialogueLine = function () {
  beforeLateRenderDialogueLine();
  if (dialogue && speakerKind(dialogue.lines[dialogue.index].speaker) === 'guardian') {
    const k = LATE_BOSS_SPEAKERS.get(dialogue.lines[dialogue.index].speaker);
    T('speakerTag').textContent = k === 'bellkeeper' ? 'THE CISTERN' : 'THE DEEP';
  }
};
