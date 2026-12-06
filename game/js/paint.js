/* The Lantern Keeper — scene painting. Every background is drawn fresh on
   the canvas with gradients and shapes: no image files, no borrowed art.
   paintScene(ctx) draws the current scene; drawHotspotGlow(ctx) marks the
   hotspot under the cursor so it reads as usable. */

"use strict";

function skyGradient(ctx, top, mid, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 720);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
}

function drawStars(ctx, count, seed) {
  ctx.save();
  let s = seed;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const x = rnd() * 1280, y = rnd() * 300, r = rnd() * 1.6 + 0.4;
    ctx.globalAlpha = 0.35 + rnd() * 0.6;
    ctx.fillStyle = "#e8eeff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMoon(ctx, x, y, r) {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, "rgba(255, 240, 200, 0.55)");
  glow.addColorStop(1, "rgba(255, 240, 200, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  ctx.fillStyle = "#ffedbe";
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(190, 160, 110, 0.5)";
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.18, 0, Math.PI * 2);
  ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.13, 0, Math.PI * 2);
  ctx.fill();
}

function drawSea(ctx, y, horizonColor) {
  const g = ctx.createLinearGradient(0, y, 0, 720);
  g.addColorStop(0, horizonColor);
  g.addColorStop(1, "#0a1428");
  ctx.fillStyle = g;
  ctx.fillRect(0, y, 1280, 720 - y);
  // Moonlight shimmer: a broken column of light on the water.
  ctx.save();
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#ffe9a8";
  for (let i = 0; i < 9; i++) {
    const w = 60 + i * 22;
    ctx.fillRect(640 - w / 2 + (i % 2 ? 8 : -8), y + 26 + i * 26, w, 5);
  }
  ctx.restore();
}

function drawDistantCliffs(ctx, y) {
  ctx.fillStyle = "#1a2745";
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(0, y - 90);
  ctx.lineTo(180, y - 150);
  ctx.lineTo(340, y - 70);
  ctx.lineTo(520, y - 130);
  ctx.lineTo(700, y - 60);
  ctx.lineTo(900, y - 140);
  ctx.lineTo(1100, y - 80);
  ctx.lineTo(1280, y - 120);
  ctx.lineTo(1280, y);
  ctx.closePath();
  ctx.fill();
}

function woodenPlank(ctx, x, y, w, h, tone) {
  ctx.fillStyle = tone;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.moveTo(x + 8, y + h * 0.4);
  ctx.lineTo(x + w - 8, y + h * 0.4);
  ctx.moveTo(x + 12, y + h * 0.7);
  ctx.lineTo(x + w - 14, y + h * 0.72);
  ctx.stroke();
}

/* ---- the three scenes ---- */

