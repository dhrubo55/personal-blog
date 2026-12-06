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
const updateTopLink = () => { topLink.hidden = window.scrollY < 600; };
updateTopLink();
window.addEventListener("scroll", updateTopLink, { passive: true });
window.addEventListener("pageshow", updateTopLink);
