// Difference engine: builds the two element lists for a scene and
// decides whether a click lands on a difference that is still hiding.

import { activeDifferences } from './scene-definitions.js';

export function buildPanels(scene, difficultyKey) {
  const baseElements = scene.buildElements();
  const chosen = activeDifferences(scene, difficultyKey);
  const chosenByElement = new Map(chosen.map((diff) => [diff.el, diff]));

  const leftElements = baseElements.filter((el) => !el.ghost);
  const rightElements = [];
  baseElements.forEach((el, index) => {
    const diff = chosenByElement.get(index);
    if (el.ghost) {
      if (diff && diff.kind === 'add') rightElements.push(Object.assign({}, el));
      return;
    }
    if (!diff) {
      rightElements.push(Object.assign({}, el));
      return;
    }
    if (diff.kind === 'remove') return;
    const mutated = Object.assign({}, el);
    if (diff.kind === 'color') mutated.c = diff.to;
    if (diff.kind === 'move') { mutated.x += diff.dx || 0; mutated.y += diff.dy || 0; }
    if (diff.kind === 'resize') mutated.s = diff.to;
    if (diff.kind === 'flip') mutated.flip = !mutated.flip;
    if (diff.kind === 'count') mutated.n = diff.to;
    rightElements.push(mutated);
  });

  const differences = chosen.map((diff, order) => {
    const el = baseElements[diff.el];
    let x = el.x;
    let y = el.y;
    if (diff.kind === 'move') { x += (diff.dx || 0) / 2; y += (diff.dy || 0) / 2; }
    return {
      id: order,
      elementIndex: diff.el,
      kind: diff.kind,
      label: diff.label,
      x,
      y,
      radius: Math.max(34, 40 * (el.s || 1)),
      found: false,
    };
  });

  return { leftElements, rightElements, differences };
}

export function findDifferenceAt(differences, x, y, hitRadius) {
  let best = null;
  let bestDistance = Infinity;
  differences.forEach((diff) => {
    if (diff.found) return;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    const allowed = Math.max(hitRadius, diff.radius);
    if (distance <= allowed && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  });
  return best;
}

export function remainingCount(differences) {
  return differences.filter((diff) => !diff.found).length;
}

export function nextUnfoundDifference(differences) {
  const hiding = differences.filter((diff) => !diff.found);
  if (!hiding.length) return null;
  return hiding[Math.floor(Math.random() * hiding.length)];
}
