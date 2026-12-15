// Scene art: every picture is drawn with canvas paths, no images.
// A scene is a painted backdrop plus dozens of small element painters.
// The same painter draws both panels; the right panel simply receives
// a mutated element list from the difference engine.

import { PANEL_WIDTH, PANEL_HEIGHT } from './scene-definitions.js';

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, fill, rotation) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function glow(ctx, x, y, r, colour) {
  const gradient = ctx.createRadialGradient(x, y, 2, x, y, r);
  gradient.addColorStop(0, colour);
  gradient.addColorStop(1, 'rgba(255,180,80,0)');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function seededRandom(seed) {
  let value = seed % 2147483647;
  if (value <= 0) value += 2147483646;
  return function nextRandom() {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function scatterStars(ctx, seed, count, maxY, colour) {
  const random = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = 14 + random() * (PANEL_WIDTH - 28);
    const y = 12 + random() * maxY;
    const r = 0.9 + random() * 1.9;
    ctx.globalAlpha = 0.35 + random() * 0.65;
    circle(ctx, x, y, r, colour);
  }
  ctx.globalAlpha = 1;
}

function paintMoon(ctx, x, y, r) {
  glow(ctx, x, y, r * 3.1, 'rgba(255,240,190,0.35)');
  circle(ctx, x, y, r, '#fdf3cf');
  circle(ctx, x - r * 0.32, y - r * 0.18, r * 0.16, '#e9dcb2');
  circle(ctx, x + r * 0.28, y + r * 0.3, r * 0.12, '#e9dcb2');
  circle(ctx, x + r * 0.1, y - r * 0.45, r * 0.09, '#e9dcb2');
}

function paintConservatoryBackdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_HEIGHT);
  sky.addColorStop(0, '#0b2e3f');
  sky.addColorStop(0.55, '#0e4350');
  sky.addColorStop(1, '#123f36');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  scatterStars(ctx, 12345, 90, 300, '#d9f2ff');
  paintMoon(ctx, 520, 78, 34);
  // Glass dome ribs.
  ctx.strokeStyle = 'rgba(160,225,220,0.5)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 7; i++) {
    const x = 30 + i * 93;
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.quadraticCurveTo(x + (308 - x) * 0.25, 60, 308, 26);
    ctx.stroke();
  }
  ctx.lineWidth = 3;
  [120, 210, 300, 390].forEach((y) => {
    ctx.beginPath();
    ctx.ellipse(308, y + 120, 320, 120, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  });
  // Arched window frames.
  ctx.strokeStyle = 'rgba(255,209,102,0.55)';
  ctx.lineWidth = 5;
  [86, 308, 530].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x - 62, 440);
    ctx.lineTo(x - 62, 250);
    ctx.arc(x, 250, 62, Math.PI, 0);
    ctx.lineTo(x + 62, 440);
    ctx.stroke();
  });
  // Distant leafy silhouettes.
  ctx.fillStyle = 'rgba(10,60,50,0.75)';
  for (let i = 0; i < 12; i++) {
    const x = 20 + i * 52;
    ellipse(ctx, x, 452 - (i % 3) * 26, 34, 74, 'rgba(10,60,50,0.75)', (i % 2 ? 0.3 : -0.3));
  }
  // Stone floor with warm pool of light.
  ctx.fillStyle = '#1d4a42';
  ctx.fillRect(0, 440, PANEL_WIDTH, 120);
  ctx.fillStyle = 'rgba(255,190,100,0.16)';
  ellipse(ctx, 308, 500, 280, 52, 'rgba(255,190,100,0.16)');
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(i * 88, 440); ctx.lineTo(i * 88 - 30, 560); ctx.stroke();
  }
  // Tea table.
  ctx.fillStyle = '#5a3d2b';
  roundedRect(ctx, 196, 378, 330, 16, 7); ctx.fill();
  ctx.fillStyle = '#4a3223';
  ctx.fillRect(216, 394, 14, 76);
  ctx.fillRect(492, 394, 14, 76);
  ctx.fillStyle = '#f3e2c2';
  roundedRect(ctx, 206, 364, 310, 16, 8); ctx.fill();
}

function paintHarborBackdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, '#2b4a7a');
  sky.addColorStop(0.55, '#e8836b');
  sky.addColorStop(1, '#ffd9a0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_WIDTH, 360);
  scatterStars(ctx, 777, 36, 130, '#ffffff');
  glow(ctx, 308, 330, 190, 'rgba(255,190,110,0.55)');
  circle(ctx, 308, 338, 44, '#fff0c0');
  // Lighthouse on its rock, left.
  ctx.fillStyle = '#4a3f4d';
  ctx.beginPath(); ctx.moveTo(0, 380); ctx.lineTo(120, 380); ctx.lineTo(88, 318); ctx.lineTo(18, 318); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f3ead8'; ctx.fillRect(38, 196, 34, 126);
  ctx.fillStyle = '#c94f4f'; ctx.fillRect(38, 222, 34, 26); ctx.fillRect(38, 274, 34, 26);
  ctx.fillStyle = '#333a4d'; ctx.fillRect(32, 178, 46, 20);
  glow(ctx, 55, 188, 60, 'rgba(255,220,140,0.7)');
  circle(ctx, 55, 188, 9, '#ffe9a8');
  ctx.beginPath(); ctx.moveTo(30, 178); ctx.lineTo(55, 156); ctx.lineTo(80, 178); ctx.closePath();
  ctx.fillStyle = '#333a4d'; ctx.fill();
  // Far headland and cottages, right.
  ctx.fillStyle = 'rgba(70,60,90,0.8)';
  ctx.beginPath(); ctx.moveTo(430, 360); ctx.quadraticCurveTo(540, 300, 616, 330); ctx.lineTo(616, 360); ctx.closePath(); ctx.fill();
  [[470, 322], [516, 312], [560, 320]].forEach(([x, y]) => {
    ctx.fillStyle = '#f3e2c2'; ctx.fillRect(x, y, 30, 24);
    ctx.fillStyle = '#8a4a3b';
    ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 15, y - 14); ctx.lineTo(x + 34, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd166'; ctx.fillRect(x + 10, y + 8, 9, 10);
  });
  // Sea.
  const sea = ctx.createLinearGradient(0, 350, 0, PANEL_HEIGHT);
  sea.addColorStop(0, '#2e7f9e');
  sea.addColorStop(1, '#14455e');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 350, PANEL_WIDTH, 210);
  ctx.strokeStyle = 'rgba(255,230,180,0.5)';
  ctx.lineWidth = 3;
  const random = seededRandom(4242);
  for (let i = 0; i < 42; i++) {
    const x = random() * 580 + 10;
    const y = 366 + random() * 180;
    const w = 16 + random() * 34;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,215,140,0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i < 9; i++) {
    const y = 368 + i * 21;
    const w = 26 + (i % 3) * 14;
    ctx.beginPath(); ctx.moveTo(308 - w / 2, y); ctx.lineTo(308 + w / 2, y); ctx.stroke();
  }
  // Wooden pier in the foreground.
  ctx.fillStyle = '#6b4a33';
  ctx.fillRect(0, 528, PANEL_WIDTH, 32);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(i * 66, 528); ctx.lineTo(i * 66, 560); ctx.stroke(); }
}

function paintBazaarBackdrop(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, PANEL_HEIGHT);
  wall.addColorStop(0, '#3d2b52');
  wall.addColorStop(0.6, '#6b3a4a');
  wall.addColorStop(1, '#4a2c33');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  scatterStars(ctx, 999, 30, 110, '#ffe9c9');
  // Arched alcoves.
  [120, 308, 496].forEach((x) => {
    ctx.fillStyle = 'rgba(255,190,120,0.13)';
    ctx.beginPath();
    ctx.moveTo(x - 84, 470); ctx.lineTo(x - 84, 250);
    ctx.arc(x, 250, 84, Math.PI, 0);
    ctx.lineTo(x + 84, 470); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,209,102,0.6)';
    ctx.lineWidth = 5; ctx.stroke();
  });
  // Striped awnings.
  [120, 308, 496].forEach((x, index) => {
    const colours = ['#c94f4f', '#e8b04b', '#2e8f86'];
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#f3e2c2' : colours[index];
      ctx.beginPath();
      ctx.moveTo(x - 90 + i * 30, 176);
      ctx.lineTo(x - 60 + i * 30, 176);
      ctx.lineTo(x - 52 + i * 30, 214);
      ctx.lineTo(x - 82 + i * 30, 214);
      ctx.closePath(); ctx.fill();
      circle(ctx, x - 67 + i * 30, 214, 8, ctx.fillStyle);
    }
  });
  // Market counters.
  ctx.fillStyle = '#5a3d2b';
  ctx.fillRect(24, 470, 568, 18);
  ctx.fillStyle = '#4a3223';
  ctx.fillRect(24, 488, 568, 72);
  ctx.fillStyle = '#7a2e35';
  ctx.fillRect(24, 488, 568, 10);
  // Hanging strings.
  ctx.strokeStyle = 'rgba(255,220,160,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.quadraticCurveTo(308, 110, 616, 36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 96); ctx.quadraticCurveTo(308, 160, 616, 92); ctx.stroke();
}

function paintObservatoryBackdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_HEIGHT);
  sky.addColorStop(0, '#1b2450');
  sky.addColorStop(0.6, '#2c3468');
  sky.addColorStop(1, '#2c2a4a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  scatterStars(ctx, 31337, 140, 420, '#e6ecff');
  paintMoon(ctx, 96, 74, 30);
  // Dome slit and ribs.
  ctx.strokeStyle = 'rgba(170,190,255,0.45)';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(308, 470, 330, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(308, 470, 262, Math.PI, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 7; i++) {
    const angle = Math.PI + (i / 6) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(308 + Math.cos(angle) * 262, 470 + Math.sin(angle) * 262);
    ctx.lineTo(308 + Math.cos(angle) * 330, 470 + Math.sin(angle) * 330);
    ctx.stroke();
  }
  // Stone floor and rug.
  ctx.fillStyle = '#33304f';
  ctx.fillRect(0, 470, PANEL_WIDTH, 90);
  ellipse(ctx, 308, 522, 250, 34, 'rgba(122,46,53,0.85)');
  ellipse(ctx, 308, 522, 205, 25, 'rgba(232,176,75,0.35)');
  // Bookshelves at the sides.
  [18, 548].forEach((x) => {
    ctx.fillStyle = '#4a3223';
    ctx.fillRect(x, 300, 50, 180);
    const random = seededRandom(x * 7 + 5);
    const palette = ['#c94f4f', '#3f7fbf', '#2fae72', '#e8b04b', '#7b4fa6'];
    for (let shelf = 0; shelf < 3; shelf++) {
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = palette[Math.floor(random() * palette.length)];
        ctx.fillRect(x + 5 + i * 11, 312 + shelf * 58, 8, 42);
      }
      ctx.fillStyle = '#5a3d2b';
      ctx.fillRect(x, 356 + shelf * 58, 50, 6);
    }
  });
}

function paintCabinBackdrop(ctx) {
  const wall = ctx.createLinearGradient(0, 0, 0, PANEL_HEIGHT);
  wall.addColorStop(0, '#5a3d2b');
  wall.addColorStop(1, '#3f2a1e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 3;
  for (let y = 44; y < PANEL_HEIGHT; y += 46) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(PANEL_WIDTH, y); ctx.stroke();
  }
  // Big snowy window, left.
  const windowSky = ctx.createLinearGradient(0, 70, 0, 380);
  windowSky.addColorStop(0, '#274a73');
  windowSky.addColorStop(1, '#bcd9ea');
  ctx.fillStyle = windowSky;
  roundedRect(ctx, 34, 66, 196, 316, 14); ctx.fill();
  paintMoon(ctx, 186, 116, 22);
  ctx.fillStyle = '#eef6fb';
  ctx.beginPath(); ctx.moveTo(34, 330); ctx.quadraticCurveTo(130, 292, 230, 330); ctx.lineTo(230, 382); ctx.lineTo(34, 382); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#2e1f16';
  ctx.lineWidth = 10;
  roundedRect(ctx, 34, 66, 196, 316, 14); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(132, 66); ctx.lineTo(132, 382); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(34, 224); ctx.lineTo(230, 224); ctx.stroke();
  // Fireplace, right.
  ctx.fillStyle = '#6e4a3a';
  roundedRect(ctx, 404, 268, 196, 212, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 3;
  for (let y = 300; y < 470; y += 34) { ctx.beginPath(); ctx.moveTo(404, y); ctx.lineTo(600, y); ctx.stroke(); }
  ctx.fillStyle = '#2b1a12';
  ctx.beginPath();
  ctx.moveTo(448, 480); ctx.lineTo(448, 392); ctx.arc(502, 392, 54, Math.PI, 0); ctx.lineTo(556, 480); ctx.closePath(); ctx.fill();
  glow(ctx, 502, 436, 92, 'rgba(255,150,60,0.55)');
  [[478, 452, 20, '#ff8c42'], [502, 438, 27, '#ffb347'], [526, 452, 19, '#ff8c42'], [502, 456, 15, '#ffe9a8']]
    .forEach(([x, y, r, c]) => ellipse(ctx, x, y, r * 0.62, r, c));
  ctx.fillStyle = '#4a3223';
  roundedRect(ctx, 452, 468, 100, 13, 6); ctx.fill();
  ctx.fillStyle = '#7a5238';
  ctx.fillRect(392, 252, 220, 18);
  // Garland over the mantel.
  ctx.strokeStyle = '#2fae72';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(398, 246); ctx.quadraticCurveTo(502, 282, 606, 246); ctx.stroke();
  for (let i = 0; i < 9; i++) circle(ctx, 414 + i * 22, 254 + Math.sin(i / 8 * Math.PI) * 16, 5, i % 2 ? '#ffd166' : '#ff6b6b');
  // Table centre.
  ctx.fillStyle = '#5a3d2b';
  roundedRect(ctx, 176, 452, 264, 15, 7); ctx.fill();
  ctx.fillRect(196, 467, 13, 66);
  ctx.fillRect(406, 467, 13, 66);
  ctx.fillStyle = '#f3e2c2';
  roundedRect(ctx, 186, 438, 244, 15, 7); ctx.fill();
  // Floor.
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.fillRect(0, 526, PANEL_WIDTH, 34);
}

const BACKDROP_PAINTERS = {
  conservatory: paintConservatoryBackdrop,
  harbor: paintHarborBackdrop,
  bazaar: paintBazaarBackdrop,
  observatory: paintObservatoryBackdrop,
  cabin: paintCabinBackdrop,
};

// ---- Element painters. Each draws centred on (0,0); the caller
// translates, scales and flips. Colour comes from the element. ----

function paintLantern(ctx, el) {
  glow(ctx, 0, 6, 52, 'rgba(255,185,90,0.4)');
  ctx.strokeStyle = '#2e2a3a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -30); ctx.stroke();
  ctx.fillStyle = '#33304a';
  ctx.beginPath(); ctx.moveTo(-17, -28); ctx.lineTo(17, -28); ctx.lineTo(11, -16); ctx.lineTo(-11, -16); ctx.closePath(); ctx.fill();
  const body = ctx.createLinearGradient(0, -16, 0, 30);
  body.addColorStop(0, el.c); body.addColorStop(1, '#fff0c0');
  ctx.fillStyle = body;
  roundedRect(ctx, -16, -16, 32, 46, 12); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,0.55)'; ctx.lineWidth = 2;
  [-8, 0, 8].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -15); ctx.lineTo(x, 29); ctx.stroke(); });
  circle(ctx, 0, 7, 7, '#fff7dd');
  ctx.fillStyle = '#33304a'; ctx.fillRect(-13, 30, 26, 6);
  circle(ctx, 0, 42, 4, el.c);
}

