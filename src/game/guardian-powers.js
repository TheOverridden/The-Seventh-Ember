const guardianPowers = {
  warden: [
    'Warden’s Guard',
    'The first hit after a 14-second rest deals 35% less damage.',
    'shield',
  ],
  matriarch: ['Living Root', 'Entering a new floor restores an extra 5% health.', 'roots'],
  bellkeeper: ['Low Tide', 'Rekindling sends out a short, damaging ripple.', 'blackBell'],
  colossus: [
    'Furnace Heart',
    'Flare places a delayed furnace burst under the first enemy hit. Recharges in 3 seconds.',
    'furnace',
  ],
  astronomer: [
    'Clear Lens',
    'Every sixth Bolt hit sends a line of light through the target.',
    'glass',
  ],
  scribe: [
    'Red Margin',
    'The first Bolt to hit a target marks it for 4 seconds. Marked targets take 12% more Bolt damage.',
    'book',
  ],
  regents: ['The Answering Blade', 'A Flare hit empowers the next Bolt hit by 30%.', 'shard'],
  seraph: ['Choir’s Lift', 'A completed Dash sends out a short pulse of wind.', 'feather'],
  tyrant: [
    'Obsidian Seat',
    'Gain 30 maximum health. Taking a hit below one-third health grants a stone ward once per floor.',
    'brokenCrown',
  ],
  keeper: [
    'The First Light',
    'Your first empty Rekindle on each floor restores 10% health.',
    'star',
  ],
};

function grantGuardianPower(key) {
  const power = guardianPowers[key];
  if (!power) return;
  const powers = (G.run.guardianPowers ||= {});
  if (powers[key]) return;
  powers[key] = true;
  const oldMax = G.player.maxHp;
  recalc();
  if (key === 'tyrant') G.player.hp += G.player.maxHp - oldMax;
  toast(power[0], power[1]);
}

const recalcWithoutGuardianPowers = recalc;
recalc = function () {
  const health = G.player?.hp;
  recalcWithoutGuardianPowers();
  const p = G.player,
    powers = G.run?.guardianPowers;
  if (!p || !powers) return;
  if (powers.tyrant) {
    p.maxHp += 30;
    p.hp = Math.min(p.maxHp, health);
  }
};

const floorWithoutLivingRoot = setupFloor;
setupFloor = function (floor) {
  const advances = G.floor !== floor;
  const result = floorWithoutLivingRoot(floor);
  if (G.run?.guardianPowers) G.run.guardianFX = [];
  if (advances && G.run?.guardianPowers?.matriarch && G.player)
    G.player.hp = Math.min(G.player.maxHp, G.player.hp + Math.ceil(G.player.maxHp * 0.05));
  return result;
};

const hurtWithoutWardenGuard = hurtPlayer;
hurtPlayer = function (damage, x, y) {
  const p = G.player,
    run = G.run;
  const powers = run?.guardianPowers;
  if (!powers || !p || p.hitCd > 0 || p.dashT > 0 || G.state !== 'playing' || G.dead)
    return hurtWithoutWardenGuard(damage, x, y);
  if (powers.tyrant && p.hp <= p.maxHp / 3 && run.guardianStoneFloor !== G.floor) {
    run.guardianStoneFloor = G.floor;
    p.cardWard = Math.max(p.cardWard || 0, Math.round(p.maxHp * 0.19));
    addText(p.x, p.y - 33, 'OBSIDIAN WARD', '#dbaf8d', 10);
  }
  const guards = powers.warden && run.t >= (run.guardianGuardUntil || 0);
  const health = p.hp;
  const result = hurtWithoutWardenGuard(
    guards ? Math.max(1, Math.round(damage * 0.65)) : damage,
    x,
    y
  );
  if (guards && p.hp < health) {
    run.guardianGuardUntil = run.t + 14;
    addText(p.x, p.y - 34, 'GUARD', '#ead6a1', 10);
  }
  return result;
};

const reloadWithoutLowTide = beginReload;
beginReload = function () {
  const p = G.player,
    run = G.run;
  const empty = p?.ammo === 0;
  const result = reloadWithoutLowTide();
  if (result && run?.guardianPowers?.bellkeeper) nova(p.x, p.y, 122, p.dmg * 0.8, 'guardianTide');
  if (result && empty && run?.guardianPowers?.keeper && run.guardianKeeperFloor !== G.floor) {
    run.guardianKeeperFloor = G.floor;
    p.hp = Math.min(p.maxHp, p.hp + Math.ceil(p.maxHp * 0.1));
    burst(p.x, p.y, 8, '#f6d896', 57, 0.28, 2, true);
  }
  return result;
};

