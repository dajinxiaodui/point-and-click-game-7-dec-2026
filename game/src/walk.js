// The Last Light — walking: Pip strolls to wherever the player clicks.
// The stage is 1280x720; Pip's feet stay on the path band (y 460..660).

export function createWalker(pipEl) {
  const PATH_TOP = 460;
  const PATH_BOTTOM = 600; // the bottom bar covers the scene below this
  const position = { x: 640, y: 520 };
  let walking = false;
  let arrivalTimer = null;

  function clamp(point) {
    return {
      x: Math.max(60, Math.min(1220, point.x)),
      y: Math.max(PATH_TOP, Math.min(PATH_BOTTOM, point.y)),
    };
  }

  function place(point) {
    const at = clamp(point);
    position.x = at.x;
    position.y = at.y;
    pipEl.style.left = `${at.x}px`;
    pipEl.style.top = `${at.y}px`;
  }

  // Walk to a point, then call done. The CSS transition does the moving;
  // the timer fires a little after it so the arrival lands on the spot.
  function walkTo(point, done) {
    const at = clamp(point);
    const dx = at.x - position.x;
    const dy = at.y - position.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 8) {
      place(at);
      if (done) done();
      return;
    }
    pipEl.classList.toggle('face-left', dx < 0);
    pipEl.classList.add('walking');
    walking = true;
    if (arrivalTimer !== null) clearTimeout(arrivalTimer);
    place(at);
    const duration = Math.min(1400, 350 + distance * 1.1);
    pipEl.style.transitionDuration = `${duration}ms`;
    arrivalTimer = setTimeout(() => {
      pipEl.classList.remove('walking');
      walking = false;
      if (done) done();
    }, duration + 60);
  }

  function isWalking() {
    return walking;
  }

  return { place, walkTo, isWalking, position };
}