function paintPlant(ctx, el) {
  ctx.fillStyle = '#b85c38';
  ctx.beginPath(); ctx.moveTo(-22, 12); ctx.lineTo(22, 12); ctx.lineTo(16, 44); ctx.lineTo(-16, 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c96f4a'; ctx.fillRect(-25, 2, 50, 12);
  ctx.strokeStyle = el.c; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const leaves = [[-30, -34, -0.7], [-14, -48, -0.35], [0, -56, 0], [15, -48, 0.35], [30, -34, 0.7], [-38, -12, -1.0], [38, -12, 1.0]];
  leaves.forEach(([x, y, tilt]) => {
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(x * 0.5, y * 0.6, x, y); ctx.stroke();
    ellipse(ctx, x, y, 9, 17, el.c, tilt);
    ellipse(ctx, x, y, 4.5, 11, 'rgba(255,255,255,0.22)', tilt);
  });
}

function paintFlower(ctx, el) {
  ctx.strokeStyle = '#2fae72'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.quadraticCurveTo(4, 12, 0, -6); ctx.stroke();
  ellipse(ctx, -10, 18, 11, 5, '#37c978', -0.5);
  ellipse(ctx, 11, 24, 11, 5, '#27965f', 0.5);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    ellipse(ctx, Math.cos(angle) * 14, -14 + Math.sin(angle) * 14, 11, 8, el.c, angle);
  }
  circle(ctx, 0, -14, 8, '#ffd166');
  circle(ctx, 0, -14, 3.5, '#e8a13c');
}

function paintButterfly(ctx, el) {
  ellipse(ctx, -16, -10, 17, 12, el.c, -0.55);
  ellipse(ctx, 16, -10, 17, 12, el.c, 0.55);
  ellipse(ctx, -13, 10, 13, 9, el.c, 0.5);
  ellipse(ctx, 13, 10, 13, 9, el.c, -0.5);
  circle(ctx, -17, -12, 4, 'rgba(255,255,255,0.75)');
  circle(ctx, 17, -12, 4, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 0, 0, 4.5, 17, '#33304a');
  circle(ctx, 0, -19, 5, '#33304a');
  ctx.strokeStyle = '#33304a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(-12, -34, -17, -30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(12, -34, 17, -30); ctx.stroke();
}

function paintOneBird(ctx, x, y, colour, sleeping) {
  ellipse(ctx, x, y, 17, 12, colour, -0.15);
  circle(ctx, x + 14, y - 9, 9, colour);
  ellipse(ctx, x - 4, y - 1, 11, 7, 'rgba(0,0,0,0.18)', -0.4);
  ctx.fillStyle = '#ffb347';
  ctx.beginPath(); ctx.moveTo(x + 22, y - 9); ctx.lineTo(x + 31, y - 6); ctx.lineTo(x + 22, y - 3); ctx.closePath(); ctx.fill();
  if (sleeping) {
    ctx.strokeStyle = '#33304a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + 15, y - 10, 3.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  } else {
    circle(ctx, x + 16, y - 11, 2.2, '#22243a');
  }
  ctx.strokeStyle = colour; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 15, y + 3); ctx.lineTo(x - 28, y + 10); ctx.stroke();
}

function paintBird(ctx, el) { paintOneBird(ctx, 0, 0, el.c, false); }