const guardianScribeMarks = new WeakMap();
const damageWithoutGuardianPowers = damageEnemy;
damageEnemy = function (e, damage, angle, crit, kb, kind = 'shot') {
  const run = G.run,
    powers = run?.guardianPowers;
  if (!powers || !e || e.dead) return damageWithoutGuardianPowers(e, damage, angle, crit, kb, kind);
  const bolt = kind === 'shot';
  const flare = kind === 'melee' || kind === 'meleeWave';
  const replyUntil = run.guardianReplyUntil || 0;
  const answer = bolt && powers.regents && run.t < replyUntil;
  const mark = guardianScribeMarks.get(e);
  if (powers.scribe && bolt && mark?.until > run.t) damage *= 1.12;
  if (answer) {
    damage *= 1.3;
    run.guardianReplyUntil = 0;
  }
  const before = e.hp;
  const result = damageWithoutGuardianPowers(e, damage, angle, crit, kb, kind);
  if (e.hp < before && run === G.run && !guardianFalls.get(G.world)?.last) {
    if (powers.regents && flare) run.guardianReplyUntil = run.t + 4;
    if (powers.colossus && flare && run.t >= (run.guardianForgeUntil || 0)) {
      run.guardianForgeUntil = run.t + 3;
      (run.guardianFX ||= []).push({ type: 'forge', x: e.x, y: e.y, t: 0.58 });
    }
    if (powers.astronomer && bolt) {
      run.guardianLensHits = ((run.guardianLensHits || 0) + 1) % 6;
      if (!run.guardianLensHits) {
        const x2 = e.x + Math.cos(angle) * 225,
          y2 = e.y + Math.sin(angle) * 225;
        (run.guardianFX ||= []).push({ type: 'lens', x: e.x, y: e.y, x2, y2, t: 0.24 });
        for (const target of G.enemies) {
          if (
            !target.dead &&
            expansionSegmentDistance(target.x, target.y, e.x, e.y, x2, y2) < target.r + 8 &&
            los(G.world, e.x, e.y, target.x, target.y)
          )
            damageWithoutGuardianPowers(
              target,
              G.player.dmg * 0.55,
              angle,
              false,
              0.3,
              'guardianLens'
            );
        }
      }
    }
    if (powers.scribe && bolt && (!mark || mark.next <= run.t))
      guardianScribeMarks.set(e, { until: run.t + 4, next: run.t + 8 });
  } else if (answer) run.guardianReplyUntil = replyUntil;
  return result;
};

const tickWithoutGuardianPowers = hollowTick;
hollowTick = function (dt) {
  tickWithoutGuardianPowers(dt);
  const run = G.run,
    p = G.player;
  if (
    !run?.guardianPowers ||
    G.state !== 'playing' ||
    G.dead ||
    G.descending ||
    guardianFalls.get(G.world)?.last
  )
    return;
  if (run.guardianPowers.seraph) {
    const dashing = p.dashT > 0;
    if (run.guardianWasDashing && !dashing) {
      (run.guardianFX ||= []).push({ type: 'wind', x: p.x, y: p.y, t: 0.32 });
      nova(p.x, p.y, 80, p.dmg * 0.6, 'guardianWind');
      if (guardianFalls.get(G.world)?.last) return;
    }
    run.guardianWasDashing = dashing;
  }
  const fx = run.guardianFX;
  if (!fx?.length) return;
  for (const effect of fx) {
    effect.t -= dt;
    if (effect.type === 'forge' && effect.t <= 0) {
      effect.type = 'cinders';
      effect.t = 0.32;
      nova(effect.x, effect.y, 90, p.dmg * 1.45, 'guardianForge');
      if (guardianFalls.get(G.world)?.last) return;
    }
  }
  run.guardianFX = fx.filter((effect) => effect.t > 0);
};

const drawWithoutGuardianPowers = drawCombatFX;
drawCombatFX = function (ctx) {
  drawWithoutGuardianPowers(ctx);
  for (const fx of G.run?.guardianFX || []) {
    ctx.save();
    ctx.translate(Math.round(fx.x), Math.round(fx.y));
    if (fx.type === 'lens') {
      ctx.globalAlpha *= fx.t / 0.24;
      const dx = fx.x2 - fx.x,
        dy = fx.y2 - fx.y;
      comboPolygon(
        ctx,
        [
          [0, -5],
          [dx, dy - 2],
          [dx + 3, dy],
          [0, 4],
        ],
        '#9aced7'
      );
      comboPolygon(
        ctx,
        [
          [0, -1],
          [dx, dy],
          [0, 1],
        ],
        '#fff1cd'
      );
    } else {
      const charge = fx.type === 'forge' ? 1 - fx.t / 0.58 : 1 - fx.t / 0.32;
      const radius = fx.type === 'forge' ? 21 + charge * 16 : 17 + charge * 68;
      const air = fx.type === 'wind';
      for (let i = 0; i < 10; i++) {
        const a = (i * TAU) / 10 + charge * 0.13;
        ctx.save();
        ctx.rotate(a);
        if (fx.type !== 'forge') ctx.globalAlpha *= 1 - charge;
        comboPolygon(
          ctx,
          [
            [radius - 6, -5],
            [radius + 3, 0],
            [radius - 4, 5],
            [radius - 2, 0],
          ],
          air ? '#b9c9e3' : '#dc8452'
        );
        ctx.restore();
      }
    }
    ctx.restore();
  }
};
