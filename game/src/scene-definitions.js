// Scene definitions for The Night Conservatory.
// Every scene is a list of hand-placed drawn elements plus a list of
// differences. A difference names one element and how the right-hand
// picture mutates it: remove it, add a ghost element, recolour it,
// move it, resize it, flip it, or change how many of it there are.
// The first differences in each list are the fair, friendly ones;
// the last two only appear on Master difficulty.

function element(type, x, y, scale, colour, extra) {
  return Object.assign({ t: type, x, y, s: scale || 1, c: colour || '#ffb347' }, extra || {});
}

function difference(elementIndex, kind, label, extra) {
  return Object.assign({ el: elementIndex, kind, label }, extra || {});
}

function buildConservatoryElements() {
  const els = [];
  // Hanging lanterns across the glass dome.
  els.push(element('lantern', 72, 96, 1.05, '#ffb347'));        // 0
  els.push(element('lantern', 178, 70, 0.85, '#ffd166'));       // 1
  els.push(element('lantern', 292, 104, 1.15, '#ff9e5e'));      // 2
  els.push(element('lantern', 408, 72, 0.85, '#ffd166'));       // 3
  els.push(element('lantern', 516, 100, 1.05, '#ffb347'));      // 4
  // Stars and moon motes in the glass.
  els.push(element('star', 128, 170, 0.8, '#fff3c4'));          // 5
  els.push(element('star', 352, 160, 0.65, '#ffe9a8'));         // 6
  els.push(element('star', 470, 176, 0.9, '#fff3c4'));          // 7
  els.push(element('star', 238, 196, 0.55, '#ffe9a8'));         // 8
  // Butterflies drifting between the leaves.
  els.push(element('butterfly', 150, 252, 1.0, '#ff7ab6'));     // 9
  els.push(element('butterfly', 330, 226, 0.85, '#7ad7ff'));    // 10
  els.push(element('butterfly', 486, 262, 1.1, '#c39bff'));     // 11
  // A branch of sleeping birds, upper right.
  els.push(element('birds', 452, 196, 1.0, '#8fd0ff', { n: 3 })); // 12
  els.push(element('owl', 96, 330, 1.0, '#b08968'));            // 13
  els.push(element('cat', 474, 414, 1.1, '#7a7fa8'));          // 14
  // Potted plants along the floor.
  els.push(element('plant', 64, 470, 1.25, '#2fae72'));         // 15
  els.push(element('plant', 150, 492, 1.0, '#37c978'));         // 16
  els.push(element('plant', 238, 466, 1.35, '#27965f'));        // 17
  els.push(element('plant', 402, 486, 1.05, '#37c978'));        // 18
  els.push(element('plant', 566, 478, 1.2, '#2fae72'));         // 19
  // Flowers tucked between the pots.
  els.push(element('flower', 108, 428, 0.95, '#ff6b9d'));       // 20
  els.push(element('flower', 196, 442, 0.8, '#ffd166'));        // 21
  els.push(element('flower', 356, 436, 0.9, '#ff8fab'));        // 22
  els.push(element('flower', 452, 424, 0.8, '#c39bff'));        // 23
  els.push(element('mushroom', 292, 508, 0.9, '#ff6b6b'));      // 24
  els.push(element('mushroom', 330, 520, 0.65, '#ffa07a'));     // 25
  // The detective's tea table, centre stage.
  els.push(element('book', 268, 352, 1.0, '#c94f4f'));          // 26
  els.push(element('book', 300, 344, 0.9, '#3f7fbf'));          // 27
  els.push(element('book', 330, 354, 0.8, '#2fae72'));          // 28
  els.push(element('teapot', 382, 338, 1.05, '#e8b04b'));       // 29
  els.push(element('cup', 432, 362, 0.9, '#fff1d6'));           // 30
  els.push(element('candle', 222, 344, 0.95, '#ffd166'));       // 31
  els.push(element('candle', 470, 336, 0.8, '#ffb347'));        // 32
  // Extra pots and a watering can silhouette.
  els.push(element('pot', 196, 384, 0.9, '#c96f4a'));           // 33
  els.push(element('pot', 520, 386, 1.0, '#b85c38'));           // 34
  els.push(element('flower', 520, 348, 0.85, '#ffd166'));       // 35
  els.push(element('bird', 238, 282, 0.9, '#ffd166'));          // 36
  els.push(element('butterfly', 262, 300, 0.7, '#ffb3d9', { ghost: true })); // 37 added on right
  els.push(element('star', 560, 210, 0.7, '#fff3c4'));          // 38
  els.push(element('plant', 320, 500, 0.85, '#37c978'));        // 39
  return els;
}

