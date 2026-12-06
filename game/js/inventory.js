/* The Lantern Keeper — inventory. The satchel strip at the bottom of the
   screen. Clicking an object arms it; clicking a hotspot while armed tries
   to use the object there. */

"use strict";

const inventorySlots = document.getElementById("inventory-slots");
const inventoryHelp = document.getElementById("inventory-help");

function renderInventory() {
  inventorySlots.innerHTML = "";
  for (let slot = 0; slot < 6; slot++) {
    const cell = document.createElement("div");
    cell.className = "inv-slot empty";
    const id = game.inventory[slot];
    if (id) {
      const item = ITEMS[id];
      cell.classList.remove("empty");
      cell.classList.add("filled");
      if (game.selected === id) cell.classList.add("selected");
      cell.innerHTML = item.icon + "<span>" + item.name + "</span>";
      cell.title = item.blurb;
      cell.addEventListener("click", () => selectItem(id));
    }
    inventorySlots.appendChild(cell);
  }
  if (game.selected) {
    inventoryHelp.textContent = ITEMS[game.selected].name + " selected — click where to use it, or click it again to put it away.";
  } else if (game.inventory.length === 0) {
    inventoryHelp.textContent = "Your satchel is empty. Click the glowing spots to find what the lamp needs.";
  } else {
    inventoryHelp.textContent = "Click an object, then click where to use it.";
  }
}

function selectItem(id) {
  game.selected = game.selected === id ? null : id;
  renderInventory();
  if (game.selected) {
    showToast(ITEMS[id].name + " — " + ITEMS[id].blurb);
  }
}

let toastTimer = null;
function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.remove("hidden");
  game.toastUntil = game.time + 4;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 4000);
}
