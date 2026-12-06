/* The Lantern Keeper — bootstrap. Starts the game in the cottage with the
   opening line, and honours ?shot=N presets so the maker can photograph
   each story beat as a real render of this same code:
     shot=1  cottage, oil and wick already found, intro dialogue open
     shot=2  cliff path, Bram talking, matches just earned
     shot=3  lamp room, oil and wick in the lamp, match ready
     shot=4  lamp room, the lamp lit, dawn over the bay
   No preset changes the rules — each is a state the game can reach by play. */

"use strict";

function applyShotPreset(shot) {
  if (shot === "1") {
    game.flags.oilTaken = true;
    game.flags.wickTaken = true;
    addItem("oil");
    addItem("wick");
    game.hover = SCENES.cottage.hotspots.find((h) => h.id === "oilcan") || null;
    game.wren.y = 510;
    showDialogue("Wren", ["Wren: Oil and wick ready. Bram on the cliff path will know where the matches are."]);
    return true;
  }
  if (shot === "2") {
    setScene("cliff");
    visited.add("cliff");
    game.flags.oilTaken = true;
    game.flags.wickTaken = true;
    game.flags.bramMet = true;
    game.flags.bramGaveMatches = true;
    addItem("oil");
    addItem("wick");
    addItem("matches");
    game.wren.x = 700;
    game.wren.y = 520;
    game.hover = SCENES.cliff.hotspots.find((h) => h.id === "bram") || null;
    showDialogue("Bram", ["Bram: Take my matches. Six left, kept dry. Strike one, and mind the wind when you open the glass."]);
    return true;
  }
  if (shot === "3") {
    setScene("lamp");
    visited.add("cliff");
    visited.add("lamp");
    game.flags.oilTaken = true;
    game.flags.wickTaken = true;
    game.flags.oilInLamp = true;
    game.flags.wickInLamp = true;
    game.flags.bramMet = true;
    game.flags.bramGaveMatches = true;
    addItem("matches");
    addItem("logbook");
    game.wren.x = 480;
    game.wren.y = 520;
    game.hover = SCENES.lamp.hotspots.find((h) => h.id === "greatlamp") || null;
    showDialogue("Wren", ["Wren: Oil in. Wick in. One strike of a match and the dark ends."]);
    return true;
  }
  if (shot === "4") {
    setScene("lamp");
    visited.add("cliff");
    visited.add("lamp");
    game.flags.oilTaken = true;
    game.flags.wickTaken = true;
    game.flags.oilInLamp = true;
    game.flags.wickInLamp = true;
    game.flags.lampLit = true;
    game.flags.won = true;
    game.flags.bramMet = true;
    game.flags.bramGaveMatches = true;
    addItem("matches");
    addItem("logbook");
    game.wren.x = 700;
    game.wren.y = 520;
    showDialogue("Wren", ["Wren: The light is back over the bay. Three nights of dark, ended by one small flame."]);
    return true;
  }
  return false;
}

function startGame() {
  renderInventory();
  setScene("cottage");
  const shot = new URLSearchParams(window.location.search).get("shot");
  const staged = shot ? applyShotPreset(shot) : false;
  if (!staged) {
    showDialogue("Wren", ["Wren: The lamp room has been dark for three nights. Oil, a wick, a flame — and the bay will see again."]);
  }
  // Typewriter text must be complete in still screenshots: finish it at once when staged.
  if (staged) {
    clearInterval(typeTimer);
    dialogueText.textContent = game.dialogue.lines[game.dialogue.index];
  }
  requestAnimationFrame(frame);
}

startGame();
