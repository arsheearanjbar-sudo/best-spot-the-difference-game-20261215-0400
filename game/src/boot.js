// Boot: wires the state, art, input, HUD, sound and overlays into
// one playable game, and runs the render + countdown loop.

import { DIFFICULTIES, SCENES } from './scene-definitions.js';
import { renderSceneToCanvas } from './scene-art.js';
import { findDifferenceAt, nextUnfoundDifference, remainingCount } from './difference-engine.js';
import {
  createGameState, startScene, registerFind, registerMistake, finishScene,
} from './game-state.js';
import {
  spawnSparkleBurst, spawnMistakeRipple, spawnFloatingPoints, updateEffects,
  drawFoundMarkers, drawPanelEffects, drawFloatingPoints, drawHintSpotlight,
  drawKeyboardCrosshair,
} from './effects.js';
import { drawMagnifierLoupe, clampMagnifierPosition } from './magnifier.js';
import { collectHudElements, updateHud } from './hud-render.js';
import { renderCampaignMap, renderVictorySummary } from './campaign-map.js';
import { attachPanelInput, attachKeyboardInput, moveCrosshair } from './input-controls.js';
import {
  playFindChime, playWrongThud, playHintShimmer, playVictoryFanfare,
  playClickTick, toggleAmbientPad, setSoundEnabled, isSoundEnabled,
} from './sound-effects.js';
import { requestedShot, stageScreenshot } from './screenshot-staging.js';

const state = createGameState();
const hud = collectHudElements();
const leftCanvas = document.getElementById('panel-left');
const rightCanvas = document.getElementById('panel-right');
const leftCtx = leftCanvas.getContext('2d');
const rightCtx = rightCanvas.getContext('2d');
const overlay = document.getElementById('overlay');
const overlaySections = {
  howto: document.getElementById('overlay-howto'),
  pause: document.getElementById('overlay-pause'),
  end: document.getElementById('overlay-end'),
};
const victoryElements = {
  victoryTitle: document.getElementById('victory-title'),
  victoryStars: document.getElementById('victory-stars'),
  victoryDetail: document.getElementById('victory-detail'),
  nextSceneButton: document.getElementById('next-scene-button'),
};
const campaignMap = document.getElementById('campaign-map');
const magnifierButton = document.getElementById('magnifier-button');
let magnifierSticky = false;
let frozenForShot = false;
let lastFrameTime = performance.now();

function rebuildPanelCanvases() {
  state.leftCanvas = renderSceneToCanvas(state.scene, state.leftElements);
  state.rightCanvas = renderSceneToCanvas(state.scene, state.rightElements);
}

function beginScene(sceneIndex, difficultyKey) {
  startScene(state, sceneIndex, difficultyKey || hud.difficultySelect.value);
  rebuildPanelCanvases();
  hideOverlay();
  updateHud(state, hud);
}

function showOverlay(sectionName) {
  overlay.hidden = false;
  Object.entries(overlaySections).forEach(([name, section]) => {
    section.hidden = name !== sectionName;
  });
}

function hideOverlay() {
  overlay.hidden = true;
  Object.values(overlaySections).forEach((section) => { section.hidden = true; });
}

function showEndOverlay(result) {
  renderVictorySummary(state, victoryElements, result);
  renderCampaignMap(state, campaignMap, (index) => {
    playClickTick();
    beginScene(index);
  });
  showOverlay('end');
}

function completeScene(won) {
  const result = finishScene(state, won);
  if (won) {
    playVictoryFanfare();
    state.differences.forEach((diff, index) => {
      window.setTimeout(() => spawnSparkleBurst(state, diff.x, diff.y), index * 110);
    });
  } else {
    playWrongThud();
  }
  updateHud(state, hud);
  window.setTimeout(() => showEndOverlay(result), won ? 850 : 350);
  return result;
}

function handleGuess(panel, x, y) {
  if (state.paused || state.finished || !overlay.hidden) return;
  state.crosshair.visible = false;
  const hitRadius = DIFFICULTIES[state.difficulty].hitRadius;
  const difference = findDifferenceAt(state.differences, x, y, hitRadius);
  if (difference) {
    const points = registerFind(state, difference);
    spawnSparkleBurst(state, difference.x, difference.y);
    spawnFloatingPoints(state, difference.x, difference.y, '+' + points);
    playFindChime(state.combo);
    if (state.hintTarget && state.hintTarget.differenceId === difference.id) {
      state.hintTarget = null;
    }
    if (remainingCount(state.differences) === 0) {
      updateHud(state, hud);
      completeScene(true);
      return;
    }
  } else {
    registerMistake(state);
    spawnMistakeRipple(state, x, y, panel);
    playWrongThud();
    if (state.timeLeft <= 0) {
      updateHud(state, hud);
      completeScene(false);
      return;
    }
  }
  updateHud(state, hud);
}

