// Input controls: click either panel to mark a difference, hold and
// drag (or press M) for the magnifier loupe, arrow keys + Enter for
// full keyboard play, H for a hint and P to pause.

import { PANEL_WIDTH, PANEL_HEIGHT } from './scene-definitions.js';
import { clampMagnifierPosition } from './magnifier.js';

export function panelPointFromEvent(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_WIDTH,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_HEIGHT,
  };
}

export function attachPanelInput(canvas, panel, handlers) {
  let pressPoint = null;
  let pressTime = 0;
  let draggingLoupe = false;

  canvas.addEventListener('pointerdown', (event) => {
    canvas.setPointerCapture(event.pointerId);
    pressPoint = panelPointFromEvent(canvas, event);
    pressTime = performance.now();
    draggingLoupe = false;
  });

  canvas.addEventListener('pointermove', (event) => {
    const point = panelPointFromEvent(canvas, event);
    handlers.onHover(panel, point.x, point.y);
    if (!pressPoint) return;
    const moved = Math.hypot(point.x - pressPoint.x, point.y - pressPoint.y);
    if (moved > 14 || performance.now() - pressTime > 260) {
      draggingLoupe = true;
      const clamped = clampMagnifierPosition(point.x, point.y);
      handlers.onMagnifier(panel, clamped.x, clamped.y, true);
    }
  });

  canvas.addEventListener('pointerup', (event) => {
    const point = panelPointFromEvent(canvas, event);
    if (draggingLoupe) {
      handlers.onMagnifier(panel, point.x, point.y, false);
    } else if (pressPoint) {
      handlers.onGuess(panel, point.x, point.y);
    }
    pressPoint = null;
    draggingLoupe = false;
  });

  canvas.addEventListener('pointerleave', () => {
    handlers.onHoverEnd(panel);
  });
}

export function attachKeyboardInput(handlers) {
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
      event.preventDefault();
    }
    handlers.onKey(key, event);
  });
}

export function moveCrosshair(state, key) {
  const step = 26;
  const crosshair = state.crosshair;
  crosshair.visible = true;
  if (key === 'arrowleft') crosshair.x -= step;
  if (key === 'arrowright') crosshair.x += step;
  if (key === 'arrowup') crosshair.y -= step;
  if (key === 'arrowdown') crosshair.y += step;
  if (crosshair.x < 16) { crosshair.panel = 'left'; crosshair.x = 16; }
  if (crosshair.x > PANEL_WIDTH - 16) { crosshair.panel = 'right'; crosshair.x = PANEL_WIDTH - 16; }
  crosshair.y = Math.max(16, Math.min(PANEL_HEIGHT - 16, crosshair.y));
  if (key === 'tab') {
    crosshair.panel = crosshair.panel === 'left' ? 'right' : 'left';
  }
  return crosshair;
}
