function finishBoot() {
  const root = document.documentElement;
  const screen = T('bootScreen');
  const reveal = () => {
    root.classList.remove('booting');
    root.classList.add('boot-ready');
    if (!screen) return;
    const remove = () => screen.remove();
    screen.addEventListener('transitionend', remove, { once: true });
    setTimeout(remove, 650);
  };
  requestAnimationFrame(() => requestAnimationFrame(reveal));
}

try {
  installGuardianModes();
  init();
  finishBoot();
} catch (error) {
  const message = document.querySelector('#bootScreen .boot-status');
  if (message) message.textContent = 'COULD NOT START. RELOAD TO TRY AGAIN.';
  throw error;
}
