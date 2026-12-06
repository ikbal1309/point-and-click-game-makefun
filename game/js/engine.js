/* The Lantern Keeper — engine. The game loop, mouse and keyboard input,
   walking, and the cursor that says what will answer back. Clicking a
   hotspot walks Wren there first; the action fires on arrival. */

"use strict";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const hotspotLabel = document.getElementById("hotspot-label");
const cursorTip = document.getElementById("cursor-tip");

const WALK_SPEED = 260; // canvas pixels per second

function canvasPoint(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - r.left) * (canvas.width / r.width),
    y: (ev.clientY - r.top) * (canvas.height / r.height),
  };
}

function walkTo(x, y, then) {
  const scene = currentScene();
  const destY = Math.max(500, Math.min(scene.walkY + 40, y));
  game.target = { x: Math.max(60, Math.min(1220, x)), y: destY, then: then || null };
  game.wren.walking = true;
}

canvas.addEventListener("mousemove", (ev) => {
  const p = canvasPoint(ev);
  const h = hotspotAt(p.x, p.y);
  game.hover = h;
  // Cursor tip follows the mouse and names the verb.
  if (h) {
    cursorTip.textContent = h.verb + " — " + h.label;
    cursorTip.style.left = ev.clientX - canvas.getBoundingClientRect().left + "px";
    cursorTip.style.top = ev.clientY - canvas.getBoundingClientRect().top + "px";
    cursorTip.classList.remove("hidden");
    hotspotLabel.textContent = h.label;
    hotspotLabel.style.left = (h.x + h.w / 2) + "px";
    hotspotLabel.style.top = h.y + "px";
    hotspotLabel.classList.remove("hidden");
    canvas.style.cursor = "pointer";
  } else {
    cursorTip.classList.add("hidden");
    hotspotLabel.classList.add("hidden");
    canvas.style.cursor = "none";
  }
});

canvas.addEventListener("mouseleave", () => {
  game.hover = null;
  cursorTip.classList.add("hidden");
  hotspotLabel.classList.add("hidden");
});

canvas.addEventListener("click", (ev) => {
  ensureAudio();
  if (dialogueOpen()) { advanceDialogue(); return; }
  const p = canvasPoint(ev);
  const h = hotspotAt(p.x, p.y);
  if (h) {
    // Walk to the hotspot, then act — walking and using answer at once.
    const destX = Math.max(80, Math.min(1200, h.x + h.w / 2));
    walkTo(destX, currentScene().walkY, () => activateHotspot(h));
  } else {
    walkTo(p.x, p.y, null);
  }
});

/* Keyboard: Tab cycles hotspots, Enter walks to the focused one, 1/2/3
   jump between scenes you have already reached, Esc closes dialogue. */
const visited = new Set(["cottage"]);
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape") {
    if (dialogueOpen()) closeDialogue();
    game.selected = null;
    renderInventory();
    return;
  }
  if (dialogueOpen()) {
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); advanceDialogue(); }
    return;
  }
  const spots = currentScene().hotspots;
  if (ev.key === "Tab") {
    ev.preventDefault();
    game.focusIndex = (game.focusIndex + 1) % spots.length;
    const h = spots[game.focusIndex];
    game.hover = h;
    hotspotLabel.textContent = h.label + "  (Enter to use)";
    hotspotLabel.style.left = (h.x + h.w / 2) + "px";
    hotspotLabel.style.top = h.y + "px";
    hotspotLabel.classList.remove("hidden");
  } else if (ev.key === "Enter" && game.focusIndex >= 0) {
    const h = spots[game.focusIndex];
    walkTo(h.x + h.w / 2, currentScene().walkY, () => activateHotspot(h));
  } else if (ev.key === "1" || ev.key === "2" || ev.key === "3") {
    const order = ["cottage", "cliff", "lamp"];
    const id = order[Number(ev.key) - 1];
    if (visited.has(id)) setScene(id);
  }
});

document.getElementById("play-again").addEventListener("click", () => {
  const keep = freshState();
  Object.assign(game, keep);
  visited.clear();
  visited.add("cottage");
  document.getElementById("win-banner").classList.add("hidden");
  setScene("cottage");
  renderInventory();
  showDialogue("Wren", ["Wren: The lamp room has been dark for three nights. Oil, a wick, a flame — and the bay will see again."]);
});

document.getElementById("dialogue").addEventListener("click", () => advanceDialogue());

/* ---- main loop ---- */
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  game.time += dt;

  // Walk Wren toward her target.
  if (game.target) {
    const w = game.wren;
    const dx = game.target.x - w.x;
    const dy = game.target.y - w.y;
    const dist = Math.hypot(dx, dy);
    const step = WALK_SPEED * dt;
    if (dist <= step + 1) {
      w.x = game.target.x;
      w.y = game.target.y;
      w.walking = false;
      const then = game.target.then;
      game.target = null;
      if (then) then();
    } else {
      w.dir = dx >= 0 ? 1 : -1;
      w.x += (dx / dist) * step;
      w.y += (dy / dist) * step;
      w.phase += dt * 11;
    }
  } else if (!game.wren.walking) {
    game.wren.phase += dt * 2;
  }

  paintScene(ctx, game.time);
  if (game.scene === "cliff") drawBram(ctx, 890, 560, game.time);
  drawWren(ctx, game.wren.x, game.wren.y, game.wren.phase, game.wren.dir, game.wren.walking);
  requestAnimationFrame(frame);
}
