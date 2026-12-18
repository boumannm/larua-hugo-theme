// Inlined in <head> (see _partials/head.html) so the colour scheme is set
// before the first paint and the page never flashes the wrong theme.
// js.Build wraps this file in an IIFE, so nothing leaks into the global scope.
// The toggle button itself is handled by larua.js.
let stored = null;
try {
  stored = localStorage.getItem('larua-theme');
} catch {
  // Storage can be blocked (private mode, strict cookie settings).
}
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
document.documentElement.dataset.bsTheme = stored || (prefersDark ? 'dark' : 'light');