function paintBirds(ctx, el) {
  ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-58, 22); ctx.quadraticCurveTo(0, 12, 58, 20); ctx.stroke();
  const spots = [[-36, 2], [0, -4], [36, 1]];
  for (let i = 0; i < Math.min(el.n || 3, 3); i++) paintOneBird(ctx, spots[i][0], spots[i][1], el.c, true);
}

function paintBook(ctx, el) {
  ctx.fillStyle = el.c;
  roundedRect(ctx, -15, -24, 30, 48, 4); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(8, -20, 5, 40);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(-15, -24, 6, 48);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2.5;
  ctx.strokeRect(-6, -15, 11, 20);
  circle(ctx, 0, -5, 3.5, '#ffd166');
  ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(5, 14); ctx.stroke();
}

function paintCup(ctx, el) {
  ellipse(ctx, 0, 20, 24, 6, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-19, -12); ctx.lineTo(19, -12); ctx.lineTo(14, 17); ctx.lineTo(-14, 17); ctx.closePath(); ctx.fill();
  ellipse(ctx, 0, -12, 19, 5.5, '#8a5a3b');
  ellipse(ctx, 0, -12, 13, 3.6, '#a9744f');
  ctx.strokeStyle = el.c; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(23, 1, 9, -1.2, 1.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -22); ctx.quadraticCurveTo(-11, -32, -5, -40); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -22); ctx.quadraticCurveTo(1, -32, 7, -40); ctx.stroke();
  circle(ctx, 0, 4, 5, '#ff6b9d');
}

function paintTeapot(ctx, el) {
  ellipse(ctx, 0, 26, 30, 6, 'rgba(0,0,0,0.2)');
  ellipse(ctx, 0, 4, 30, 24, el.c);
  ellipse(ctx, -8, -4, 16, 11, 'rgba(255,255,255,0.3)', -0.4);
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-27, -2); ctx.quadraticCurveTo(-48, -14, -46, -26); ctx.quadraticCurveTo(-34, -16, -24, -14); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = el.c; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(33, 2, 14, -1.25, 1.25); ctx.stroke();
  ellipse(ctx, 0, -19, 15, 6, el.c);
  circle(ctx, 0, -27, 6, '#33304a');
  ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, 6, 21, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
}

function paintCandle(ctx, el) {
  glow(ctx, 0, -30, 40, 'rgba(255,190,100,0.5)');
  ctx.fillStyle = '#f3e2c2';
  roundedRect(ctx, -10, -14, 20, 42, 5); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(3, -14, 7, 42);
  ellipse(ctx, 0, 30, 19, 5, '#c9a24b');
  ellipse(ctx, 0, -27, 6.5, 13, el.c);
  ellipse(ctx, 0, -23, 3.2, 7, '#fff7dd');
}

function paintCat(ctx, el) {
  ellipse(ctx, 0, 26, 30, 7, 'rgba(0,0,0,0.22)');
  ellipse(ctx, -2, 8, 26, 20, el.c);
  circle(ctx, 20, -12, 16, el.c);
  ctx.fillStyle = el.c;
  [[8, -24], [30, -24]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.moveTo(x - 7, y + 6); ctx.lineTo(x, y - 10); ctx.lineTo(x + 8, y + 6); ctx.closePath(); ctx.fill();
  });
  ctx.fillStyle = '#ffb3d9';
  [[8, -25], [30, -25]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.moveTo(x - 3.5, y + 4); ctx.lineTo(x, y - 5); ctx.lineTo(x + 4, y + 4); ctx.closePath(); ctx.fill();
  });
  circle(ctx, 15, -14, 2.6, '#ffd166');
  circle(ctx, 27, -14, 2.6, '#ffd166');
  ctx.fillStyle = '#ff8fab';
  ctx.beginPath(); ctx.moveTo(18, -7); ctx.lineTo(24, -7); ctx.lineTo(21, -3.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = el.c; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-24, 14); ctx.quadraticCurveTo(-44, 8, -40, -16); ctx.stroke();
  ellipse(ctx, 12, 24, 13, 6, el.c);
}

function paintOwl(ctx, el) {
  ellipse(ctx, 0, 4, 22, 27, el.c);
  ellipse(ctx, 0, 12, 14, 17, '#f3e2c2');
  ctx.fillStyle = el.c;
  [[-16, -20], [16, -20]].forEach(([x, y]) => {
    ctx.beginPath(); ctx.moveTo(x - 7, y + 8); ctx.lineTo(x, y - 9); ctx.lineTo(x + 8, y + 8); ctx.closePath(); ctx.fill();
  });
  circle(ctx, -9, -10, 9, '#fff7dd');
  circle(ctx, 9, -10, 9, '#fff7dd');
  circle(ctx, -9, -10, 4, '#22243a');
  circle(ctx, 9, -10, 4, '#22243a');
  circle(ctx, -7.5, -11.5, 1.4, '#ffffff');
  circle(ctx, 10.5, -11.5, 1.4, '#ffffff');
  ctx.fillStyle = '#ffb347';
  ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(4, -2); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
  ellipse(ctx, -21, 6, 7, 16, 'rgba(0,0,0,0.18)', 0.25);
  ellipse(ctx, 21, 6, 7, 16, 'rgba(0,0,0,0.18)', -0.25);
}