function buildHarborElements() {
  const els = [];
  els.push(element('bird', 110, 96, 0.9, '#ffffff'));          // 0
  els.push(element('birds', 300, 82, 0.95, '#eaf6ff', { n: 3 })); // 1
  els.push(element('bird', 500, 108, 0.85, '#ffffff'));         // 2
  els.push(element('star', 200, 140, 0.6, '#ffe9a8'));          // 3
  els.push(element('boat', 150, 330, 1.25, '#c94f4f'));         // 4
  els.push(element('boat', 372, 356, 1.45, '#3f7fbf'));         // 5
  els.push(element('boat', 528, 318, 0.95, '#2fae72'));         // 6
  els.push(element('flag', 150, 252, 0.9, '#ffd166'));          // 7
  els.push(element('flag', 372, 262, 1.0, '#ff6b9d'));          // 8
  els.push(element('flag', 528, 252, 0.8, '#7ad7ff'));          // 9
  els.push(element('lantern', 84, 430, 0.95, '#ffb347'));       // 10
  els.push(element('lantern', 548, 438, 0.95, '#ffd166'));      // 11
  els.push(element('buoy', 258, 440, 1.0, '#ff6b6b'));         // 12
  els.push(element('buoy', 452, 462, 0.85, '#ffb347'));        // 13
  els.push(element('fish', 120, 500, 0.95, '#ff9e5e'));         // 14
  els.push(element('fish', 300, 516, 0.85, '#7ad7ff'));         // 15
  els.push(element('fish', 500, 508, 1.0, '#ffd166'));         // 16
  els.push(element('shell', 200, 472, 0.85, '#ffb3d9'));        // 17
  els.push(element('shell', 392, 492, 0.75, '#fff1d6'));        // 18
  els.push(element('anchor', 316, 428, 0.95, '#5c6b7a'));       // 19
  els.push(element('cat', 92, 356, 0.95, '#3a3f5c'));           // 20
  els.push(element('pot', 540, 392, 0.85, '#c96f4a'));          // 21
  els.push(element('flower', 540, 356, 0.8, '#ff6b9d'));        // 22
  els.push(element('candle', 210, 392, 0.8, '#ffd166'));        // 23
  els.push(element('book', 452, 398, 0.85, '#2fae72'));         // 24
  els.push(element('cup', 486, 404, 0.8, '#fff1d6'));           // 25
  els.push(element('star', 430, 150, 0.7, '#fff3c4'));          // 26
  els.push(element('butterfly', 240, 210, 0.8, '#ff7ab6'));     // 27
  els.push(element('fish', 190, 452, 0.7, '#c39bff', { ghost: true })); // 28 added
  els.push(element('lantern', 316, 180, 0.75, '#ffb347'));      // 29
  els.push(element('shell', 84, 516, 0.7, '#ffd166'));          // 30
  els.push(element('bird', 420, 196, 0.75, '#ffffff'));         // 31
  return els;
}

