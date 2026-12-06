/* The Lantern Keeper — game state: scenes, hotspots, items and flags.
   One file owns "what exists"; paint.js owns "what it looks like" and
   puzzle.js owns "what happens when you touch it". */

"use strict";

/* Item catalogue. Icons are inline SVG strings rendered by inventory.js. */
const ITEMS = {
  oil: {
    id: "oil",
    name: "Oil Can",
    blurb: "Lamp oil, pressed from last autumn's olives. Still half full.",
    icon: '<svg viewBox="0 0 48 48"><path d="M14 20h16l4 16a4 4 0 0 1-4 5H18a4 4 0 0 1-4-5z" fill="#c98a2e" stroke="#5a3a08" stroke-width="2"/><path d="M30 22l10-8 2 4-9 8z" fill="#c98a2e" stroke="#5a3a08" stroke-width="2"/><path d="M18 20v-6h8v6" fill="#8a6d2f" stroke="#5a3a08" stroke-width="2"/><circle cx="22" cy="12" r="3" fill="#ffd978" stroke="#5a3a08" stroke-width="2"/></svg>',
  },
  wick: {
    id: "wick",
    name: "Wick",
    blurb: "A fresh cotton wick, braided tight. It will drink the oil and hold a flame.",
    icon: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="14" fill="none" stroke="#f3e6c8" stroke-width="5"/><circle cx="24" cy="24" r="8" fill="none" stroke="#d9c9a0" stroke-width="4"/><path d="M38 24h8" stroke="#f3e6c8" stroke-width="4" stroke-linecap="round"/></svg>',
  },
  matches: {
    id: "matches",
    name: "Matches",
    blurb: "Bram's matchbox. Six matches left, kept dry in waxed paper.",
    icon: '<svg viewBox="0 0 48 48"><rect x="10" y="16" width="28" height="18" rx="2" fill="#7a3b2e" stroke="#3d1a12" stroke-width="2"/><rect x="10" y="16" width="28" height="7" fill="#a8543f"/><path d="M16 8l3 8M24 6l2 9M32 8l-2 8" stroke="#e8c96a" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="15" r="2" fill="#ff5a3c"/><circle cx="25" cy="14" r="2" fill="#ff5a3c"/><circle cx="31" cy="15" r="2" fill="#ff5a3c"/></svg>',
  },
  logbook: {
    id: "logbook",
    name: "Logbook",
    blurb: "The old keeper's logbook. Last line: 'Trim the wick. Mind the wind. Never let it go dark.'",
    icon: '<svg viewBox="0 0 48 48"><rect x="10" y="8" width="28" height="32" rx="2" fill="#2e4a6b" stroke="#12233a" stroke-width="2"/><path d="M24 8v32" stroke="#12233a" stroke-width="2"/><path d="M14 14h7M14 20h7M14 26h7M28 14h6M28 20h6" stroke="#cfe3ff" stroke-width="2" stroke-linecap="round"/></svg>',
  },
};

/* Scenes. Each hotspot: id, label, verb shown at the cursor, rect in
   1280x720 canvas space, and the kind of thing it is. */
const SCENES = {
  cottage: {
    id: "cottage",
    name: "Wren's Cottage",
    walkY: 560,
    start: { x: 640, y: 560 },
    hotspots: [
      { id: "oilcan", label: "Oil can", verb: "Take", x: 300, y: 430, w: 90, h: 110, kind: "take", item: "oil" },
      { id: "drawer", label: "Wick drawer", verb: "Open", x: 900, y: 420, w: 130, h: 120, kind: "take", item: "wick" },
      { id: "lantern", label: "Brass lantern", verb: "Look", x: 590, y: 250, w: 100, h: 120, kind: "look" },
      { id: "window", label: "Window — the dark bay", verb: "Look", x: 1050, y: 130, w: 150, h: 190, kind: "look" },
      { id: "door", label: "Door to the cliff path", verb: "Go", x: 80, y: 300, w: 120, h: 240, kind: "go", to: "cliff" },
    ],
  },
  cliff: {
    id: "cliff",
    name: "The Cliff Path",
    walkY: 580,
    start: { x: 300, y: 580 },
    hotspots: [
      { id: "bram", label: "Bram, the old fisherman", verb: "Talk", x: 830, y: 300, w: 120, h: 260, kind: "talk" },
      { id: "post", label: "Way lantern post", verb: "Look", x: 520, y: 330, w: 90, h: 220, kind: "look" },
      { id: "gull", label: "A grey gull", verb: "Look", x: 180, y: 180, w: 110, h: 80, kind: "look" },
      { id: "pathup", label: "Stairs to the lamp room", verb: "Go", x: 1080, y: 380, w: 150, h: 200, kind: "go", to: "lamp" },
      { id: "pathdown", label: "Path back to the cottage", verb: "Go", x: 60, y: 430, w: 130, h: 150, kind: "go", to: "cottage" },
    ],
  },
  lamp: {
    id: "lamp",
    name: "The Lamp Room",
    walkY: 580,
    start: { x: 340, y: 580 },
    hotspots: [
      { id: "greatlamp", label: "The great lamp", verb: "Use", x: 560, y: 180, w: 170, h: 330, kind: "lamp" },
      { id: "logtable", label: "Keeper's logbook", verb: "Read", x: 150, y: 500, w: 160, h: 100, kind: "take", item: "logbook" },
      { id: "lampwindow", label: "Window — the sleeping bay", verb: "Look", x: 1010, y: 140, w: 170, h: 210, kind: "look" },
      { id: "stairsdown", label: "Stairs down to the cliff", verb: "Go", x: 40, y: 600, w: 130, h: 110, kind: "go", to: "cliff" },
    ],
  },
};

/* Fresh state for a new game. */
function freshState() {
  return {
    scene: "cottage",
    wren: { x: 640, y: 560, dir: 1, walking: false, phase: 0 },
    target: null,          // {x, y, then: function} — walk destination
    inventory: [],         // item ids, in pickup order
    selected: null,        // item id armed for "use on" clicks
    flags: {
      oilTaken: false,
      wickTaken: false,
      logTaken: false,
      bramMet: false,      // Bram has been talked to at least once
      bramGaveMatches: false,
      oilInLamp: false,
      wickInLamp: false,
      lampLit: false,
      won: false,
    },
    dialogue: null,        // {speaker, lines[], index} while open
    hover: null,           // hotspot under the cursor
    focusIndex: -1,        // keyboard hotspot cycling
    time: 0,               // seconds since load, drives idle animation
    toastUntil: 0,
  };
}

const game = freshState();

/* ---- small state helpers ---- */
function hasItem(id) { return game.inventory.includes(id); }
function addItem(id) {
  if (!hasItem(id)) game.inventory.push(id);
  renderInventory();
}
function removeItem(id) {
  game.inventory = game.inventory.filter((i) => i !== id);
  if (game.selected === id) game.selected = null;
  renderInventory();
}
function currentScene() { return SCENES[game.scene]; }
function hotspotAt(x, y) {
  return currentScene().hotspots.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
}
function setScene(id) {
  game.scene = id;
  const scene = SCENES[id];
  game.wren.x = scene.start.x;
  game.wren.y = scene.start.y;
  game.target = null;
  game.hover = null;
  game.focusIndex = -1;
  document.getElementById("scene-name").textContent = scene.name;
}