function useHint() {
  if (state.paused || state.finished || !overlay.hidden) return;
  if (state.hintsLeft <= 0) {
    state.message = 'No hints left — trust your eyes, detective.';
    updateHud(state, hud);
    return;
  }
  const target = nextUnfoundDifference(state.differences);
  if (!target) return;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  state.combo = 0;
  state.hintTarget = {
    differenceId: target.id, x: target.x, y: target.y,
    born: performance.now(), life: 4200,
  };
  state.message = 'Hint: look inside the shrinking ring… (−150)';
  playHintShimmer();
  updateHud(state, hud);
}

function setMagnifier(panel, x, y, active) {
  const clamped = clampMagnifierPosition(x, y);
  state.magnifier = { active, panel, x: clamped.x, y: clamped.y };
}

function toggleMagnifierSticky() {
  magnifierSticky = !magnifierSticky;
  magnifierButton.classList.toggle('button-active', magnifierSticky);
  if (magnifierSticky) {
    setMagnifier(state.magnifier.panel, state.magnifier.x, state.magnifier.y, true);
    state.message = 'Loupe on — move over either picture to compare up close.';
  } else {
    state.magnifier.active = false;
    state.message = 'Loupe away. Click a difference to mark it.';
  }
  updateHud(state, hud);
}

function togglePause() {
  if (state.finished) return;
  state.paused = !state.paused;
  if (state.paused) showOverlay('pause');
  else hideOverlay();
  playClickTick();
}

function drawPanel(ctx, panel, sourceCanvas, now) {
  ctx.setTransform(2, 0, 0, 2, 0, 0);
  ctx.clearRect(0, 0, 616, 560);
  if (sourceCanvas) ctx.drawImage(sourceCanvas, 0, 0, 616, 560);
  drawHintSpotlight(ctx, state, now);
  drawFoundMarkers(ctx, state.differences, now);
  drawPanelEffects(ctx, state, panel, now);
  drawFloatingPoints(ctx, state, now);
  drawKeyboardCrosshair(ctx, state, panel, now);
  if (state.magnifier.active) {
    drawMagnifierLoupe(
      ctx, sourceCanvas, state.magnifier.x, state.magnifier.y,
      panel === state.magnifier.panel ? '🔍 2.2×' : '',
    );
  }
}

function frame(now) {
  const deltaSeconds = Math.min(0.1, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  if (!state.paused && !state.finished && overlay.hidden && !frozenForShot) {
    state.timeLeft -= deltaSeconds;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      updateHud(state, hud);
      completeScene(false);
    } else if (Math.floor(state.timeLeft * 4) !== Math.floor((state.timeLeft + deltaSeconds) * 4)) {
      updateHud(state, hud);
    }
  }
  if (state.hintTarget && now - state.hintTarget.born > state.hintTarget.life) {
    state.hintTarget = null;
  }
  updateEffects(state, now);
  drawPanel(leftCtx, 'left', state.leftCanvas, now);
  drawPanel(rightCtx, 'right', state.rightCanvas, now);
  window.requestAnimationFrame(frame);
}

const panelHandlers = {
  onGuess: handleGuess,
  onMagnifier: (panel, x, y, active) => setMagnifier(panel, x, y, active || magnifierSticky),
  onHover: (panel, x, y) => {
    if (magnifierSticky) setMagnifier(panel, x, y, true);
  },
  onHoverEnd: () => {},
};
attachPanelInput(leftCanvas, 'left', panelHandlers);
attachPanelInput(rightCanvas, 'right', panelHandlers);

attachKeyboardInput({
  onKey: (key, event) => {
    if (key.startsWith('arrow') || key === 'tab') {
      if (key === 'tab') event.preventDefault();
      moveCrosshair(state, key);
    } else if (key === 'enter' || key === ' ') {
      if (state.crosshair.visible) {
        handleGuess(state.crosshair.panel, state.crosshair.x, state.crosshair.y);
      }
    } else if (key === 'h') {
      useHint();
    } else if (key === 'm') {
      toggleMagnifierSticky();
    } else if (key === 'p' || key === 'escape') {
      if (!overlay.hidden && !state.paused) hideOverlay();
      else togglePause();
    }
  },
});

