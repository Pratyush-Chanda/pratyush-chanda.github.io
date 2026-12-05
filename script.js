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

const systemTheme = window.matchMedia?.('(prefers-color-scheme: dark)');
const storedTheme = localStorage.getItem('pratyush-theme-mode');
let themeMode = storedTheme === 'dark' || storedTheme === 'light' ? storedTheme : 'system';

function systemThemeName() {
  return systemTheme?.matches ? 'dark' : 'light';
}

function applyTheme() {
  const theme = themeMode === 'system' ? systemThemeName() : themeMode;
  root.dataset.theme = theme;
  root.dataset.themeMode = themeMode;
  syncThemeLabel();
}

function syncThemeLabel() {
  const dark = root.dataset.theme === 'dark';
  const followsSystem = themeMode === 'system';
  themeToggle?.setAttribute('aria-label', followsSystem ? 'Using system light/dark mode' : dark ? 'Switch to light mode' : 'Switch to dark mode');
  if (themeToggle) themeToggle.querySelector('.theme-icon').textContent = followsSystem ? '◐' : dark ? '☼' : '◑';
}

themeToggle?.addEventListener('click', () => {
  themeMode = root.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('pratyush-theme-mode', themeMode);
  applyTheme();
});

systemTheme?.addEventListener?.('change', () => {
  if (themeMode === 'system') applyTheme();
});

applyTheme();
