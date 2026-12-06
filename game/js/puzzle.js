/* The Lantern Keeper — puzzles. The chain is the story, not combinatorics:
   oil and wick from the cottage, matches earned from Bram by proving you
   carry them, then the great lamp in order: oil, wick, match. Every wrong
   combination answers with a hint, never silence. */

"use strict";

function takeItem(hotspot) {
  const id = hotspot.item;
  if (id === "oil") game.flags.oilTaken = true;
  if (id === "wick") game.flags.wickTaken = true;
  if (id === "logbook") game.flags.logTaken = true;
  addItem(id);
  playChime();
  const lines = {
    oil: "Wren: The oil can — half full, and it smells of last autumn. One thing the lamp needs, found.",
    wick: "Wren: A fresh wick, braided tight. The lamp will drink the oil through this.",
    logbook: "Wren: The old keeper's logbook. 'Trim the wick. Mind the wind. Never let it go dark.'",
  };
  showDialogue("Wren", [lines[id] || "Wren: Taken."]);
}

function useItemOn(itemId, hotspot) {
  // The great lamp is the only thing objects are used on.
  if (hotspot.id !== "greatlamp") {
    showDialogue("Wren", ["Wren: That won't work there. The " + ITEMS[itemId].name.toLowerCase() + " belongs at the great lamp."]);
    return;
  }
  if (itemId === "oil") {
    if (game.flags.oilInLamp) {
      showDialogue("Wren", ["Wren: The oil is already in. The lamp is fed — now it needs a wick."]);
    } else {
      game.flags.oilInLamp = true;
      removeItem("oil");
      playChime();
      showDialogue("Wren", ["Wren: Oil poured, slow and steady. The reservoir glints in the dark. Now the wick."]);
    }
    return;
  }
  if (itemId === "wick") {
    if (!game.flags.oilInLamp) {
      showDialogue("Wren", ["Wren: A dry wick in an empty lamp would only smoke. Oil first — then the wick."]);
    } else if (game.flags.wickInLamp) {
      showDialogue("Wren", ["Wren: The wick is already fitted, trimmed and waiting. Now — a flame."]);
    } else {
      game.flags.wickInLamp = true;
      removeItem("wick");
      playChime();
      showDialogue("Wren", ["Wren: Wick fitted and trimmed. One strike of a match, and the dark ends."]);
    }
    return;
  }
  if (itemId === "matches") {
    if (!game.flags.oilInLamp || !game.flags.wickInLamp) {
      showDialogue("Wren", ["Wren: Not yet — a match in an empty lamp is just a burnt finger. Oil first, then the wick."]);
    } else {
      lightTheLamp();
    }
    return;
  }
  if (itemId === "logbook") {
    showDialogue("Wren", ["Wren: The logbook says it plainly: 'Oil, wick, flame — in that order. Never let it go dark.'"]);
  }
}

function lightTheLamp() {
  game.flags.lampLit = true;
  game.flags.won = true;
  playFanfare();
  showDialogue("Wren", [
    "Wren: ...there. The flame catches — small, then tall, then gold.",
    "Wren: The light is back over the bay. Three nights of dark, ended by one small flame.",
  ]);
  setTimeout(() => {
    document.getElementById("win-banner").classList.remove("hidden");
  }, 3600);
}

/* What a hotspot does when Wren arrives at it. */
function activateHotspot(hotspot) {
  // An armed inventory object takes priority over the hotspot's own action.
  if (game.selected) {
    const item = game.selected;
    game.selected = null;
    renderInventory();
    useItemOn(item, hotspot);
    return;
  }
  switch (hotspot.kind) {
    case "take":
      takeItem(hotspot);
      break;
    case "look":
      showDialogue("Wren", [LOOK_LINES[hotspot.id] || "Wren: Nothing more to see here."]);
      break;
    case "talk":
      showDialogue("Bram", bramLines());
      break;
    case "go":
      setScene(hotspot.to);
      playStep();
      break;
    case "lamp": {
      if (game.flags.lampLit) {
        showDialogue("Wren", ["Wren: Burning steady and gold. The bay can see us again."]);
      } else if (!game.flags.oilInLamp) {
        showDialogue("Wren", ["Wren: The great lamp — cold, dark, its glass clouded. It needs oil first, then a wick, then a flame."]);
      } else if (!game.flags.wickInLamp) {
        showDialogue("Wren", ["Wren: Oil is in. The wick seat sits empty — fit the wick before any flame."]);
      } else {
        showDialogue("Wren", ["Wren: Oil in, wick fitted. All it needs now is a match."]);
      }
      break;
    }
    default:
      showDialogue("Wren", ["Wren: Nothing happens."]);
  }
}

/* ---- tiny synthesized sounds: no audio files, no network ---- */
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; }
  }
  return audioCtx;
}
function tone(freq, at, dur, vol) {
  const ac = ensureAudio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ac.currentTime + at);
  gain.gain.exponentialRampToValueAtTime(vol, ac.currentTime + at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}
function playChime() { tone(660, 0, 0.25, 0.12); tone(880, 0.09, 0.3, 0.10); }
function playStep() { tone(220, 0, 0.12, 0.06); }
function playFanfare() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.5, 0.12));
}