function buildBazaarElements() {
  const els = [];
  els.push(element('lantern', 80, 92, 1.0, '#ff9e5e'));         // 0
  els.push(element('lantern', 196, 72, 0.85, '#ffd166'));       // 1
  els.push(element('lantern', 308, 96, 1.1, '#ff7ab6'));        // 2
  els.push(element('lantern', 424, 72, 0.85, '#ffd166'));       // 3
  els.push(element('lantern', 536, 94, 1.0, '#ffb347'));        // 4
  els.push(element('rug', 120, 300, 1.0, '#c94f4f'));           // 5
  els.push(element('rug', 308, 292, 1.1, '#3f7fbf'));           // 6
  els.push(element('rug', 496, 300, 1.0, '#7b4fa6'));           // 7
  els.push(element('jar', 84, 430, 1.0, '#e8b04b'));            // 8
  els.push(element('jar', 140, 444, 0.9, '#ff6b6b'));           // 9
  els.push(element('jar', 196, 428, 1.05, '#2fae72'));          // 10
  els.push(element('jar', 420, 432, 1.0, '#ff9e5e'));           // 11
  els.push(element('jar', 478, 446, 0.9, '#c39bff'));           // 12
  els.push(element('jar', 534, 430, 1.05, '#ffd166'));          // 13
  els.push(element('fruit', 262, 448, 0.95, '#ff8c42'));        // 14
  els.push(element('fruit', 308, 458, 0.85, '#e63946'));        // 15
  els.push(element('fruit', 354, 448, 0.95, '#ffd166'));        // 16
  els.push(element('teapot', 308, 384, 1.1, '#c0c8d8'));        // 17
  els.push(element('cup', 250, 398, 0.8, '#fff1d6'));           // 18
  els.push(element('cup', 366, 398, 0.8, '#ffb3d9'));           // 19
  els.push(element('cat', 496, 500, 1.05, '#8a5a3b'));          // 20
  els.push(element('bird', 120, 196, 0.85, '#7ad7ff'));         // 21
  els.push(element('birds', 470, 186, 0.9, '#ffd166', { n: 3 })); // 22
  els.push(element('butterfly', 308, 196, 0.85, '#ff7ab6'));    // 23
  els.push(element('candle', 84, 508, 0.85, '#ffd166'));        // 24
  els.push(element('candle', 196, 514, 0.75, '#ffb347'));       // 25
  els.push(element('book', 420, 508, 0.9, '#3f7fbf'));          // 26
  els.push(element('pot', 140, 512, 0.85, '#c96f4a'));          // 27
  els.push(element('flower', 140, 478, 0.8, '#ff6b9d'));        // 28
  els.push(element('star', 308, 150, 0.7, '#fff3c4'));          // 29
  els.push(element('fruit', 308, 512, 0.8, '#7bc950', { ghost: true })); // 30 added
  els.push(element('jar', 262, 388, 0.7, '#7ad7ff'));           // 31
  els.push(element('lantern', 308, 240, 0.7, '#ffd166'));      // 32
  return els;
}

function buildObservatoryElements() {
  const els = [];
  els.push(element('star', 84, 84, 0.9, '#fff3c4'));            // 0
  els.push(element('star', 200, 130, 0.65, '#ffe9a8'));         // 1
  els.push(element('star', 420, 96, 0.8, '#fff3c4'));           // 2
  els.push(element('star', 540, 150, 0.7, '#ffe9a8'));          // 3
  els.push(element('planet', 492, 226, 1.1, '#ff9e5e'));        // 4
  els.push(element('planet', 118, 226, 0.85, '#7ad7ff'));       // 5
  els.push(element('telescope', 308, 380, 1.5, '#c9a24b'));     // 6
  els.push(element('gear', 110, 380, 1.1, '#8a94a6'));          // 7
  els.push(element('gear', 178, 438, 0.85, '#c9a24b'));         // 8
  els.push(element('gear', 506, 392, 1.0, '#8a94a6'));          // 9
  els.push(element('gear', 452, 452, 0.75, '#c9a24b'));         // 10
  els.push(element('clock', 308, 150, 1.15, '#e8dcc0'));        // 11
  els.push(element('clock', 96, 300, 0.8, '#ffd166'));          // 12
  els.push(element('clock', 522, 306, 0.8, '#ffb3d9'));         // 13
  els.push(element('globe', 190, 300, 1.0, '#3f7fbf'));         // 14
  els.push(element('globe', 430, 300, 0.9, '#2fae72'));         // 15
  els.push(element('book', 150, 508, 0.95, '#c94f4f'));         // 16
  els.push(element('book', 196, 500, 0.85, '#3f7fbf'));         // 17
  els.push(element('book', 430, 508, 0.9, '#7b4fa6'));          // 18
  els.push(element('candle', 250, 492, 0.9, '#ffd166'));        // 19
  els.push(element('candle', 372, 492, 0.9, '#ffb347'));        // 20
  els.push(element('owl', 540, 500, 1.0, '#b08968'));           // 21
  els.push(element('cat', 76, 500, 0.95, '#7a7fa8'));           // 22
  els.push(element('lantern', 308, 252, 0.85, '#ffb347'));      // 23
  els.push(element('cup', 308, 500, 0.85, '#fff1d6'));          // 24
  els.push(element('butterfly', 238, 210, 0.75, '#c39bff'));    // 25
  els.push(element('star', 372, 196, 0.6, '#fff3c4', { ghost: true })); // 26 added
  els.push(element('gear', 308, 452, 0.65, '#aab4c4'));         // 27
  els.push(element('planet', 308, 70, 0.7, '#ff7ab6'));         // 28
  els.push(element('bird', 170, 170, 0.8, '#8fd0ff'));          // 29
  return els;
}

