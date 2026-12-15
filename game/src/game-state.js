// Game state: one plain object the whole game reads and writes,
// plus the rules for starting a scene and scoring a find.

import { SCENES, DIFFICULTIES, sceneByIndex } from './scene-definitions.js';
import { buildPanels, remainingCount } from './difference-engine.js';

export function createGameState() {
  return {
    sceneIndex: 0,
    difficulty: 'detective',
    scene: SCENES[0],
    differences: [],
    leftCanvas: null,
    rightCanvas: null,
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    timeLeft: 180,
    totalTime: 180,
    paused: false,
    finished: false,
    won: false,
    startedAt: 0,
    elapsedBeforePause: 0,
    hintTarget: null,
    magnifier: { active: false, panel: 'left', x: 308, y: 280 },
    crosshair: { visible: false, panel: 'left', x: 308, y: 280 },
    effects: [],
    floaters: [],
    starsByScene: [0, 0, 0, 0, 0],
    unlockedScenes: 1,
    message: 'Find every difference before the lanterns dim.',
    lastFindLabel: '',
  };
}

export function startScene(state, sceneIndex, difficultyKey) {
  state.sceneIndex = Math.max(0, Math.min(SCENES.length - 1, sceneIndex));
  state.difficulty = difficultyKey || state.difficulty;
  state.scene = sceneByIndex(state.sceneIndex);
  const panels = buildPanels(state.scene, state.difficulty);
  state.differences = panels.differences;
  state.leftElements = panels.leftElements;
  state.rightElements = panels.rightElements;
  const difficulty = DIFFICULTIES[state.difficulty];
  state.totalTime = Math.round(state.scene.seconds * difficulty.timeFactor);
  state.timeLeft = state.totalTime;
  state.combo = 0;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.paused = false;
  state.finished = false;
  state.won = false;
  state.hintTarget = null;
  state.effects = [];
  state.floaters = [];
  state.crosshair.visible = false;
  state.magnifier.active = false;
  state.message = state.differences.length + ' differences are hiding here.';
  state.lastFindLabel = '';
  return state;
}

export function differencesRemaining(state) {
  return remainingCount(state.differences);
}

export function registerFind(state, difference) {
  difference.found = true;
  state.combo += 1;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const points = 100 + (state.combo - 1) * 25;
  state.score += points;
  state.lastFindLabel = difference.label;
  state.message = difference.label + '  +' + points;
  return points;
}

export function registerMistake(state) {
  state.mistakes += 1;
  state.combo = 0;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.message = 'Not a difference — five seconds lost.';
}

export function starRatingForScene(state) {
  if (!state.won) return 0;
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 2) stars = 2;
  if (state.mistakes <= 1 && state.hintsUsed === 0 && state.timeLeft > state.totalTime * 0.25) stars = 3;
  return stars;
}

export function finishScene(state, won) {
  state.finished = true;
  state.won = won;
  if (won) {
    const timeBonus = Math.round(state.timeLeft) * 2;
    state.score += timeBonus;
    const stars = starRatingForScene(state);
    state.starsByScene[state.sceneIndex] = Math.max(state.starsByScene[state.sceneIndex], stars);
    state.unlockedScenes = Math.max(state.unlockedScenes, Math.min(SCENES.length, state.sceneIndex + 2));
    state.message = 'Scene complete! Time bonus +' + timeBonus;
    return { stars, timeBonus };
  }
  state.message = 'The lanterns dimmed. The remaining differences stay hidden — try again.';
  return { stars: 0, timeBonus: 0 };
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(whole / 60);
  const rest = whole % 60;
  return minutes + ':' + String(rest).padStart(2, '0');
}
