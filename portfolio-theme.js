(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const key = 'livia-theme';
  let choice;
  try { choice = localStorage.getItem(key); } catch {}
  function apply() {
    const dark = choice === 'dark' || (choice !== 'light' && systemTheme.matches);
    root.classList.toggle('dark', dark);
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.getElementById('portfolio-theme');
    if (!button) return;
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('portfolio-theme')?.addEventListener('click', () => {
      choice = root.classList.contains('dark') ? 'light' : 'dark';
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    });
  });
  systemTheme.addEventListener('change', apply);
})();
