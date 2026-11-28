const CONTROLLER_DEFAULTS = { bolt: 7, flare: 6, dash: 5, rekindle: 4, use: 0, portal: 2 };
const CONTROLLER_ACTIONS = {
  bolt: 'Ember Bolt',
  flare: 'Flare',
  dash: 'Dash',
  rekindle: 'Rekindle',
  use: 'Interact',
  portal: 'Return to portal',
};
const controller = {
  index: null,
  pad: null,
  previous: [],
  blocked: new Set(),
  stickBlocked: false,
  aimBlocked: false,
  binding: null,
  scope: null,
  focusMemory: new WeakMap(),
  textEntry: null,
  direction: '',
  repeatAt: 0,
  scrollAt: 0,
  status: '',
  canvasLabel: '',
  uiDirty: true,
};
function controllerPreferences(raw = save.controller) {
  const bindings = { ...CONTROLLER_DEFAULTS },
    used = new Set();
  for (const action of Object.keys(bindings)) {
    const value = raw?.bindings?.[action];
    if (
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 16 &&
      ![8, 9, 10, 11, 12, 13, 14, 15, 16].includes(value) &&
      !used.has(value)
    ) {
      bindings[action] = value;
      used.add(value);
    } else bindings[action] = null;
  }
  for (const action of Object.keys(bindings))
    if (bindings[action] === null) {
      const value = [CONTROLLER_DEFAULTS[action], 0, 1, 2, 3, 4, 5, 6, 7].find((n) => !used.has(n));
      bindings[action] = value;
      used.add(value);
    }
  return {
    bindings,
    deadzone: Number.isFinite(raw?.deadzone) ? clamp(raw.deadzone, 0.08, 0.35) : 0.18,
    rumble: raw?.rumble !== false,
  };
}
function controllerButtonName(index) {
  const ps = /playstation|dualshock|dualsense|054c/i.test(controller.pad?.id || '');
  const nintendo = /nintendo|switch|057e/i.test(controller.pad?.id || '');
  return (
    (ps
      ? [
          'Cross',
          'Circle',
          'Square',
          'Triangle',
          'L1',
          'R1',
          'L2',
          'R2',
          'Share',
          'Options',
          'L3',
          'R3',
        ]
      : nintendo
        ? ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', 'Minus', 'Plus', 'LS', 'RS']
        : ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'LS', 'RS'])[index] ||
    ['Up', 'Down', 'Left', 'Right', 'Home'][index - 12] ||
    'Button ' + (index + 1)
  );
}
function controllerHeld(button) {
  return !!button && (button.pressed || button.value > 0.55);
}
function controllerStick(x, y, deadzone) {
  const length = Math.hypot(x || 0, y || 0);
  if (length <= deadzone) return { x: 0, y: 0 };
  const strength = Math.min(1, (length - deadzone) / (1 - deadzone));
  return { x: (x / length) * strength, y: (y / length) * strength };
}
function controllerRelease() {
  controllerInput.moveX = controllerInput.moveY = 0;
  controllerInput.fire = false;
  const pad = controller.pad;
  if (pad) {
    pad.buttons.forEach((b, i) => {
      if (controllerHeld(b)) controller.blocked.add(i);
    });
    const move = controllerStick(pad.axes[0], pad.axes[1], controllerPreferences().deadzone);
    if (move.x || move.y) controller.stickBlocked = true;
    const aim = controllerStick(pad.axes[2], pad.axes[3], controllerPreferences().deadzone);
    if (aim.x || aim.y) controller.aimBlocked = true;
  }
  interactQueued = dashQueued = meleeQueued = reloadQueued = false;
  dashBufferT = 0;
  meleeBufferT = 0;
}
function controllerSetActive(active) {
  if (controllerInput.active === active) return;
  controllerInput.active = active;
  document.body.classList.toggle('controller-active', active);
  if (!active) {
    controllerRelease();
    if (T('controllerAudio')) T('controllerAudio').hidden = true;
  }
}
function controllerVisible(el) {
  return (
    !!el &&
    !el.hidden &&
    !el.closest('[hidden],[inert]') &&
    el.getClientRects().length > 0 &&
    getComputedStyle(el).visibility !== 'hidden'
  );
}
function controllerScope() {
  if (saveConflicted && T('saveConflict')) return T('saveConflict');
  if (controller.textEntry && controllerVisible(T('controllerKeyboard')))
    return T('controllerKeyboard');
  if (G.state === 'echo' && controllerVisible(T('memoryStage'))) return T('memoryStage');
  if (G.state === 'dialogue' && controllerVisible(T('conversation'))) return T('conversation');
  const overlays = [...document.querySelectorAll('.ov.open')].filter(controllerVisible);
  overlays.sort(
    (a, b) => (Number(getComputedStyle(a).zIndex) || 0) - (Number(getComputedStyle(b).zIndex) || 0)
  );
  if (overlays.length) return overlays[overlays.length - 1];
  return null;
}
function controllerTargets(scope) {
  return [
    ...scope.querySelectorAll(
      'button,input:not([type=file]),textarea,select,a[href],[tabindex="0"]'
    ),
  ].filter((el) => !el.disabled && el.tabIndex >= 0 && controllerVisible(el));
}
function controllerFocusKey(el) {
  if (el.id) return '#' + el.id;
  const owner = el.closest('[data-form]'),
    region = el.parentElement?.closest('[id]')?.id || '',
    data = Object.entries(el.dataset || {})
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => k + ':' + v)
      .join('|');
  return [region, owner?.dataset.form || '', data, el.textContent.trim()].join(' / ');
}
function controllerRememberFocus(scope, el) {
  if (!scope || !el || !scope.contains(el)) return;
  controller.focusMemory.set(scope, { el, key: controllerFocusKey(el) });
}
function controllerPlaceFocus(scope, el, scroll = true) {
  if (!el) return;
  el.focus({ preventScroll: true });
  controllerRememberFocus(scope, el);
  if (scroll) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function controllerFocus(scope) {
  const targets = controllerTargets(scope);
  let focus = document.activeElement;
  if (!targets.includes(focus)) {
    const remembered = controller.focusMemory.get(scope);
    focus =
      (targets.includes(remembered?.el) ? remembered.el : null) ||
      (remembered && targets.find((el) => controllerFocusKey(el) === remembered.key)) ||
      targets.find((el) => el.id === 'dialogueNext') ||
      (scope.id === 'skills' && targets.find((el) => el.dataset.node === selectedNode?.id)) ||
      (scope.id === 'menu' && targets.find((el) => el.id === 'btnContinue')) ||
      targets.find((el) => el.classList.contains('primary')) ||
      targets[0];
    controllerPlaceFocus(scope, focus);
  }
  controllerRememberFocus(scope, focus);
  return { targets, focus };
}
function controllerAdjustSelect(select, step) {
  let index = select.selectedIndex + step;
  while (index >= 0 && index < select.options.length) {
    const option = select.options[index];
    if (!option.disabled && !option.closest('optgroup[disabled]')) {
      select.selectedIndex = index;
      return true;
    }
    index += step;
  }
  return false;
}
function controllerNavigate(scope, direction) {
  const { targets, focus } = controllerFocus(scope);
  if (!focus) return;
  if (
    (direction === 'left' || direction === 'right') &&
    focus.matches('input[type=range],select')
  ) {
    const step = direction === 'right' ? 1 : -1;
    if (focus.tagName === 'SELECT') {
      if (!controllerAdjustSelect(focus, step)) return;
    } else
      focus.value = clamp(
        Number(focus.value) + step * Number(focus.step || 1),
        Number(focus.min || 0),
        Number(focus.max || 100)
      );
    focus.dispatchEvent(new Event('input', { bubbles: true }));
    focus.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }
  const candidates =
    scope.id === 'skills' && focus.dataset.node ? targets.filter((el) => el.dataset.node) : targets;
  const box = focus.getBoundingClientRect(),
    x = box.x + box.width / 2,
    y = box.y + box.height / 2,
    horizontal = direction === 'left' || direction === 'right',
    sign = direction === 'left' || direction === 'up' ? -1 : 1;
  let best = null,
    score = Infinity;
  for (const el of candidates) {
    if (el === focus) continue;
    const r = el.getBoundingClientRect(),
      dx = r.x + r.width / 2 - x,
      dy = r.y + r.height / 2 - y,
      along = (horizontal ? dx : dy) * sign,
      across = Math.abs(horizontal ? dy : dx);
    if (along < 3) continue;
    const value = along + across * 2.5 + (across * across) / Math.max(20, along);
    if (value < score) {
      score = value;
      best = el;
    }
  }
  if (best) {
    controllerPlaceFocus(scope, best);
    sfx('ui');
  } else if (scope.scrollHeight > scope.clientHeight)
    scope.scrollBy({
      top: direction === 'down' ? 120 : direction === 'up' ? -120 : 0,
      behavior: 'auto',
    });
}
function controllerScroll(scope, stick, now) {
  const dt = clamp((now - controller.scrollAt) / 1000, 0, 0.04);
  controller.scrollAt = now;
  if (controller.aimBlocked || Math.abs(stick.y) < 0.28) return;
  const scrolls = [scope, ...scope.querySelectorAll('*')].filter(
    (el) =>
      controllerVisible(el) &&
      el.scrollHeight > el.clientHeight + 4 &&
      /auto|scroll/.test(getComputedStyle(el).overflowY)
  );
  const focused = document.activeElement;
  let scroll = scrolls.filter((el) => el.contains(focused)).at(-1);
  if (!scroll) scroll = scrolls.sort((a, b) => b.clientHeight - a.clientHeight)[0];
  if (scroll) scroll.scrollTop += stick.y * 620 * dt;
}
function controllerActivate(scope) {
  const { focus } = controllerFocus(scope);
  if (!focus) return;
  controllerRememberFocus(scope, focus);
  if (focus.matches('input[type=range]')) return;
  if (focus.matches('input[type=text],input[type=search],input[type=number],textarea')) {
    if (!focus.readOnly) controllerOpenKeyboard(focus);
  } else if (focus.tagName === 'SELECT') controllerNavigate(scope, 'right');
  else focus.click();
  if (controllerScope() === scope) controllerFocus(scope);
  controllerRelease();
}
function controllerBack(scope) {
  if (controller.textEntry) {
    controllerCloseKeyboard(false);
    return;
  }
  if (G.state === 'echo' && activeMemoryEcho) {
    closeRememberedTrace();
    return;
  }
  if (G.state === 'dialogue') {
    finishDialogue();
    return;
  }
  if (scope.id === 'hearthTrialResult' && G.state === 'paused') {
    pauseGame(false);
    return;
  }
  if (scope.id === 'guardianSanctuary') {
    controllerPlaceFocus(scope, T('guardianRushAbandon'));
    return;
  }
  const buttons = controllerTargets(scope).filter((el) => el.tagName === 'BUTTON'),
    routes = {
      menu: null,
      pause: 'btnResume',
      skills: 'btnTreeBack',
      settings: 'btnSettingsClose',
      howto: 'btnHowClose',
      forms: 'btnFormsBack',
      hearth: 'hearthClose',
      hearthTrialResult: 'trialReturn',
      guardianArchive: 'guardianArchiveClose',
      bossRushPanel: 'bossRushClose',
      guardianModeResult: 'guardianResultMenu',
      blessingCombos: 'comboClose',
      achievements: 'achievementClose',
      dead: 'btnDeadMainMenu',
      win: 'btnWinEnd',

      chapterClear: 'chapterExplore',
      confirmRun: 'btnCancelRun',
      burdenLedger: 'burdenLedgerClose',
      secretRoom: 'secretLeave',
      finale: 'endingFinish',
    },
    draftBack = buttons.find((el) => /^BACK TO THE COUNTER$/i.test(el.textContent.trim())),
    back =
      draftBack ||
      buttons.find((el) => el.id === routes[scope.id]) ||
      buttons.find((el) => /^(BACK|CLOSE|DONE|CANCEL|RETURN)(\s|$)/i.test(el.textContent.trim())) ||
      buttons.find((el) => /^Close\b/i.test(el.getAttribute('aria-label') || ''));
  if (back) {
    back.click();
    return;
  }
  onEscKey();
}
function controllerOpenKeyboard(input) {
  controller.textEntry = {
    input,
    scope: controllerScope(),
    value: input.value,
    uppercase: false,
  };
  T('controllerKeyboardTitle').textContent =
    input.getAttribute('aria-label') ||
    input.placeholder ||
    input.closest('label')?.textContent.trim() ||
    'Enter text';
  T('controllerKeyboardValue').value = input.value;
  for (const key of T('controllerKeyboardKeys').querySelectorAll('[data-controller-char]')) {
    key.textContent = key.dataset.controllerChar === ' ' ? 'SPACE' : key.dataset.controllerChar;
    key.disabled = input.type === 'number' && !/^[0-9.-]$/.test(key.dataset.controllerChar);
  }
  T('controllerKeyboard').classList.add('open');
  controllerPlaceFocus(
    T('controllerKeyboard'),
    controllerTargets(T('controllerKeyboard')).find((el) => el.dataset.controllerChar)
  );
  controllerRelease();
}
function controllerCloseKeyboard(apply) {
  const entry = controller.textEntry;
  if (!entry) return;
  controller.textEntry = null;
  T('controllerKeyboard').classList.remove('open');
  if (entry.input.isConnected) {
    if (apply) {
      entry.input.value = entry.value;
      entry.input.dispatchEvent(new Event('input', { bubbles: true }));
      entry.input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    controllerPlaceFocus(entry.scope, entry.input);
  }
  controllerRelease();
}
function controllerEditText(char) {
  const entry = controller.textEntry;
  if (!entry) return;
  const limit = entry.input.maxLength > 0 ? entry.input.maxLength : 80;
  if (char === 'backspace') entry.value = Array.from(entry.value).slice(0, -1).join('');
  else if (char === 'clear') entry.value = '';
  else if (entry.value.length < limit) entry.value += entry.uppercase ? char.toUpperCase() : char;
  T('controllerKeyboardValue').value = entry.value;
  T('controllerKeyboardValue').scrollLeft = T('controllerKeyboardValue').scrollWidth;
}
function controllerRefreshPrompts() {
  const active = controllerInput.active,
    bindings = controllerPreferences().bindings,
    scope = active ? controllerScope() : null,
    prompt = T('prompt')?.querySelector('kbd');
  if (active && prompt && prompt.style.display !== 'none') {
    const text = T('promptTxt')?.textContent || '',
      flare =
        prompt.dataset.keyboardAction === 'flare' ||
        prompt.textContent === 'K' ||
        prompt.textContent === 'FLARE';
    prompt.textContent = controllerButtonName(bindings[flare ? 'flare' : 'use']);
  }
  for (const [selector, action, fallback] of [
    ['#btnReload kbd', 'rekindle', keyLabel('reload')],
    ['#btnMelee kbd', 'flare', keyLabel('flare')],
    ['#portalRecall .portal-key', 'portal', keyLabel('portal')],
    ['#btnPause kbd', null, keyLabel('pause')],
    ['#achievementClose kbd', null, 'Esc'],
  ]) {
    const el = document.querySelector(selector),
      label = active
        ? controllerButtonName(action ? bindings[action] : selector.includes('achievement') ? 1 : 9)
        : fallback;
    if (el && el.textContent !== label) el.textContent = label;
  }
  const guide = T('controllerMenuGuide');
  if (!guide) return;
  guide.hidden = !active || !scope || !T('controllerAudio').hidden;
  if (guide.hidden) return;
  const text =
    scope.id === 'skills'
      ? 'D-pad / stick  Sigils · ' +
        controllerButtonName(0) +
        '  Inspect · ' +
        controllerButtonName(5) +
        '  Actions · ' +
        controllerButtonName(4) +
        '  Tree · ' +
        controllerButtonName(1) +
        '  Back'
      : scope.id === 'memoryStage'
        ? 'Left stick  Move · ' +
          controllerButtonName(0) +
          '  Return · ' +
          controllerButtonName(1) +
          '  Leave memory'
        : scope.id === 'controllerKeyboard'
          ? controllerButtonName(0) +
            '  Type · ' +
            controllerButtonName(2) +
            '  Delete · ' +
            controllerButtonName(1) +
            '  Cancel · D-pad / stick  Navigate'
          : ['levelup', 'endlessWheel', 'wickGift'].includes(scope.id) ||
              (scope.id === 'finale' && T('endingResults')?.hidden)
            ? controllerButtonName(0) + '  Choose · D-pad / stick  Navigate · Right stick  Scroll'
            : scope.id === 'guardianSanctuary'
              ? controllerButtonName(0) +
                '  Choose · ' +
                controllerButtonName(1) +
                '  End Rush options · D-pad / stick  Navigate'
              : controllerButtonName(0) +
                '  Choose · ' +
                controllerButtonName(1) +
                '  Back · D-pad / stick  Navigate · Right stick  Scroll';
  if (guide.textContent !== text) guide.textContent = text;
  if (G.state === 'dialogue')
    T('dialogueKeys').textContent =
      controllerButtonName(0) + ' CONTINUE · ' + controllerButtonName(1) + ' SKIP';
}
function controllerUpdateSettings() {
  save.controller = controllerPreferences();
  const status = T('controllerStatus');
  if (!status) return;
  status.textContent = controller.binding
    ? 'Press a button for ' +
      CONTROLLER_ACTIONS[controller.binding] +
      '. ' +
      controllerButtonName(9) +
      ' cancels.'
    : controller.pad
      ? controller.pad.id.replace(/\s*\(.*$/, '')
      : 'Connect a controller, then press a button.';
  for (const action of Object.keys(CONTROLLER_ACTIONS)) {
    const button = T('bind-' + action);
    button.textContent =
      controller.binding === action
        ? 'PRESS A BUTTON'
        : controllerButtonName(save.controller.bindings[action]);
    button.setAttribute('aria-label', CONTROLLER_ACTIONS[action] + ': ' + button.textContent);
    button.classList.toggle('listening', controller.binding === action);
  }
  T('controllerDeadzone').value = save.controller.deadzone;
  T('controllerDeadzoneValue').textContent = Math.round(save.controller.deadzone * 100) + '%';
  T('controllerRumble').checked = save.controller.rumble;
  T('controllerGuide').textContent =
    'Left stick moves. Right stick aims. Hold ' +
    controllerButtonName(save.controller.bindings.bolt) +
    ' to fire. D-pad navigates menus; ' +
    controllerButtonName(0) +
    ' confirms and ' +
    controllerButtonName(1) +
    ' goes back. ' +
    controllerButtonName(9) +
    ' pauses.';
  T('controllerHint').textContent =
    controllerButtonName(save.controller.bindings.bolt) +
    ' Bolt · ' +
    controllerButtonName(save.controller.bindings.flare) +
    ' Flare · ' +
    controllerButtonName(save.controller.bindings.dash) +
    ' Dash · ' +
    controllerButtonName(save.controller.bindings.rekindle) +
    ' Rekindle · ' +
    controllerButtonName(save.controller.bindings.use) +
    ' Use · ' +
    controllerButtonName(save.controller.bindings.portal) +
    ' Portal · ' +
    controllerButtonName(9) +
    ' Pause';
  if (controller.canvasLabel)
    T('cv').setAttribute(
      'aria-label',
      controller.canvasLabel +
        ' With a controller, move with the left stick, aim with the right stick, ' +
        T('controllerHint').textContent +
        '.'
    );
}
function controllerDisconnect(index = controller.index) {
  if (!controller.pad || index !== controller.index) return;
  const active = controllerInput.active;
  controllerRelease();
  controller.pad = null;
  controller.index = null;
  controller.previous = [];
  controller.blocked.clear();
  controller.stickBlocked = controller.aimBlocked = false;
  controller.binding = null;
  controllerSetActive(false);
  controllerUpdateSettings();
  if (active && G.state === 'playing') {
    pauseGame(true);
    toast('CONTROLLER DISCONNECTED', 'Reconnect, or use the keyboard and mouse.');
  }
}
function controllerPoll(now) {
  let pads = [];
  try {
    pads = Array.from(navigator.getGamepads?.() || []).filter(
      (p) => p?.connected && p.mapping === 'standard'
    );
  } catch (_) {}
  let pad = pads.find((p) => p.index === controller.index);
  if (!pad && controller.pad) {
    controllerDisconnect();
    return;
  }
  if (!pad)
    pad =
      pads.find((p) => p.buttons.some(controllerHeld) || p.axes.some((a) => Math.abs(a) > 0.4)) ||
      pads[0];
  if (!pad) return;
  if (controller.index !== pad.index) {
    controller.index = pad.index;
    controller.previous = [];
    controller.uiDirty = true;
  }
  controller.pad = pad;
  const held = pad.buttons.map(controllerHeld),
    pressed = held.map((v, i) => v && !controller.previous[i] && !controller.blocked.has(i));
  controller.previous = held;
  held.forEach((v, i) => {
    if (!v) controller.blocked.delete(i);
  });
  const prefs = controllerPreferences(),
    move = controllerStick(pad.axes[0], pad.axes[1], prefs.deadzone),
    aim = controllerStick(pad.axes[2], pad.axes[3], prefs.deadzone);
  if (!move.x && !move.y) controller.stickBlocked = false;
  if (!aim.x && !aim.y) controller.aimBlocked = false;
  if (document.hidden || !document.hasFocus()) {
    controllerRelease();
    return;
  }
  if (
    pressed.some(Boolean) ||
    (!controller.stickBlocked && (move.x || move.y)) ||
    (!controller.aimBlocked && (aim.x || aim.y))
  ) {
    const waking = !controllerInput.active;
    if (waking) {
      const stickBlocked = controller.stickBlocked,
        aimBlocked = controller.aimBlocked;
      clearInput();
      controllerSetActive(true);
      pressed.forEach((isNew, i) => {
        if (isNew) controller.blocked.delete(i);
      });
      controller.stickBlocked = stickBlocked;
      controller.aimBlocked = aimBlocked;
      const angle = G.player?.face || 0;
      controllerInput.aimX = Math.cos(angle);
      controllerInput.aimY = Math.sin(angle);
    }
    if (waking || pressed.some(Boolean)) initAudio();
  }
  T('controllerAudio').hidden = !(
    controllerInput.active &&
    AC?.state === 'suspended' &&
    (save.music || save.sfx) &&
    ['menu', 'paused'].includes(G.state)
  );
  if (G.state === 'dialogue')
    T('dialogueKeys').textContent = controllerInput.active
      ? controllerButtonName(0) + ' CONTINUE · ' + controllerButtonName(1) + ' SKIP'
      : 'ENTER / SPACE';
  if (controller.uiDirty) {
    controller.uiDirty = false;
    controllerUpdateSettings();
  }
  if (keyboard.binding) {
    controllerRelease();
    return;
  }
  if (controller.binding && !T('settings').classList.contains('open')) controller.binding = null;
  if (controller.binding) {
    controllerRelease();
    const index = pressed.findIndex(Boolean);
    if (index === 9) {
      controller.binding = null;
      controllerUpdateSettings();
      return;
    }
    if (index >= 0 && index <= 7) {
      const action = controller.binding,
        old = prefs.bindings[action],
        duplicate = Object.keys(prefs.bindings).find(
          (id) => id !== action && prefs.bindings[id] === index
        );
      if (duplicate) prefs.bindings[duplicate] = old;
      prefs.bindings[action] = index;
      save.controller = prefs;
      controller.binding = null;
      saveNow();
      controllerUpdateSettings();
      sfx('buy');
    }
    return;
  }
  if (G.state === 'echo' && activeMemoryEcho) {
    if (keyboardTextEntry(document.activeElement)) {
      controllerRelease();
      return;
    }
    controllerInput.fire = false;
    controllerInput.moveX = controllerInput.active && !controller.stickBlocked ? move.x : 0;
    controllerInput.moveY = controllerInput.active && !controller.stickBlocked ? move.y : 0;
    controller.scope = T('memoryStage');
    if (pressed[0]) {
      if (!T('memoryAdvance')?.disabled) advanceMemory();
      controllerRelease();
    } else if (pressed[1] || pressed[9]) {
      closeRememberedTrace();
      controllerRelease();
    } else if (pressed[2]) {
      replayMemoryPlayback();
      controllerRelease();
    } else if (pressed[3]) {
      toggleMemoryPlayback();
      controllerRelease();
    }
    return;
  }
  const scope = controllerScope();
  if (scope !== controller.scope) {
    controller.scope = scope;
    controller.direction = '';
    controller.repeatAt = 0;
    controllerRelease();
    if (scope && controllerInput.active) controllerFocus(scope);
    return;
  }
  if (scope) {
    controllerInput.moveX = controllerInput.moveY = 0;
    controllerInput.fire = false;
    if (!controllerInput.active) return;
    if (
      !scope.contains(document.activeElement) ||
      document.activeElement.disabled ||
      !controllerVisible(document.activeElement)
    )
      controllerFocus(scope);
    controllerScroll(scope, aim, now);
    const down = (i) => held[i] && !controller.blocked.has(i),
      stick = controller.stickBlocked ? { x: 0, y: 0 } : move;
    let direction = down(12)
      ? 'up'
      : down(13)
        ? 'down'
        : down(14)
          ? 'left'
          : down(15)
            ? 'right'
            : Math.abs(stick.x) > 0.5 || Math.abs(stick.y) > 0.5
              ? Math.abs(stick.x) > Math.abs(stick.y)
                ? stick.x > 0
                  ? 'right'
                  : 'left'
                : stick.y > 0
                  ? 'down'
                  : 'up'
              : '';
    if (direction && (direction !== controller.direction || now >= controller.repeatAt)) {
      controllerNavigate(scope, direction);
      controller.repeatAt = now + (direction !== controller.direction ? 340 : 135);
    }
    controller.direction = direction;
    if (pressed[0]) {
      controllerActivate(scope);
    } else if (pressed[1]) {
      controllerBack(scope);
      controllerRelease();
    } else if (
      pressed[9] &&
      (scope.id === 'pause' || scope.id === 'hearthTrialResult') &&
      G.state === 'paused'
    ) {
      pauseGame(false);
      controllerRelease();
    } else if (scope.id === 'skills' && (pressed[4] || pressed[5])) {
      const target = pressed[5]
        ? !T('btnUnlock').disabled
          ? T('btnUnlock')
          : T('btnTreeBack')
        : document.querySelector('[data-node].selected') || document.querySelector('[data-node]');
      controllerPlaceFocus(scope, target);
      controllerRelease();
    } else if (scope.id === 'controllerKeyboard' && pressed[2]) {
      controllerEditText('backspace');
      controllerRelease();
    }
    return;
  }
  if (
    G.state !== 'playing' ||
    G.descending ||
    anyBlockingOverlay() ||
    keyboard.binding ||
    keyboardTextEntry(document.activeElement)
  ) {
    controllerRelease();
    return;
  }
  if (!controllerInput.active) return;
  controllerInput.moveX = controller.stickBlocked ? 0 : move.x;
  controllerInput.moveY = controller.stickBlocked ? 0 : move.y;
  if (!controller.aimBlocked && (aim.x || aim.y)) {
    controllerInput.aimX = aim.x;
    controllerInput.aimY = aim.y;
  }
  const action = (id) => pressed[prefs.bindings[id]],
    down = (id) => held[prefs.bindings[id]] && !controller.blocked.has(prefs.bindings[id]);
  controllerInput.fire = down('bolt');
  if (action('flare')) queueMelee();
  if (action('dash')) queueDash();
  if (action('rekindle')) reloadQueued = true;
  if (action('use')) interactQueued = true;
  if (action('portal') && !T('portalRecall').hidden) T('portalRecall').click();
  if (pressed[9]) {
    pauseGame(true);
    controllerRelease();
  }
}
const controllerClearInput = clearInput;
clearInput = function () {
  controllerClearInput();
  controllerRelease();
};
const controllerValidateSave = validateSave;
validateSave = function (raw) {
  const clean = controllerValidateSave(raw);
  clean.controller = controllerPreferences(raw?.controller);
  return clean;
};
const controllerSyncSettings = syncSettings;
syncSettings = function () {
  const out = controllerSyncSettings();
  controllerUpdateSettings();
  return out;
};
const controllerLoop = loop;
loop = function (now) {
  controllerPoll(now);
  const result = controllerLoop(now);
  controllerRefreshPrompts();
  return result;
};
const controllerSetState = setState;
setState = function (state) {
  const result = controllerSetState(state);
  document.body.classList.toggle('controller-playing', state === 'playing');
  return result;
};
const controllerUpdateHUD = updateHUD;
updateHUD = function (dt) {
  const result = controllerUpdateHUD(dt);
  controllerRefreshPrompts();
  return result;
};
document.addEventListener(
  'keydown',
  () => {
    if (!controller.binding) controllerSetActive(false);
  },
  true
);
document.addEventListener('pointerdown', () => controllerSetActive(false), true);
document.addEventListener(
  'pointermove',
  (e) => {
    if (Math.abs(e.movementX) + Math.abs(e.movementY) > 3) controllerSetActive(false);
  },
  true
);
addEventListener('gamepadconnected', () => {
  controller.uiDirty = true;
});
addEventListener('gamepaddisconnected', (event) => {
  controllerDisconnect(event.gamepad?.index);
  controller.uiDirty = true;
});
addEventListener('blur', () => controllerRelease());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) controllerRelease();
});
document.addEventListener('focusin', (event) => {
  const scope = controllerScope();
  if (scope?.contains(event.target)) controllerRememberFocus(scope, event.target);
});
{
  const section = document.createElement('section');
  section.className = 'controller-settings';
  section.innerHTML =
    '<header><span>CONTROLS</span><h3>Controller</h3></header><p id="controllerStatus" role="status">Connect a controller, then press a button.</p><p id="controllerGuide" class="controller-guide">Left stick moves. Right stick aims. Hold the Bolt trigger to fire. D-pad navigates menus; A confirms and B goes back. Menu pauses.</p><div class="controller-bindings">' +
    Object.entries(CONTROLLER_ACTIONS)
      .map(
        ([id, label]) =>
          '<div><span>' +
          label +
          '</span><button type="button" id="bind-' +
          id +
          '"></button></div>'
      )
      .join('') +
    '</div><label class="settings-row"><span>Stick dead zone<small>Increase this if your Ember moves while the stick is at rest.</small></span><input id="controllerDeadzone" type="range" min="0.08" max="0.35" step="0.01"><output id="controllerDeadzoneValue"></output></label><label class="settings-row"><span>Controller vibration</span><input id="controllerRumble" type="checkbox"></label><button class="btn" id="controllerDefaults" type="button">RESET CONTROLLER BUTTONS</button>';
  T('settingsSave').before(section);
  for (const action of Object.keys(CONTROLLER_ACTIONS))
    T('bind-' + action).addEventListener('click', () => {
      if (typeof keyboardCancelBinding === 'function') keyboardCancelBinding(false);
      if (!controller.pad) {
        toast('CONNECT A CONTROLLER', 'Press a button on your controller first.');
        return;
      }
      controller.binding = action;
      controllerRelease();
      controllerUpdateSettings();
    });
  T('controllerDeadzone').addEventListener('input', (e) => {
    save.controller = controllerPreferences();
    save.controller.deadzone = Number(e.target.value);
    T('controllerDeadzoneValue').textContent = Math.round(save.controller.deadzone * 100) + '%';
    saveNow();
  });
  T('controllerRumble').addEventListener('change', (e) => {
    save.controller = controllerPreferences();
    save.controller.rumble = e.target.checked;
    saveNow();
  });
  T('controllerDefaults').addEventListener('click', () => {
    save.controller = controllerPreferences({ bindings: CONTROLLER_DEFAULTS });
    controller.binding = null;
    saveNow();
    controllerUpdateSettings();
  });
  T('btnSettingsClose').addEventListener('click', () => {
    controller.binding = null;
    controllerRelease();
  });
  const hint = document.createElement('div');
  hint.id = 'controllerHint';
  hint.setAttribute('aria-hidden', 'true');
  document.body.appendChild(hint);
  const guide = document.createElement('div');
  guide.id = 'controllerMenuGuide';
  guide.hidden = true;
  guide.setAttribute('aria-hidden', 'true');
  document.body.appendChild(guide);
  const keyboard = document.createElement('div');
  keyboard.id = 'controllerKeyboard';
  keyboard.className = 'ov';
  keyboard.setAttribute('role', 'dialog');
  keyboard.setAttribute('aria-modal', 'true');
  keyboard.setAttribute('aria-labelledby', 'controllerKeyboardTitle');
  keyboard.innerHTML =
    '<section class="controller-keyboard-shell"><h3 id="controllerKeyboardTitle">Enter text</h3><input id="controllerKeyboardValue" readonly tabindex="-1" aria-label="Text to enter"><div id="controllerKeyboardKeys"></div><div class="controller-keyboard-actions"><button type="button" id="controllerKeyboardCase">UPPER / LOWER</button><button type="button" id="controllerKeyboardErase">DELETE</button><button type="button" id="controllerKeyboardClear">CLEAR</button><button type="button" id="controllerKeyboardCancel">CANCEL</button><button type="button" id="controllerKeyboardDone" class="primary">DONE</button></div></section>';
  document.body.appendChild(keyboard);
  for (const char of 'abcdefghijklmnopqrstuvwxyz0123456789-_. ') {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.controllerChar = char;
    button.textContent = char === ' ' ? 'SPACE' : char;
    button.addEventListener('click', () => controllerEditText(char));
    T('controllerKeyboardKeys').appendChild(button);
  }
  T('controllerKeyboardCase').addEventListener('click', () => {
    if (!controller.textEntry) return;
    controller.textEntry.uppercase = !controller.textEntry.uppercase;
    for (const key of T('controllerKeyboardKeys').querySelectorAll('[data-controller-char]'))
      key.textContent =
        key.dataset.controllerChar === ' '
          ? 'SPACE'
          : controller.textEntry.uppercase
            ? key.dataset.controllerChar.toUpperCase()
            : key.dataset.controllerChar;
  });
  T('controllerKeyboardErase').addEventListener('click', () => controllerEditText('backspace'));
  T('controllerKeyboardClear').addEventListener('click', () => controllerEditText('clear'));
  T('controllerKeyboardCancel').addEventListener('click', () => controllerCloseKeyboard(false));
  T('controllerKeyboardDone').addEventListener('click', () => controllerCloseKeyboard(true));
  keyboard.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        controllerCloseKeyboard(false);
      } else if (event.key === 'Tab') {
        const targets = controllerTargets(keyboard),
          first = targets[0],
          last = targets.at(-1);
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    },
    true
  );
  const audio = document.createElement('button');
  audio.id = 'controllerAudio';
  audio.className = 'btn';
  audio.hidden = true;
  audio.textContent = 'CLICK OR TAP ONCE TO ENABLE SOUND';
  audio.addEventListener('click', () => {
    initAudio();
    audio.hidden = true;
  });
  document.body.appendChild(audio);
  controller.canvasLabel = T('cv').getAttribute('aria-label') || 'The Seventh Ember';
}