function paintMushroom(ctx, el) {
  ctx.fillStyle = '#f3e2c2';
  roundedRect(ctx, -8, -2, 16, 26, 6); ctx.fill();
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.arc(0, -2, 26, Math.PI, 0); ctx.closePath(); ctx.fill();
  circle(ctx, -12, -16, 5, 'rgba(255,255,255,0.9)');
  circle(ctx, 8, -22, 4, 'rgba(255,255,255,0.9)');
  circle(ctx, 15, -9, 3.2, 'rgba(255,255,255,0.9)');
  ellipse(ctx, 0, 26, 24, 5, 'rgba(0,0,0,0.18)');
}

function paintPot(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-24, -16); ctx.lineTo(24, -16); ctx.lineTo(17, 28); ctx.lineTo(-17, 28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(-24, -16, 48, 9);
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-20, 4); ctx.lineTo(20, 4); ctx.stroke();
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const x = -16 + i * 8;
    ctx.moveTo(x, 16); ctx.lineTo(x + 4, 9); ctx.lineTo(x + 8, 16);
  }
  ctx.stroke();
}

function paintStar(ctx, el) {
  glow(ctx, 0, 0, 30, 'rgba(255,235,170,0.45)');
  ctx.fillStyle = el.c;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const r = i % 2 ? 9 : 21;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fill();
  circle(ctx, 0, 0, 4, '#fff7dd');
}

function paintBoat(ctx, el) {
  ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -72); ctx.stroke();
  ctx.fillStyle = '#fff7ea';
  ctx.beginPath(); ctx.moveTo(4, -70); ctx.lineTo(4, 8); ctx.lineTo(48, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f3d9b8';
  ctx.beginPath(); ctx.moveTo(-4, -58); ctx.lineTo(-4, 8); ctx.lineTo(-38, 8); ctx.closePath(); ctx.fill();
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-52, 16); ctx.lineTo(56, 16); ctx.lineTo(40, 42); ctx.lineTo(-36, 42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(-52, 16, 108, 7);
  [-28, 0, 28].forEach((x) => circle(ctx, x, 31, 5, '#ffd166'));
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-58, 50); ctx.quadraticCurveTo(0, 42, 62, 50); ctx.stroke();
}

function paintFish(ctx, el) {
  ellipse(ctx, 0, 0, 26, 14, el.c);
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-42, -15); ctx.lineTo(-42, 15); ctx.closePath(); ctx.fill();
  ellipse(ctx, 2, -13, 12, 6, el.c, -0.4);
  circle(ctx, 15, -3, 3.4, '#22243a');
  circle(ctx, 16, -4.2, 1.2, '#ffffff');
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 3;
  [-6, 4].forEach((x) => { ctx.beginPath(); ctx.arc(x, 0, 10, -1.1, 1.1); ctx.stroke(); });
  circle(ctx, 34, -16, 4, 'rgba(255,255,255,0.55)');
  circle(ctx, 42, -26, 3, 'rgba(255,255,255,0.45)');
}

function paintShell(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.arc(0, 12, 24, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(160,80,110,0.55)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(i * 11, -8 + Math.abs(i) * 4); ctx.stroke();
  }
  ellipse(ctx, 0, 14, 15, 6, 'rgba(255,255,255,0.65)');
}

function paintFlag(ctx, el) {
  ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -30); ctx.stroke();
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.quadraticCurveTo(20, -36, 40, -27);
  ctx.quadraticCurveTo(20, -18, 0, -12);
  ctx.closePath(); ctx.fill();
  circle(ctx, 16, -24, 4.5, 'rgba(255,255,255,0.9)');
  circle(ctx, 0, -33, 4, '#ffd166');
}

function paintAnchor(ctx, el) {
  ctx.strokeStyle = el.c; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, 28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -8); ctx.lineTo(20, -8); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 4, 27, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = el.c;
  [[-27, 12, 1], [27, 12, -1]].forEach(([x, y, dir]) => {
    ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x + dir * 13, y + 4); ctx.lineTo(x - dir * 4, y + 6); ctx.closePath(); ctx.fill();
  });
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, -30, 9, 0, Math.PI * 2); ctx.stroke();
}

function paintBuoy(ctx, el) {
  ellipse(ctx, 0, 26, 30, 6, 'rgba(255,255,255,0.45)');
  ctx.fillStyle = el.c;
  ctx.beginPath(); ctx.moveTo(-20, 22); ctx.lineTo(-12, -22); ctx.lineTo(12, -22); ctx.lineTo(20, 22); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff7ea'; ctx.fillRect(-16, -4, 32, 13);
  circle(ctx, 0, -30, 7, '#ffd166');
  glow(ctx, 0, -30, 26, 'rgba(255,210,120,0.5)');
}

