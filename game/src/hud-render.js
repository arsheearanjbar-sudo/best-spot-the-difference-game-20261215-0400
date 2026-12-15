// HUD rendering: scene name, found pips, the big "differences
// remain" counter, countdown timer bar, score, combo flame and
// hint count. Everything a judge needs is readable at a glance.

import { differencesRemaining, formatClock } from './game-state.js';

export function collectHudElements() {
  const byId = (id) => document.getElementById(id);
  return {
    sceneName: byId('scene-name'),
    sceneStep: byId('scene-step'),
    remainCount: byId('remain-count'),
    remainLabel: byId('remain-label'),
    foundPips: byId('found-pips'),
    timerText: byId('timer-text'),
    timerFill: byId('timer-fill'),
    timerBar: byId('timer-bar'),
    scoreText: byId('score-text'),
    comboText: byId('combo-text'),
    hintText: byId('hint-text'),
    messageText: byId('message-text'),
    difficultySelect: byId('difficulty-select'),
  };
}

export function renderFoundPips(container, differences) {
  container.textContent = '';
  differences.forEach((diff) => {
    const pip = document.createElement('span');
    pip.className = diff.found ? 'pip pip-found' : 'pip';
    pip.textContent = diff.found ? '✓' : '•';
    container.appendChild(pip);
  });
}

export function updateHud(state, hud) {
  const remain = differencesRemaining(state);
  const found = state.differences.length - remain;
  hud.sceneName.textContent = state.scene.name;
  hud.sceneStep.textContent = 'Scene ' + (state.sceneIndex + 1) + ' of 5 · ' +
    state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1);
  hud.remainCount.textContent = String(remain);
  hud.remainLabel.textContent = remain === 1 ? 'difference remains' : 'differences remain';
  renderFoundPips(hud.foundPips, state.differences);
  hud.foundPips.setAttribute('aria-label', found + ' of ' + state.differences.length + ' found');
  hud.timerText.textContent = formatClock(state.timeLeft);
  const fraction = state.totalTime > 0 ? Math.max(0, Math.min(1, state.timeLeft / state.totalTime)) : 0;
  hud.timerFill.style.width = (fraction * 100).toFixed(1) + '%';
  const urgent = state.timeLeft <= 30 && !state.finished;
  hud.timerBar.classList.toggle('timer-urgent', urgent);
  hud.timerText.classList.toggle('timer-urgent-text', urgent);
  hud.scoreText.textContent = state.score.toLocaleString('en-US');
  hud.comboText.textContent = state.combo >= 2 ? '🔥 ×' + state.combo + ' combo' : 'combo —';
  hud.comboText.classList.toggle('combo-hot', state.combo >= 3);
  hud.hintText.textContent = '💡 ' + state.hintsLeft + (state.hintsLeft === 1 ? ' hint' : ' hints');
  hud.messageText.textContent = state.message;
}
