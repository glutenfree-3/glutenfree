// Touch-only navigation on decorative hero surfaces. Native vertical pan and pinch zoom remain enabled in CSS.
function bindHeroSwipe(surface, onStep) {
  let start;
  surface.addEventListener('pointerdown', event => {
    start = undefined;
    if (!event.isPrimary || event.button !== 0 || !['touch', 'pen'].includes(event.pointerType) ||
        event.target.closest('a, button, input, textarea, select, [contenteditable], [role="button"]')) return;
    start = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  surface.addEventListener('pointercancel', event => {
    if (event.pointerId === start?.id) start = undefined;
  });
  surface.addEventListener('pointerup', event => {
    if (event.pointerId !== start?.id) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    start = undefined;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.4) onStep(dx < 0 ? 1 : -1);
  });
}
