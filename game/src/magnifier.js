// Magnifier: a brass loupe that follows the pointer (hold and drag,
// or press M) and shows both panels zoomed at the mirrored position,
// so tiny differences can be compared side by side.

export const MAGNIFIER_RADIUS = 88;
export const MAGNIFIER_ZOOM = 2.15;

export function drawMagnifierLoupe(ctx, sourceCanvas, x, y, label) {
  const radius = MAGNIFIER_RADIUS;
  const zoom = MAGNIFIER_ZOOM;
  const sourceSize = (radius * 2) / zoom;
  ctx.save();
  // Drop shadow.
  ctx.beginPath(); ctx.arc(x + 5, y + 8, radius, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fill();
  // Zoomed scene inside the glass. The source canvas is rendered at
  // double resolution, so source coordinates are doubled here.
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.clip();
  ctx.drawImage(
    sourceCanvas,
    (x - sourceSize / 2) * 2, (y - sourceSize / 2) * 2, sourceSize * 2, sourceSize * 2,
    x - radius, y - radius, radius * 2, radius * 2,
  );
  const sheen = ctx.createLinearGradient(x - radius, y - radius, x + radius, y + radius);
  sheen.addColorStop(0, 'rgba(255,255,255,0.2)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
  // Brass rim and handle.
  ctx.save();
  ctx.lineWidth = 11;
  ctx.strokeStyle = '#8a5a2b';
  ctx.beginPath(); ctx.arc(x, y, radius + 4, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#e8b04b';
  ctx.beginPath(); ctx.arc(x, y, radius + 7, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#6e4520';
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  const handleAngle = Math.PI * 0.25;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(handleAngle) * (radius + 6), y + Math.sin(handleAngle) * (radius + 6));
  ctx.lineTo(x + Math.cos(handleAngle) * (radius + 58), y + Math.sin(handleAngle) * (radius + 58));
  ctx.stroke();
  ctx.strokeStyle = '#a9744f';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x + Math.cos(handleAngle) * (radius + 14), y + Math.sin(handleAngle) * (radius + 14));
  ctx.lineTo(x + Math.cos(handleAngle) * (radius + 52), y + Math.sin(handleAngle) * (radius + 52));
  ctx.stroke();
  if (label) {
    ctx.font = '800 15px "Trebuchet MS", Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(30,20,10,0.8)';
    ctx.strokeText(label, x, y - radius - 18);
    ctx.fillStyle = '#ffd166';
    ctx.fillText(label, x, y - radius - 18);
  }
  ctx.restore();
}

export function clampMagnifierPosition(x, y) {
  return {
    x: Math.max(70, Math.min(546, x)),
    y: Math.max(70, Math.min(490, y)),
  };
}