function buildCabinElements() {
  const els = [];
  els.push(element('pine', 76, 250, 1.2, '#2fae72'));           // 0 seen through window
  els.push(element('pine', 150, 270, 0.95, '#27965f'));         // 1
  els.push(element('snowflake', 110, 130, 0.9, '#ffffff'));     // 2
  els.push(element('snowflake', 180, 170, 0.7, '#eaf6ff'));     // 3
  els.push(element('snowflake', 70, 190, 0.65, '#ffffff'));     // 4
  els.push(element('clock', 308, 110, 1.1, '#e8dcc0'));         // 5
  els.push(element('stocking', 452, 210, 0.95, '#e63946'));     // 6
  els.push(element('stocking', 506, 210, 0.95, '#2fae72'));     // 7
  els.push(element('stocking', 560, 210, 0.95, '#ffd166'));     // 8
  els.push(element('candle', 452, 330, 0.9, '#ffd166'));        // 9
  els.push(element('candle', 560, 330, 0.9, '#ffb347'));        // 10
  els.push(element('teapot', 506, 352, 1.05, '#c94f4f'));       // 11
  els.push(element('cup', 308, 420, 0.95, '#ff6b9d'));          // 12
  els.push(element('cup', 360, 428, 0.85, '#7ad7ff'));          // 13
  els.push(element('book', 238, 428, 0.95, '#3f7fbf'));         // 14
  els.push(element('book', 196, 436, 0.85, '#c94f4f'));         // 15
  els.push(element('cat', 150, 492, 1.15, '#e8e3d8'));          // 16
  els.push(element('chair', 452, 468, 1.1, '#8a5a3b'));         // 17
  els.push(element('rug', 308, 512, 1.15, '#c94f4f'));          // 18
  els.push(element('lantern', 250, 150, 0.85, '#ffb347'));      // 19
  els.push(element('lantern', 380, 150, 0.85, '#ffd166'));      // 20
  els.push(element('owl', 76, 420, 0.95, '#b08968'));           // 21
  els.push(element('plant', 560, 488, 1.0, '#2fae72'));         // 22
  els.push(element('flower', 560, 448, 0.8, '#ff6b9d'));        // 23
  els.push(element('mushroom', 308, 478, 0.8, '#ff6b6b'));      // 24
  els.push(element('star', 308, 196, 0.75, '#fff3c4'));         // 25
  els.push(element('birds', 308, 262, 0.9, '#ffd166', { n: 3 })); // 26
  els.push(element('butterfly', 420, 262, 0.8, '#ff7ab6'));     // 27
  els.push(element('snowflake', 96, 282, 0.75, '#ffffff', { ghost: true })); // 28 added
  els.push(element('gear', 506, 452, 0.7, '#c9a24b'));          // 29
  els.push(element('candle', 308, 340, 0.85, '#ffd166'));       // 30
  els.push(element('fruit', 412, 424, 0.85, '#ff8c42'));        // 31
  return els;
}

export const PANEL_WIDTH = 616;
export const PANEL_HEIGHT = 560;

