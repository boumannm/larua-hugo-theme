// Dark mode toggle. The initial theme is set by theme-init.js.
const STORAGE_KEY = 'larua-theme';
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

function store(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the choice lasts for this page view only.
  }
}

function hasStoredChoice() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

function apply(theme) {
  root.dataset.bsTheme = theme;
  for (const button of document.querySelectorAll('[data-theme-toggle]')) {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  }
}

apply(root.dataset.bsTheme === 'dark' ? 'dark' : 'light');

for (const button of document.querySelectorAll('[data-theme-toggle]')) {
  button.addEventListener('click', () => {
    const next = root.dataset.bsTheme === 'dark' ? 'light' : 'dark';
    apply(next);
    store(next);
  });
}

// Follow the system setting until the visitor picks a theme themselves.
media.addEventListener('change', (event) => {
  if (!hasStoredChoice()) {
    apply(event.matches ? 'dark' : 'light');
  }
});
