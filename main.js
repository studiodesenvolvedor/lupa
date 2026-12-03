(() => {
  const intro = document.getElementById('intro');
  const skipIntro = document.getElementById('skipIntro');
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const alreadyPlayed = sessionStorage.getItem('tvlupa-intro-played') === 'true';

  const closeIntro = () => {
    if (!intro || intro.classList.contains('is-hidden')) return;
    intro.classList.add('is-hidden');
    sessionStorage.setItem('tvlupa-intro-played', 'true');
    window.setTimeout(() => intro.remove(), 750);
  };

  if (alreadyPlayed || reducedMotion) {
    closeIntro();
  } else {
    window.setTimeout(closeIntro, 3350);
    skipIntro?.addEventListener('click', closeIntro);
  }

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    menuToggle.setAttribute('aria-label', expanded ? 'Abrir menu' : 'Fechar menu');
    mainNav?.classList.toggle('is-open', !expanded);
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      menuToggle?.setAttribute('aria-label', 'Abrir menu');
    });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  const privacyLink = document.getElementById('privacyLink');
  const privacyNote = document.getElementById('privacyNote');
  privacyLink?.addEventListener('click', (event) => {
    event.preventDefault();
    privacyNote.hidden = !privacyNote.hidden;
    privacyLink.setAttribute('aria-expanded', String(!privacyNote.hidden));
    if (!privacyNote.hidden) privacyNote.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  });
})();
