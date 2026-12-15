// Campaign map: five scenes along a lantern-lit path, each with its
// star rating and lock state, plus the scene-complete celebration.

import { SCENES } from './scene-definitions.js';

export function starRowText(stars) {
  return '★'.repeat(stars) + '☆'.repeat(Math.max(0, 3 - stars));
}

export function renderCampaignMap(state, container, onPickScene) {
  container.textContent = '';
  SCENES.forEach((scene, index) => {
    const unlocked = index < state.unlockedScenes;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'map-card' + (index === state.sceneIndex ? ' map-card-current' : '') +
      (unlocked ? '' : ' map-card-locked');
    card.disabled = !unlocked;
    const number = document.createElement('span');
    number.className = 'map-card-number';
    number.textContent = unlocked ? String(index + 1) : '🔒';
    const title = document.createElement('span');
    title.className = 'map-card-title';
    title.textContent = scene.name;
    const subtitle = document.createElement('span');
    subtitle.className = 'map-card-subtitle';
    subtitle.textContent = unlocked
      ? scene.baseDifferences + ' differences · ' + scene.subtitle
      : 'Finish the previous scene to unlock';
    const stars = document.createElement('span');
    stars.className = 'map-card-stars';
    stars.textContent = starRowText(state.starsByScene[index] || 0);
    card.append(number, title, subtitle, stars);
    if (unlocked) card.addEventListener('click', () => onPickScene(index));
    container.appendChild(card);
    if (index < SCENES.length - 1) {
      const link = document.createElement('span');
      link.className = 'map-link';
      link.textContent = '···';
      container.appendChild(link);
    }
  });
}

export function renderVictorySummary(state, elements, result) {
  elements.victoryTitle.textContent = state.won ? 'Scene Complete!' : 'The Lanterns Dimmed';
  elements.victoryStars.textContent = state.won ? starRowText(result.stars) : '☆☆☆';
  const found = state.differences.filter((diff) => diff.found).length;
  elements.victoryDetail.textContent = state.won
    ? 'All ' + state.differences.length + ' differences found · ' + state.mistakes +
      (state.mistakes === 1 ? ' mistake · ' : ' mistakes · ') + state.hintsUsed + ' hints · best combo ×' + Math.max(1, state.bestCombo) +
      ' · time bonus +' + result.timeBonus
    : 'You found ' + found + ' of ' + state.differences.length + ' differences. ' +
      'The rest are still hiding in ' + state.scene.name + '.';
  elements.nextSceneButton.textContent = state.sceneIndex >= SCENES.length - 1
    ? 'Play Again from Scene 1'
    : 'Next Scene →';
  elements.nextSceneButton.style.display = state.won ? '' : 'none';
}
