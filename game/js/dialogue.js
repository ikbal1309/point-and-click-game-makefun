/* The Lantern Keeper — dialogue. A typewriter box at the bottom of the
   screen. Bram remembers what you did: his lines branch on whether you
   have met him before and whether you carry oil and a wick. */

"use strict";

const dialogueBox = document.getElementById("dialogue");
const dialogueSpeaker = document.getElementById("dialogue-speaker");
const dialogueText = document.getElementById("dialogue-text");
const dialogueNext = document.getElementById("dialogue-next");

let typeTimer = null;

function showDialogue(speaker, lines) {
  game.dialogue = { speaker, lines, index: 0 };
  dialogueBox.classList.remove("hidden");
  renderDialogueLine();
}

function renderDialogueLine() {
  const d = game.dialogue;
  if (!d) return;
  dialogueSpeaker.textContent = d.speaker;
  const full = d.lines[d.index];
  dialogueText.textContent = "";
  dialogueNext.textContent = d.index < d.lines.length - 1 ? "click to continue \u25b6" : "click to close \u2715";
  // Typewriter reveal; a second click finishes the line at once.
  let i = 0;
  clearInterval(typeTimer);
  typeTimer = setInterval(() => {
    i += 2;
    dialogueText.textContent = full.slice(0, i);
    if (i >= full.length) clearInterval(typeTimer);
  }, 18);
}

function advanceDialogue() {
  const d = game.dialogue;
  if (!d) return;
  const full = d.lines[d.index];
  if (dialogueText.textContent.length < full.length) {
    clearInterval(typeTimer);
    dialogueText.textContent = full;
    return;
  }
  d.index++;
  if (d.index >= d.lines.length) {
    closeDialogue();
  } else {
    renderDialogueLine();
  }
}

function closeDialogue() {
  game.dialogue = null;
  clearInterval(typeTimer);
  dialogueBox.classList.add("hidden");
}

function dialogueOpen() { return game.dialogue !== null; }

/* Bram's lines. He remembers: first meeting, return visit, and the moment
   you prove yourself a real keeper by carrying oil and a wick. */
function bramLines() {
  if (!game.flags.bramMet) {
    game.flags.bramMet = true;
    if (hasItem("oil") && hasItem("wick")) {
      game.flags.bramGaveMatches = true;
      addItem("matches");
      return [
        "Bram: Well now. Oil in your satchel and a fresh wick — you ARE the new keeper.",
        "Bram: The lamp room has been dark three nights. The ships out there steer by memory alone.",
        "Bram: Take my matches. Six left, kept dry. Strike one, and mind the wind when you open the glass.",
      ];
    }
    return [
      "Bram: Evening, keeper. Or keeper-to-be, by the look of you — no oil on your hands yet.",
      "Bram: The great lamp wants three things: oil, a wick, and a flame. Fetch the first two from your cottage.",
      "Bram: Come back when your satchel smells of oil, and I'll see about the flame.",
    ];
  }
  if (!game.flags.bramGaveMatches && hasItem("oil") && hasItem("wick")) {
    game.flags.bramGaveMatches = true;
    addItem("matches");
    return [
      "Bram: There it is — oil and wick, just as I said. You're a keeper after all.",
      "Bram: Take my matches. Strike one inside the lamp room, nowhere else. The wind out here eats flames.",
    ];
  }
  if (game.flags.bramGaveMatches && !game.flags.lampLit) {
    return [
      "Bram: Matches in hand? Then up the stairs, keeper. The lamp is waiting, and so is the bay.",
      "Bram: Oil first, then the wick, then the match. In that order, or you'll only smoke the glass.",
    ];
  }
  if (game.flags.lampLit) {
    return [
      "Bram: Look at that — the light is back! I can see it from here, warm as a hearth.",
      "Bram: The ships will find the bay tonight. You did well, keeper. You did very well.",
    ];
  }
  return [
    "Bram: Oil and a wick, keeper. Your cottage holds both. I'll keep the matches warm till then.",
  ];
}

/* One-off narration lines for looking at things. */
const LOOK_LINES = {
  lantern: "Wren: My little brass lantern. It has walked every cliff path on this bay — tonight it walks again.",
  window: "Wren: Three nights dark. Out there, the fishing boats steer by the moon and by luck alone.",
  post: "Wren: The way lantern. Its glass is cold. It only wakes when the great lamp wakes.",
  gull: "Wren: Even the gull looks lost without the light. It circles the same rock, waiting.",
  lampwindow: "Wren: The whole bay sleeps below. One flame up here, and every boat knows where home is.",
};