export const SCENES = [
  {
    id: 'conservatory',
    name: 'The Night Conservatory',
    subtitle: 'Moonlight, glass and sleeping birds',
    baseDifferences: 7,
    seconds: 180,
    buildElements: buildConservatoryElements,
    differences: [
      difference(2, 'color', 'The middle lantern turned rose', { to: '#ff5a8a' }),
      difference(10, 'remove', 'A blue butterfly vanished'),
      difference(12, 'count', 'One sleeping bird flew away', { to: 2 }),
      difference(26, 'color', 'The red book turned teal', { to: '#1f9e8f' }),
      difference(30, 'move', 'The teacup slid sideways', { dx: 34, dy: -18 }),
      difference(17, 'resize', 'A fern grew taller', { to: 1.75 }),
      difference(37, 'add', 'A pink butterfly arrived'),
      difference(14, 'flip', 'The cat turned around'),
      difference(32, 'remove', 'A candle went out'),
    ],
  },
  {
    id: 'harbor',
    name: 'Dawn Harbor',
    subtitle: 'First light over quiet boats',
    baseDifferences: 8,
    seconds: 190,
    buildElements: buildHarborElements,
    differences: [
      difference(5, 'color', 'The big boat turned crimson', { to: '#c94f4f' }),
      difference(1, 'count', 'One gull left the flock', { to: 2 }),
      difference(12, 'move', 'A buoy drifted', { dx: -40, dy: 16 }),
      difference(8, 'color', 'A flag turned gold', { to: '#ffd166' }),
      difference(16, 'flip', 'A fish swam the other way'),
      difference(28, 'add', 'A violet fish appeared'),
      difference(22, 'remove', 'A harbour flower vanished'),
      difference(19, 'resize', 'The anchor grew', { to: 1.35 }),
      difference(3, 'remove', 'A morning star faded'),
      difference(25, 'move', 'The mug moved', { dx: -30, dy: -22 }),
    ],
  },
  {
    id: 'bazaar',
    name: 'The Spice Bazaar',
    subtitle: 'Saffron, silk and brass teapots',
    baseDifferences: 9,
    seconds: 200,
    buildElements: buildBazaarElements,
    differences: [
      difference(2, 'color', 'A lantern turned turquoise', { to: '#2ec4b6' }),
      difference(9, 'remove', 'A spice jar is missing'),
      difference(22, 'count', 'One bird left the wire', { to: 2 }),
      difference(6, 'color', 'The middle carpet turned emerald', { to: '#1f9e6e' }),
      difference(17, 'flip', 'The teapot spout swapped sides'),
      difference(30, 'add', 'A green apple appeared'),
      difference(15, 'resize', 'An orange grew', { to: 1.3 }),
      difference(20, 'move', 'The bazaar cat shifted', { dx: -36, dy: -10 }),
      difference(23, 'remove', 'A butterfly vanished'),
      difference(18, 'color', 'A tea glass turned violet', { to: '#c39bff' }),
      difference(29, 'remove', 'A star above the stalls faded'),
    ],
  },
  {
    id: 'observatory',
    name: "The Clockmaker's Observatory",
    subtitle: 'Gears, planets and patient owls',
    baseDifferences: 10,
    seconds: 210,
    buildElements: buildObservatoryElements,
    differences: [
      difference(4, 'color', 'A ringed planet turned violet', { to: '#9b5de5' }),
      difference(11, 'move', 'The great clock slid', { dx: 38, dy: 14 }),
      difference(7, 'resize', 'A gear grew', { to: 1.5 }),
      difference(26, 'add', 'A new star appeared'),
      difference(14, 'flip', 'A globe spun around'),
      difference(19, 'remove', 'A candle went out'),
      difference(6, 'color', 'The telescope turned silver', { to: '#c0c8d8' }),
      difference(22, 'flip', 'The cat turned around'),
      difference(2, 'remove', 'A star faded'),
      difference(24, 'move', 'The mug moved', { dx: 34, dy: -20 }),
      difference(25, 'remove', 'A butterfly vanished'),
      difference(13, 'color', 'A small clock turned teal', { to: '#1f9e8f' }),
    ],
  },
  {
    id: 'cabin',
    name: 'The Alpine Tea Cabin',
    subtitle: 'Snow outside, cinnamon inside',
    baseDifferences: 12,
    seconds: 220,
    buildElements: buildCabinElements,
    differences: [
      difference(7, 'color', 'A stocking turned violet', { to: '#9b5de5' }),
      difference(26, 'count', 'One bird left the garland', { to: 2 }),
      difference(12, 'move', 'A mug slid across the table', { dx: -38, dy: -16 }),
      difference(28, 'add', 'A snowflake appeared at the window'),
      difference(16, 'flip', 'The white cat turned around'),
      difference(5, 'resize', 'The wall clock grew', { to: 1.45 }),
      difference(23, 'remove', 'A flower vanished'),
      difference(19, 'color', 'A lantern turned rose', { to: '#ff5a8a' }),
      difference(14, 'color', 'A book turned emerald', { to: '#1f9e6e' }),
      difference(24, 'resize', 'A mushroom grew', { to: 1.2 }),
      difference(3, 'remove', 'A snowflake melted away'),
      difference(27, 'remove', 'A butterfly vanished'),
      difference(31, 'flip', 'An orange rolled over'),
      difference(10, 'remove', 'A candle went out'),
    ],
  },
];

export const DIFFICULTIES = {
  casual: { label: 'Casual', differenceDelta: -2, timeFactor: 1.35, hitRadius: 46 },
  detective: { label: 'Detective', differenceDelta: 0, timeFactor: 1.0, hitRadius: 40 },
  master: { label: 'Master', differenceDelta: 2, timeFactor: 0.72, hitRadius: 34 },
};

export function sceneByIndex(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}

export function activeDifferences(scene, difficultyKey) {
  const difficulty = DIFFICULTIES[difficultyKey] || DIFFICULTIES.detective;
  const count = Math.max(3, Math.min(scene.differences.length, scene.baseDifferences + difficulty.differenceDelta));
  return scene.differences.slice(0, count);
}