document.getElementById('hint-button').addEventListener('click', useHint);
magnifierButton.addEventListener('click', toggleMagnifierSticky);
document.getElementById('pause-button').addEventListener('click', togglePause);
document.getElementById('restart-button').addEventListener('click', () => {
  playClickTick();
  beginScene(state.sceneIndex);
});
document.getElementById('howto-button').addEventListener('click', () => showOverlay('howto'));
document.getElementById('howto-close').addEventListener('click', () => { playClickTick(); hideOverlay(); });
document.getElementById('pause-resume').addEventListener('click', togglePause);
document.getElementById('pause-restart').addEventListener('click', () => {
  state.paused = false;
  beginScene(state.sceneIndex);
});
document.getElementById('map-button').addEventListener('click', () => {
  renderVictorySummary(state, victoryElements, { stars: state.starsByScene[state.sceneIndex], timeBonus: 0 });
  victoryElements.victoryTitle.textContent = '🗺 Campaign Map';
  victoryElements.victoryDetail.textContent =
    'Five scenes, ' + SCENES.reduce((sum, scene) => sum + scene.baseDifferences, 0) +
    ' differences on Detective. Pick an unlocked scene:';
  victoryElements.nextSceneButton.style.display = 'none';
  renderCampaignMap(state, campaignMap, (index) => beginScene(index));
  showOverlay('end');
});
document.getElementById('next-scene-button').addEventListener('click', () => {
  const next = state.sceneIndex >= SCENES.length - 1 ? 0 : state.sceneIndex + 1;
  beginScene(next);
});
document.getElementById('replay-button').addEventListener('click', () => beginScene(state.sceneIndex));
document.getElementById('end-close').addEventListener('click', hideOverlay);
hud.difficultySelect.addEventListener('change', () => beginScene(state.sceneIndex, hud.difficultySelect.value));

const soundButton = document.getElementById('sound-button');
soundButton.addEventListener('click', () => {
  const next = !isSoundEnabled();
  setSoundEnabled(next);
  soundButton.textContent = next ? '🔊 Sound' : '🔇 Muted';
  soundButton.classList.toggle('button-active', !next);
});
const ambientButton = document.getElementById('ambient-button');
ambientButton.addEventListener('click', () => {
  const playing = toggleAmbientPad();
  ambientButton.classList.toggle('button-active', playing);
  ambientButton.textContent = playing ? '🎵 Ambience on' : '🎵 Ambience';
});

// Screenshot staging API: poses the genuine game state for ?shot=1..4.
const stagingApi = {
  startScene: (sceneIndex, difficultyKey) => {
    hud.difficultySelect.value = difficultyKey;
    beginScene(sceneIndex, difficultyKey);
  },
  markFoundSilently: (index) => {
    if (state.differences[index]) state.differences[index].found = true;
    updateHud(state, hud);
  },
  spawnCelebrationAt: (index) => {
    const diff = state.differences[index];
    if (!diff) return;
    spawnSparkleBurst(state, diff.x, diff.y);
    spawnFloatingPoints(state, diff.x, diff.y, '+' + (100 + (state.combo - 1) * 25));
  },
  showHintOn: (index, shrinkPartway) => {
    const diff = state.differences[index];
    if (!diff) return;
    state.hintTarget = {
      differenceId: diff.id, x: diff.x, y: diff.y,
      born: performance.now() - (shrinkPartway ? 1750 : 0), life: 4200,
    };
  },
  showMagnifierAt: (x, y) => setMagnifier('right', x, y, true),
  completeSceneForShot: () => {
    const result = finishScene(state, true);
    state.score = 2380;
    showEndOverlay(result);
    updateHud(state, hud);
  },
};

const sceneParam = Number(new URLSearchParams(window.location.search).get('scene') || '1');
beginScene(Math.max(0, Math.min(SCENES.length - 1, sceneParam - 1)), 'detective');
const shot = requestedShot();
if (shot) {
  frozenForShot = true;
  stageScreenshot(state, shot, stagingApi);
  updateHud(state, hud);
}
window.requestAnimationFrame(frame);