function paintCottage(ctx, t) {
  skyGradient(ctx, "#1b2340", "#2c3358", "#3a2f4a");
  // Back wall: warm plaster above a wooden floor.
  ctx.fillStyle = "#4a3423";
  ctx.fillRect(0, 0, 1280, 470);
  ctx.fillStyle = "#5d4128";
  for (let i = 0; i < 6; i++) woodenPlank(ctx, 0, 60 + i * 68, 1280, 66, i % 2 ? "#5d4128" : "#54401f");
  // Floor.
  const fg = ctx.createLinearGradient(0, 470, 0, 720);
  fg.addColorStop(0, "#6b4a2c");
  fg.addColorStop(1, "#3d2812");
  ctx.fillStyle = fg;
  ctx.fillRect(0, 470, 1280, 250);
  ctx.strokeStyle = "rgba(0,0,0,0.3)";
  for (let i = 0; i < 8; i++) {
    ctx.beginPath(); ctx.moveTo(0, 500 + i * 28); ctx.lineTo(1280, 500 + i * 28); ctx.stroke();
  }
  // Rug.
  ctx.fillStyle = "#7a2e2e";
  ctx.beginPath(); ctx.ellipse(640, 620, 260, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#d9b36a"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(640, 620, 220, 36, 0, 0, Math.PI * 2); ctx.stroke();
  // Window with the dark bay outside.
  ctx.fillStyle = "#2a1c0e";
  ctx.fillRect(1040, 120, 170, 210);
  ctx.fillStyle = "#0e1a33";
  ctx.fillRect(1052, 132, 146, 186);
  drawMoon(ctx, 1150, 180, 20);
  ctx.fillStyle = "#16294d";
  ctx.fillRect(1052, 270, 146, 48);
  ctx.strokeStyle = "#2a1c0e"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(1125, 132); ctx.lineTo(1125, 318); ctx.moveTo(1052, 225); ctx.lineTo(1198, 225); ctx.stroke();
  // Door to the cliff path.
  ctx.fillStyle = "#33220f";
  ctx.fillRect(70, 290, 140, 260);
  ctx.fillStyle = "#4c3016";
  ctx.fillRect(82, 302, 116, 248);
  ctx.fillStyle = "#d9b36a";
  ctx.beginPath(); ctx.arc(182, 430, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 3;
  ctx.strokeRect(82, 302, 116, 248);
  // Table with the oil can.
  ctx.fillStyle = "#3a2410";
  ctx.fillRect(270, 520, 180, 16);
  ctx.fillRect(288, 536, 12, 60);
  ctx.fillRect(420, 536, 12, 60);
  if (!game.flags.oilTaken) {
    ctx.fillStyle = "#c98a2e";
    ctx.beginPath();
    ctx.moveTo(310, 520); ctx.lineTo(310, 470); ctx.lineTo(350, 470); ctx.lineTo(350, 520);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#5a3a08"; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(350, 480); ctx.lineTo(378, 462); ctx.lineTo(384, 472); ctx.lineTo(352, 492); ctx.closePath();
    ctx.fillStyle = "#c98a2e"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffd978";
    ctx.beginPath(); ctx.arc(330, 458, 5, 0, Math.PI * 2); ctx.fill();
  }
  // Chest of drawers holding the wick.
  ctx.fillStyle = "#4a2f16";
  ctx.fillRect(890, 420, 150, 130);
  ctx.strokeStyle = "rgba(0,0,0,0.4)"; ctx.lineWidth = 2;
  ctx.strokeRect(900, 432, 130, 50);
  ctx.strokeRect(900, 490, 130, 50);
  ctx.fillStyle = "#d9b36a";
  ctx.beginPath(); ctx.arc(965, 457, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(965, 515, 6, 0, Math.PI * 2); ctx.fill();
  if (!game.flags.wickTaken) {
    ctx.strokeStyle = "#f3e6c8"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(965, 457, 16, 0, Math.PI * 2); ctx.stroke();
  }
  // Hanging brass lantern, gently swaying.
  const sway = Math.sin(t * 0.8) * 6;
  ctx.strokeStyle = "#1c1206"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(640, 60); ctx.lineTo(640 + sway, 250); ctx.stroke();
  const lg = ctx.createRadialGradient(640 + sway, 300, 6, 640 + sway, 300, 70);
  lg.addColorStop(0, "rgba(255, 205, 110, 0.5)");
  lg.addColorStop(1, "rgba(255, 205, 110, 0)");
  ctx.fillStyle = lg;
  ctx.fillRect(560 + sway, 220, 160, 160);
  ctx.fillStyle = "#8a6d2f";
  ctx.beginPath();
  ctx.moveTo(620 + sway, 250); ctx.lineTo(660 + sway, 250); ctx.lineTo(668 + sway, 330);
  ctx.lineTo(612 + sway, 330); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#ffd978";
  ctx.fillRect(630 + sway, 268, 20, 44);
  ctx.strokeStyle = "#5a3a08"; ctx.lineWidth = 2;
  ctx.strokeRect(630 + sway, 268, 20, 44);
  // Framed chart of the bay on the wall.
  ctx.fillStyle = "#d9c9a0";
  ctx.fillRect(470, 120, 90, 70);
  ctx.strokeStyle = "#5a3a08"; ctx.lineWidth = 4;
  ctx.strokeRect(470, 120, 90, 70);
  ctx.strokeStyle = "#2e4a6b"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(480, 175); ctx.quadraticCurveTo(515, 140, 550, 170); ctx.stroke();
  ctx.fillStyle = "#c0392b";
  ctx.beginPath(); ctx.arc(540, 150, 4, 0, Math.PI * 2); ctx.fill();
}

function paintCliff(ctx, t) {
  skyGradient(ctx, "#141c38", "#27355e", "#4a3a55");
  drawStars(ctx, 90, 1234567);
  drawMoon(ctx, 980, 120, 34);
  drawDistantCliffs(ctx, 430);
  drawSea(ctx, 430, "#1d3a5e");
  // Cliff top ground.
  const gg = ctx.createLinearGradient(0, 430, 0, 720);
  gg.addColorStop(0, "#3d4a2e");
  gg.addColorStop(1, "#232b18");
  ctx.fillStyle = gg;
  ctx.beginPath();
  ctx.moveTo(0, 470); ctx.lineTo(1280, 440); ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
  ctx.closePath(); ctx.fill();
  // Winding path.
  ctx.fillStyle = "#8a7a5c";
  ctx.beginPath();
  ctx.moveTo(60, 720); ctx.lineTo(240, 470); ctx.lineTo(420, 470); ctx.lineTo(700, 720);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#6e6046";
  ctx.beginPath();
  ctx.moveTo(900, 720); ctx.lineTo(1080, 470); ctx.lineTo(1240, 470); ctx.lineTo(1280, 720);
  ctx.closePath(); ctx.fill();
  // Wooden fence along the drop.
  ctx.strokeStyle = "#4a3419"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(1280, 440); ctx.stroke();
  ctx.lineWidth = 6;
  for (let x = 40; x < 1280; x += 130) {
    ctx.beginPath(); ctx.moveTo(x, 470 - (x / 1280) * 30); ctx.lineTo(x, 420 - (x / 1280) * 30); ctx.stroke();
  }
  // Way lantern post (unlit, waiting).
  ctx.fillStyle = "#2c1e0e";
  ctx.fillRect(556, 330, 14, 220);
  ctx.fillStyle = "#8a6d2f";
  ctx.beginPath();
  ctx.moveTo(540, 330); ctx.lineTo(586, 330); ctx.lineTo(594, 380); ctx.lineTo(532, 380); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#3a3f4a";
  ctx.fillRect(548, 342, 30, 28);
  // Gull on a rock, bobbing.
  const gy = 200 + Math.sin(t * 1.4) * 3;
  ctx.fillStyle = "#5a5a5a";
  ctx.beginPath(); ctx.ellipse(235, 235, 42, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#dfe3e8";
  ctx.beginPath(); ctx.ellipse(225, gy, 34, 16, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#dfe3e8";
  ctx.beginPath(); ctx.arc(196, gy - 12, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#e8a33d";
  ctx.beginPath(); ctx.moveTo(186, gy - 12); ctx.lineTo(172, gy - 8); ctx.lineTo(186, gy - 6); ctx.closePath(); ctx.fill();
  // Stairs up to the lamp room, cut into the rock.
  ctx.fillStyle = "#4a4038";
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(1090 + i * 4, 560 - i * 34, 150 - i * 8, 30);
  }
  ctx.fillStyle = "#6b5a44";
  ctx.fillRect(1150, 380, 90, 60);
  // A wooden sign: "LAMP ROOM".
  ctx.fillStyle = "#4a2f16";
  ctx.fillRect(1050, 470, 130, 44);
  ctx.fillStyle = "#ffd978";
  ctx.font = "bold 15px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("LAMP ROOM", 1115, 498);
}

function paintLampRoom(ctx, t) {
  skyGradient(ctx, "#1c2444", "#2c3358", "#3a2f4a");
  // Stone tower walls.
  ctx.fillStyle = "#3a3a44";
  ctx.fillRect(0, 0, 1280, 470);
  ctx.strokeStyle = "rgba(0,0,0,0.35)"; ctx.lineWidth = 2;
  for (let y = 40; y < 470; y += 62) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
    for (let x = (y % 124 ? 60 : 0); x < 1280; x += 120) {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 62); ctx.stroke();
    }
  }
  // Floor of worn flagstones.
  ctx.fillStyle = "#2c2c34";
  ctx.fillRect(0, 470, 1280, 250);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, 500 + i * 40); ctx.lineTo(1280, 500 + i * 40); ctx.stroke();
  }
  // Round window with the sleeping bay.
  ctx.fillStyle = "#141c38";
  ctx.beginPath(); ctx.arc(1095, 245, 105, 0, Math.PI * 2); ctx.fill();
  drawMoon(ctx, 1120, 210, 22);
  ctx.fillStyle = "#16294d";
  ctx.beginPath(); ctx.arc(1095, 290, 100, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = "#8a6d2f"; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(1095, 245, 105, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1095, 140); ctx.lineTo(1095, 350); ctx.moveTo(990, 245); ctx.lineTo(1200, 245); ctx.stroke();
  // The great lamp: brass, tall, the heart of the room.
  const lit = game.flags.lampLit;
  if (lit) {
    const glow = ctx.createRadialGradient(645, 330, 20, 645, 330, 420);
    glow.addColorStop(0, "rgba(255, 200, 90, 0.65)");
    glow.addColorStop(1, "rgba(255, 200, 90, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(200, 0, 900, 720);
  }
  ctx.fillStyle = "#5a4a28";
  ctx.fillRect(600, 500, 90, 30);
  ctx.fillStyle = "#8a6d2f";
  ctx.fillRect(618, 470, 54, 40);
  ctx.beginPath();
  ctx.moveTo(600, 470); ctx.lineTo(690, 470); ctx.lineTo(678, 300); ctx.lineTo(612, 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#3d2c10"; ctx.lineWidth = 3; ctx.stroke();
  // Glass chamber.
  ctx.fillStyle = lit ? "rgba(255, 220, 130, 0.85)" : "rgba(180, 200, 220, 0.25)";
  ctx.fillRect(618, 210, 54, 90);
  ctx.strokeStyle = "#3d2c10"; ctx.lineWidth = 3;
  ctx.strokeRect(618, 210, 54, 90);
  if (lit) {
    // The flame itself, flickering.
    const fl = Math.sin(t * 9) * 3;
    ctx.fillStyle = "#ffdf6b";
    ctx.beginPath();
    ctx.moveTo(645, 292);
    ctx.quadraticCurveTo(628 + fl, 262, 645, 232);
    ctx.quadraticCurveTo(662 - fl, 262, 645, 292);
    ctx.fill();
    ctx.fillStyle = "#ff9a3c";
    ctx.beginPath();
    ctx.moveTo(645, 290);
    ctx.quadraticCurveTo(636, 270, 645, 252);
    ctx.quadraticCurveTo(654, 270, 645, 290);
    ctx.fill();
  } else {
    // Dark wick stub, waiting — or the fresh wick once fitted.
    ctx.fillStyle = game.flags.wickInLamp ? "#f3e6c8" : "#2c2418";
    ctx.fillRect(641, 268, 8, 26);
    if (game.flags.oilInLamp) {
      ctx.fillStyle = "rgba(201, 138, 46, 0.8)";
      ctx.fillRect(622, 284, 46, 12);
    }
  }
  // Lamp cap and vent.
  ctx.fillStyle = "#8a6d2f";
  ctx.beginPath();
  ctx.moveTo(606, 210); ctx.lineTo(684, 210); ctx.lineTo(672, 180); ctx.lineTo(618, 180); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#5a4a28";
  ctx.fillRect(636, 158, 18, 24);
  // Logbook table.
  ctx.fillStyle = "#3a2410";
  ctx.fillRect(140, 520, 170, 14);
  ctx.fillRect(156, 534, 12, 60);
  ctx.fillRect(282, 534, 12, 60);
  if (!game.flags.logTaken) {
    ctx.fillStyle = "#2e4a6b";
    ctx.save();
    ctx.translate(225, 505); ctx.rotate(-0.08);
    ctx.fillRect(-34, -20, 68, 40);
    ctx.fillStyle = "#cfe3ff";
    ctx.fillRect(-26, -12, 20, 3); ctx.fillRect(-26, -4, 20, 3); ctx.fillRect(-26, 4, 20, 3);
    ctx.fillRect(4, -12, 20, 3); ctx.fillRect(4, -4, 20, 3);
    ctx.restore();
  }
  // Spiral stair hint, bottom left, clear of the logbook table.
  ctx.fillStyle = "#24242c";
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(30, 664 - i * 24, 110 - i * 10, 22);
  }
  // Dawn light creeping in when the lamp is lit.
  if (lit) {
    const dawn = ctx.createLinearGradient(0, 0, 0, 720);
    dawn.addColorStop(0, "rgba(255, 170, 90, 0.10)");
    dawn.addColorStop(1, "rgba(255, 190, 110, 0.28)");
    ctx.fillStyle = dawn;
    ctx.fillRect(0, 0, 1280, 720);
  }
}

/* ---- hotspot glow ---- */

function drawHotspotGlow(ctx, h, t) {
  const pulse = 0.35 + 0.15 * Math.sin(t * 3);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 217, 120, ${0.55 + pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 24;
  const pad = 6;
  ctx.strokeRect(h.x - pad, h.y - pad, h.w + pad * 2, h.h + pad * 2);
  ctx.setLineDash([]);
  ctx.fillStyle = `rgba(255, 217, 120, ${0.10 + pulse * 0.4})`;
  ctx.fillRect(h.x - pad, h.y - pad, h.w + pad * 2, h.h + pad * 2);
  // Corner ticks so the spot reads as "usable" at a glance.
  ctx.strokeStyle = "rgba(255, 233, 168, 0.95)";
  ctx.lineWidth = 3;
  const c = 14, x0 = h.x - pad, y0 = h.y - pad, x1 = h.x + h.w + pad, y1 = h.y + h.h + pad;
  ctx.beginPath();
  ctx.moveTo(x0, y0 + c); ctx.lineTo(x0, y0); ctx.lineTo(x0 + c, y0);
  ctx.moveTo(x1 - c, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + c);
  ctx.moveTo(x1, y1 - c); ctx.lineTo(x1, y1); ctx.lineTo(x1 - c, y1);
  ctx.moveTo(x0 + c, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - c);
  ctx.stroke();
  ctx.restore();
}

function paintScene(ctx, t) {
  if (game.scene === "cottage") paintCottage(ctx, t);
  else if (game.scene === "cliff") paintCliff(ctx, t);
  else paintLampRoom(ctx, t);
  // Every hotspot glows faintly; the hovered one glows brightest.
  for (const h of currentScene().hotspots) {
    if (h.id === "oilcan" && game.flags.oilTaken) continue;
    if (h.id === "drawer" && game.flags.wickTaken) continue;
    if (h.id === "logtable" && game.flags.logTaken) continue;
    drawHotspotGlow(ctx, h, t);
  }
}