function paintJar(ctx, el) {
  ellipse(ctx, 0, 34, 26, 6, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = 'rgba(240,230,210,0.92)';
  roundedRect(ctx, -21, -18, 42, 52, 9); ctx.fill();
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.moveTo(-18, 30); ctx.lineTo(-18, -2);
  ctx.quadraticCurveTo(0, -16, 18, -2);
  ctx.lineTo(18, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  roundedRect(ctx, -15, -12, 8, 40, 4); ctx.fill();
  ctx.fillStyle = '#8a5a3b';
  roundedRect(ctx, -15, -30, 30, 13, 5); ctx.fill();
}

function paintRug(ctx, el) {
  ctx.fillStyle = el.c;
  roundedRect(ctx, -42, -52, 84, 104, 6); ctx.fill();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3;
  ctx.strokeRect(-34, -44, 68, 88);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.5;
  [-28, 0, 28].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(0, y - 15); ctx.lineTo(17, y); ctx.lineTo(0, y + 15); ctx.lineTo(-17, y);
    ctx.closePath(); ctx.stroke();
    circle(ctx, 0, y, 4, '#ffd166');
  });
  ctx.strokeStyle = '#f3e2c2'; ctx.lineWidth = 2;
  for (let x = -36; x <= 36; x += 9) {
    ctx.beginPath(); ctx.moveTo(x, 52); ctx.lineTo(x, 62); ctx.stroke();
  }
}

function paintFruit(ctx, el) {
  circle(ctx, 0, 6, 21, el.c);
  ellipse(ctx, -7, -2, 8, 12, 'rgba(255,255,255,0.35)', -0.4);
  ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -13); ctx.quadraticCurveTo(3, -24, 9, -27); ctx.stroke();
  ellipse(ctx, 15, -24, 12, 6, '#37c978', 0.45);
}

function paintTelescope(ctx, el) {
  ctx.save();
  ctx.rotate(-0.62);
  const tube = ctx.createLinearGradient(0, -16, 0, 16);
  tube.addColorStop(0, el.c); tube.addColorStop(0.5, '#f0d9a0'); tube.addColorStop(1, el.c);
  ctx.fillStyle = tube;
  roundedRect(ctx, -62, -15, 124, 30, 12); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  [-34, 6, 42].forEach((x) => ctx.fillRect(x, -15, 8, 30));
  ellipse(ctx, 62, 0, 8, 17, '#7ad7ff');
  ellipse(ctx, 62, 0, 4.5, 11, '#dff6ff');
  ctx.fillStyle = '#33304a';
  roundedRect(ctx, -76, -8, 16, 16, 5); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#5a3d2b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(-34, 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(36, 62); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(2, 64); ctx.stroke();
  circle(ctx, 0, 4, 9, '#8a5a3b');
}

function paintGear(ctx, el) {
  ctx.fillStyle = el.c;
  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2);
    roundedRect(ctx, -7, -34, 14, 17, 4); ctx.fill();
    ctx.restore();
  }
  circle(ctx, 0, 0, 25, el.c);
  circle(ctx, 0, 0, 15, 'rgba(0,0,0,0.22)');
  circle(ctx, 0, 0, 8, '#f3e2c2');
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + 0.4;
    circle(ctx, Math.cos(angle) * 19, Math.sin(angle) * 19, 3.4, 'rgba(0,0,0,0.3)');
  }
}

function paintClock(ctx, el) {
  circle(ctx, 0, 0, 34, '#8a5a3b');
  circle(ctx, 0, 0, 29, el.c);
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const long = i % 3 === 0;
    ctx.strokeStyle = '#33304a'; ctx.lineWidth = long ? 3.4 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle) * (long ? 21 : 24), Math.sin(angle) * (long ? 21 : 24));
    ctx.lineTo(Math.cos(angle) * 27, Math.sin(angle) * 27);
    ctx.stroke();
  }
  ctx.strokeStyle = '#22243a'; ctx.lineCap = 'round';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-11, -12); ctx.stroke();
  ctx.lineWidth = 3.6;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(15, -16); ctx.stroke();
  circle(ctx, 0, 0, 4, '#c94f4f');
}

function paintGlobe(ctx, el) {
  circle(ctx, 0, -8, 27, el.c);
  ctx.fillStyle = '#7bc950';
  ellipse(ctx, -10, -16, 13, 8, '#7bc950', -0.4);
  ellipse(ctx, 11, 2, 11, 8, '#7bc950', 0.4);
  ellipse(ctx, -4, 10, 8, 5, '#7bc950', 0.2);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, -8, 27, 10, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -8, 11, 27, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, -8, 31, -0.4, Math.PI * 0.75); ctx.stroke();
  ctx.fillStyle = '#8a5a3b';
  ctx.beginPath(); ctx.moveTo(-20, 34); ctx.lineTo(20, 34); ctx.lineTo(10, 20); ctx.lineTo(-10, 20); ctx.closePath(); ctx.fill();
}

