const root = document.documentElement;
const tabs = [...document.querySelectorAll('.tab')];
const panels = [...document.querySelectorAll('[data-panel-content]')];
const themeToggle = document.querySelector('.theme-toggle');

function setPanel(name) {
  const next = panels.find((panel) => panel.dataset.panelContent === name);
  if (!next || next.classList.contains('is-active')) return;
  const current = panels.find((panel) => panel.classList.contains('is-active'));
  if (current) {
    current.classList.add('is-exiting');
    window.setTimeout(() => {
      current.hidden = true;
      current.classList.remove('is-active', 'is-exiting');
    }, 360);
  }
  next.hidden = false;
  requestAnimationFrame(() => next.classList.add('is-active'));
  tabs.forEach((tab) => {
    const active = tab.dataset.panel === name;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => setPanel(tab.dataset.panel));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    event.preventDefault();
    const nextIndex = event.key === 'ArrowRight' ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    setPanel(tabs[nextIndex].dataset.panel);
  });
});

document.querySelectorAll('[data-go]').forEach((button) => button.addEventListener('click', () => setPanel(button.dataset.go)));
