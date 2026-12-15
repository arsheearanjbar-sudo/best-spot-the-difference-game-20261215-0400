// Effects: the satisfying feedback layer — gold rings on found
// differences, sparkle bursts, red mistake ripples, floating points,
// the shrinking hint spotlight and the keyboard crosshair.

export function spawnSparkleBurst(state, x, y) {
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 34 + Math.random() * 78;
    state.effects.push({
      kind: 'sparkle', x, y,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 26,
      born: performance.now(), life: 720 + Math.random() * 320,
      size: 2 + Math.random() * 3.4,
      colour: ['#ffd166', '#fff3c4', '#ffb347', '#ff8fab'][i % 4],
    });
  }
  state.effects.push({ kind: 'ring', x, y, born: performance.now(), life: 620, colour: '#ffd166' });
}

export function spawnMistakeRipple(state, x, y, panel) {
  state.effects.push({ kind: 'mistake', x, y, panel, born: performance.now(), life: 700 });
}

export function spawnFloatingPoints(state, x, y, text) {
  state.floaters.push({ x, y, text, born: performance.now(), life: 1250 });
}

export function updateEffects(state, now) {
  state.effects = state.effects.filter((effect) => now - effect.born < effect.life);
  state.floaters = state.floaters.filter((floater) => now - floater.born < floater.life);
}

export function drawFoundMarkers(ctx, differences, now) {
  differences.forEach((diff) => {
    if (!diff.found) return;
    const pulse = 1 + Math.sin(now / 320 + diff.id) * 0.045;
    const radius = 34 * pulse;
    ctx.save();
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(30,20,10,0.55)';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, radius + 3, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#ffd166';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#fff7dd';
    ctx.beginPath(); ctx.arc(diff.x, diff.y, radius - 6, 0, Math.PI * 2); ctx.stroke();
    // Check badge at the top of the ring.
    ctx.beginPath(); ctx.arc(diff.x + radius * 0.72, diff.y - radius * 0.72, 12, 0, Math.PI * 2);
    ctx.fillStyle = '#2fae72'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = '#fff7dd'; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const bx = diff.x + radius * 0.72;
    const by = diff.y - radius * 0.72;
    ctx.beginPath();
    ctx.moveTo(bx - 6, by);
    ctx.lineTo(bx - 1.5, by + 5);
    ctx.lineTo(bx + 6.5, by - 5.5);
    ctx.stroke();
    ctx.restore();
  });
}

export function drawPanelEffects(ctx, state, panel, now) {
  state.effects.forEach((effect) => {
    const age = (now - effect.born) / effect.life;
    if (age < 0 || age > 1) return;
    if (effect.kind === 'sparkle') {
      const t = (now - effect.born) / 1000;
      const x = effect.x + effect.vx * t;
      const y = effect.y + effect.vy * t + 90 * t * t;
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.fillStyle = effect.colour;
      ctx.beginPath(); ctx.arc(x, y, effect.size * (1 - age * 0.5), 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (effect.kind === 'ring') {
      ctx.save();
      ctx.globalAlpha = (1 - age) * 0.95;
      ctx.lineWidth = 5 - age * 3;
      ctx.strokeStyle = effect.colour;
      ctx.beginPath(); ctx.arc(effect.x, effect.y, 18 + age * 52, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    } else if (effect.kind === 'mistake' && effect.panel === panel) {
      ctx.save();
      ctx.globalAlpha = 1 - age;
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#ff4757';
      ctx.lineCap = 'round';
      const r = 15 + age * 9;
      ctx.beginPath();
      ctx.moveTo(effect.x - r, effect.y - r); ctx.lineTo(effect.x + r, effect.y + r);
      ctx.moveTo(effect.x + r, effect.y - r); ctx.lineTo(effect.x - r, effect.y + r);
      ctx.stroke();
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(effect.x, effect.y, 24 + age * 34, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  });
}

export function drawFloatingPoints(ctx, state, now) {
  state.floaters.forEach((floater) => {
    const age = (now - floater.born) / floater.life;
    if (age < 0 || age > 1) return;
    ctx.save();
    ctx.globalAlpha = age < 0.75 ? 1 : 1 - (age - 0.75) / 0.25;
    ctx.font = '800 27px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(30,20,10,0.75)';
    const y = floater.y - 44 - age * 46;
    ctx.strokeText(floater.text, floater.x, y);
    ctx.fillStyle = '#ffd166';
    ctx.fillText(floater.text, floater.x, y);
    ctx.restore();
  });
}

export function drawHintSpotlight(ctx, state, now) {
  if (!state.hintTarget) return;
  const target = state.hintTarget;
  const age = (now - target.born) / target.life;
  if (age > 1) return;
  const radius = 150 - Math.min(1, age * 2.2) * 104 + Math.sin(now / 130) * 4;
  ctx.save();
  // Dim everything except a soft pool of light.
  ctx.fillStyle = 'rgba(8,10,26,0.30)';
  ctx.beginPath();
  ctx.rect(0, 0, 616, 560);
  ctx.arc(target.x, target.y, radius + 26, 0, Math.PI * 2, true);
  ctx.fill('evenodd');
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#ffd166';
  ctx.setLineDash([14, 10]);
  ctx.lineDashOffset = -now / 28;
  ctx.beginPath(); ctx.arc(target.x, target.y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,247,221,0.9)';
  ctx.beginPath(); ctx.arc(target.x, target.y, radius - 9, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

export function drawKeyboardCrosshair(ctx, state, panel, now) {
  const crosshair = state.crosshair;
  if (!crosshair.visible || crosshair.panel !== panel) return;
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 5;
  const r = 24 + Math.sin(now / 200) * 2.5;
  ctx.beginPath(); ctx.arc(crosshair.x, crosshair.y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(crosshair.x - r - 13, crosshair.y); ctx.lineTo(crosshair.x - 8, crosshair.y);
  ctx.moveTo(crosshair.x + 8, crosshair.y); ctx.lineTo(crosshair.x + r + 13, crosshair.y);
  ctx.moveTo(crosshair.x, crosshair.y - r - 13); ctx.lineTo(crosshair.x, crosshair.y - 8);
  ctx.moveTo(crosshair.x, crosshair.y + 8); ctx.lineTo(crosshair.x, crosshair.y + r + 13);
  ctx.stroke();
  ctx.restore();
}