function paintPlanet(ctx, el) {
  glow(ctx, 0, 0, 52, 'rgba(255,180,120,0.3)');
  circle(ctx, 0, 0, 24, el.c);
  ellipse(ctx, -7, -8, 12, 7, 'rgba(255,255,255,0.35)', -0.4);
  ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(0, 2, 19, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(0, 4, 42, 12, -0.28, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 4, 48, 15, -0.28, 0, Math.PI * 2); ctx.stroke();
}

function paintPine(ctx, el) {
  ctx.fillStyle = '#5a3d2b'; ctx.fillRect(-6, 30, 12, 26);
  [[0, -52, 30], [0, -22, 40], [0, 10, 50]].forEach(([x, y, w]) => {
    ctx.fillStyle = el.c;
    ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x + w / 2, y + 26); ctx.lineTo(x - w / 2, y + 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x + w * 0.22, y - 4); ctx.lineTo(x - w * 0.22, y - 4); ctx.closePath(); ctx.fill();
  });
  circle(ctx, -12, 2, 4, '#ff6b6b');
  circle(ctx, 13, 18, 4, '#ffd166');
  circle(ctx, 0, -30, 4, '#ff7ab6');
}

function paintSnowflake(ctx, el) {
  ctx.strokeStyle = el.c; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i / 6) * Math.PI * 2);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -24); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-8, -21); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(8, -21); ctx.stroke();
    ctx.restore();
  }
  circle(ctx, 0, 0, 4.5, el.c);
}

function paintStocking(ctx, el) {
  ctx.fillStyle = el.c;
  ctx.beginPath();
  ctx.moveTo(-13, -30); ctx.lineTo(13, -30); ctx.lineTo(13, 8);
  ctx.quadraticCurveTo(13, 22, 28, 24);
  ctx.quadraticCurveTo(38, 26, 36, 36);
  ctx.quadraticCurveTo(34, 46, 20, 45);
  ctx.lineTo(-6, 42);
  ctx.quadraticCurveTo(-13, 40, -13, 30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff7ea';
  roundedRect(ctx, -15, -38, 30, 13, 5); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(13, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, 6); ctx.lineTo(13, 6); ctx.stroke();
  circle(ctx, 0, -18, 4, '#ffd166');
}

function paintChair(ctx, el) {
  ctx.fillStyle = el.c;
  roundedRect(ctx, -30, -52, 60, 62, 14); ctx.fill();
  ctx.fillStyle = '#a9744f';
  roundedRect(ctx, -22, -44, 44, 46, 10); ctx.fill();
  ctx.fillStyle = '#c94f4f';
  roundedRect(ctx, -34, 8, 68, 20, 9); ctx.fill();
  ctx.fillStyle = el.c;
  ctx.fillRect(-30, 28, 10, 34);
  ctx.fillRect(20, 28, 10, 34);
  ellipse(ctx, 0, -18, 15, 17, '#ffd166');
  circle(ctx, 0, -18, 6, '#ff8fab');
}

const ELEMENT_PAINTERS = {
  lantern: paintLantern, plant: paintPlant, flower: paintFlower,
  butterfly: paintButterfly, bird: paintBird, birds: paintBirds,
  book: paintBook, cup: paintCup, teapot: paintTeapot,
  candle: paintCandle, cat: paintCat, owl: paintOwl,
  mushroom: paintMushroom, pot: paintPot, star: paintStar,
  boat: paintBoat, fish: paintFish, shell: paintShell,
  flag: paintFlag, anchor: paintAnchor, buoy: paintBuoy,
  jar: paintJar, rug: paintRug, fruit: paintFruit,
  telescope: paintTelescope, gear: paintGear, clock: paintClock,
  globe: paintGlobe, planet: paintPlanet, pine: paintPine,
  snowflake: paintSnowflake, stocking: paintStocking, chair: paintChair,
};

export function drawElement(ctx, el) {
  const painter = ELEMENT_PAINTERS[el.t];
  if (!painter) return;
  ctx.save();
  ctx.translate(el.x, el.y);
  ctx.scale((el.flip ? -1 : 1) * el.s, el.s);
  painter(ctx, el);
  ctx.restore();
}

export function renderSceneToCanvas(scene, elements) {
  const canvas = document.createElement('canvas');
  canvas.width = PANEL_WIDTH * 2;
  canvas.height = PANEL_HEIGHT * 2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  const backdrop = BACKDROP_PAINTERS[scene.id] || paintConservatoryBackdrop;
  backdrop(ctx);
  elements.forEach((el) => drawElement(ctx, el));
  // Soft vignette so both panels share one moody frame.
  const vignette = ctx.createRadialGradient(308, 280, 240, 308, 280, 470);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, PANEL_WIDTH, PANEL_HEIGHT);
  return canvas;
}
