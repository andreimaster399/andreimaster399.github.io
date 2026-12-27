const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const glassButtons = document.querySelectorAll('.primary-button, .github-button, .project-link');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const button of glassButtons) {
  if (reducedMotion.matches) continue;

  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    button.classList.add('is-pressed');
    button.setPointerCapture(event.pointerId);
  });

  button.addEventListener('pointermove', (event) => {
    if (!button.classList.contains('is-pressed')) return;
    const rect = button.getBoundingClientRect();
    const offset = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const stretch = Math.max(-1, Math.min(1, offset));
    button.style.setProperty('--pull', `${stretch * 8}px`);
    button.style.setProperty('--stretch', String(1.09 + Math.abs(stretch) * 0.08));
  });

  const release = () => {
    button.classList.remove('is-pressed');
    button.style.removeProperty('--pull');
    button.style.removeProperty('--stretch');
  };
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  button.addEventListener('blur', release);
}
