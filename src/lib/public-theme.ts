const storageKey = 'artphoria-theme';

export function mountThemeToggle(root: HTMLElement) {
  const button = root.querySelector<HTMLButtonElement>('#theme');
  const sun = root.querySelector<SVGCircleElement>('#sun');
  const rays = root.querySelector<SVGPathElement>('#rays');

  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    sun?.setAttribute('r', dark ? '7' : '4.2');
    if (rays) rays.style.opacity = dark ? '0' : '1';
    button?.setAttribute('aria-label', dark ? 'Gunakan tema terang' : 'Gunakan tema gelap');
    button?.setAttribute('aria-pressed', String(dark));
  };
  const toggle = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(storageKey, next); } catch { /* Storage may be unavailable. */ }
    sync();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey) return;
    document.documentElement.dataset.theme = event.newValue === 'dark' ? 'dark' : 'light';
    sync();
  };

  sync();
  button?.addEventListener('click', toggle);
  window.addEventListener('storage', onStorage);
  return () => {
    button?.removeEventListener('click', toggle);
    window.removeEventListener('storage', onStorage);
  };
}
