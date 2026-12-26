// Also handles direct links into a closed experiment from the PDF.
function setupCasePage(project) {
  const pages = [...document.querySelectorAll('[data-page]')];
  const progress = document.querySelector('.progress');
  let current;
  let anchors = [];
  let sections = [];

  function update() {
    const range = document.documentElement.scrollHeight - innerHeight;
    const percent = range > 0 ? Math.max(0, Math.min(100, scrollY / range * 100)) : 0;
    progress.style.width = percent + '%';
    if (!sections.length) return;
    let active = current.id;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= 155) active = section.id;
    }
    for (const a of anchors) {
      const on = a.hash === '#' + active;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
  }

  function route(moveFocus = false) {
    const target = document.getElementById(location.hash.slice(1)) || pages[0];
    current = target.closest('[data-page]') || pages[0];
    pages.forEach(p => p.hidden = p !== current);
    // Start at the destination itself: #query and #k-scenario are details elements.
    for (let node = target; node; node = node.parentElement) {
      if (node.tagName === 'DETAILS') node.open = true;
    }
    anchors = [...current.querySelectorAll('.sidebar a[href^="#"]')];
    sections = [...current.querySelectorAll('.case-section')];
    for (const a of document.querySelectorAll('.nav a[href^="#"]')) {
      if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    const topic = current.querySelector('.case-start')?.textContent.replace('↑ ', '');
    document.title = [topic, project, '문성호'].filter(Boolean).join(' | ');
    requestAnimationFrame(() => {
      if (target === current || !current.contains(target)) {
        window.scrollTo({top: 0, behavior: 'instant'});
      } else {
        target.scrollIntoView({block: 'start', behavior: 'instant'});
      }
      if (moveFocus && current.contains(target)) {
        const heading = target.matches('details') ? target.querySelector('summary') :
          target.querySelector('h1,h2,h3') || target;
        if (!heading.matches('input,button,a,select,textarea,summary')) heading.tabIndex = -1;
        heading.focus({preventScroll: true});
      }
      update();
    });
  }

  let keyboard = false;
  window.addEventListener('keydown', () => keyboard = true);
  window.addEventListener('pointerdown', () => keyboard = false);
  window.addEventListener('hashchange', () => route(keyboard));
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
      event.preventDefault();
      route(keyboard);
    }
  });
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  document.querySelectorAll('details').forEach(d => d.addEventListener('toggle', update));
  route();
  return update;
}
