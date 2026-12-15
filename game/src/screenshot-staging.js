// Screenshot staging: ?shot=1..4 poses the real game in four
// deterministic mid-hunt states so the entry screenshots are honest
// renders of this code — markers on both panels, differences still
// hiding, the counter, timer, hints, loupe and campaign map.

export function requestedShot() {
  const params = new URLSearchParams(window.location.search);
  const shot = Number(params.get('shot') || '0');
  return shot >= 1 && shot <= 4 ? shot : 0;
}

export function stageScreenshot(state, shot, api) {
  if (shot === 1) {
    // Cover: the conservatory mid-hunt, four found, three still hiding.
    api.startScene(0, 'detective');
    state.score = 1450;
    state.combo = 4;
    state.bestCombo = 4;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.timeLeft = 112;
    [0, 1, 3, 5].forEach((index) => api.markFoundSilently(index));
    state.message = 'Red book turned teal  +175';
    api.spawnCelebrationAt(5);
  } else if (shot === 2) {
    // A different scene mid-hunt: Dawn Harbor, three found, five hiding.
    api.startScene(1, 'detective');
    state.score = 980;
    state.combo = 3;
    state.bestCombo = 3;
    state.hintsLeft = 3;
    state.timeLeft = 141;
    [0, 3, 5].forEach((index) => api.markFoundSilently(index));
    state.message = 'A violet fish appeared  +150';
    api.spawnCelebrationAt(5);
  } else if (shot === 3) {
    // Magnifier loupe and hint spotlight working together.
    api.startScene(3, 'detective');
    state.score = 1620;
    state.combo = 2;
    state.bestCombo = 5;
    state.hintsLeft = 1;
    state.hintsUsed = 2;
    state.timeLeft = 96;
    [0, 2, 5, 7].forEach((index) => api.markFoundSilently(index));
    state.message = 'Hint: inside the shrinking ring…';
    api.showHintOn(3, true);
    api.showMagnifierAt(308, 414);
  } else if (shot === 4) {
    // Scene complete: stars, summary and the campaign map.
    api.startScene(0, 'detective');
    state.score = 2380;
    state.combo = 7;
    state.bestCombo = 7;
    state.hintsLeft = 3;
    state.hintsUsed = 0;
    state.mistakes = 1;
    state.timeLeft = 74;
    state.differences.forEach((diff, index) => api.markFoundSilently(index));
    state.starsByScene = [3, 2, 0, 0, 0];
    state.unlockedScenes = 3;
    api.completeSceneForShot();
  }
}
