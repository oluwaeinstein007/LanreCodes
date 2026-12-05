/**
 * Smooth-scrolls to a section on the home page. From any other route it navigates to `/#id`.
 * Returns true when it scrolled in place.
 */
export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id);
  if (el) {
    const reduce = document.documentElement.dataset.reduceMotion === 'true';
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', id === 'hero' ? window.location.pathname : `#${id}`);
    return true;
  }
  window.location.href = id === 'hero' ? '/' : `/#${id}`;
  return false;
}
