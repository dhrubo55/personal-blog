const themeToggle = document.getElementById('theme-toggle');
themeToggle.hidden = false;

function updateThemeLabel() {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
  themeToggle.title = `Switch to ${nextTheme} theme`;
}

updateThemeLabel();
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try { localStorage.setItem('pref-theme', nextTheme); } catch { /* The theme still works when storage is blocked. */ }
  updateThemeLabel();
});

const topLink = document.querySelector(".combined-top-link");
const updateTopLink = () => {
  const visible = window.scrollY >= 600 || document.activeElement === topLink;
  if (topLink.dataset.visible === String(visible)) return;
  topLink.dataset.visible = String(visible);
  topLink.inert = !visible;
  topLink.setAttribute('aria-hidden', String(!visible));
};
updateTopLink();
topLink.hidden = false;
topLink.addEventListener('blur', updateTopLink);
window.addEventListener("scroll", updateTopLink, { passive: true });
window.addEventListener("pageshow", updateTopLink);

// Keyboard navigation gets immediate feedback, including scroll-triggered controls.
document.addEventListener('keydown', () => { document.body.dataset.motionInput = 'keyboard'; });
const usePointerMotion = () => { delete document.body.dataset.motionInput; };
document.addEventListener('pointerdown', usePointerMotion, { passive: true });
window.addEventListener('wheel', usePointerMotion, { passive: true });
