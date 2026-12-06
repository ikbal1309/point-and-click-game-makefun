/* The Lantern Keeper — characters. Wren, the young keeper, and Bram, the
   old fisherman. Both are drawn from simple shapes with a clear silhouette:
   Wren reads by her teal cloak and brass lantern; Bram by his navy coat,
   grey beard and flat cap. */

"use strict";

function drawWren(ctx, x, y, phase, dir, walking) {
  const bob = walking ? Math.sin(phase) * 3 : Math.sin(phase * 0.5) * 1.2;
  const legSwing = walking ? Math.sin(phase) * 7 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(dir, 1);
  // Shadow.
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs and boots.
  ctx.fillStyle = "#2c2118";
  ctx.beginPath();
  ctx.moveTo(-8, -52); ctx.lineTo(-8 - legSwing * 0.4, -2); ctx.lineTo(-1 - legSwing * 0.4, -2); ctx.lineTo(-2, -52);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(8, -52); ctx.lineTo(8 + legSwing * 0.4, -2); ctx.lineTo(1 + legSwing * 0.4, -2); ctx.lineTo(2, -52);
  ctx.closePath(); ctx.fill();
  // Teal cloak, flaring at the hem.
  ctx.fillStyle = "#1f6f6b";
  ctx.beginPath();
  ctx.moveTo(0, -118);
  ctx.quadraticCurveTo(-26, -108, -24, -52);
  ctx.quadraticCurveTo(-12, -44, 0, -46);
  ctx.quadraticCurveTo(12, -44, 24, -52);
  ctx.quadraticCurveTo(26, -108, 0, -118);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#0f3d3a"; ctx.lineWidth = 2; ctx.stroke();
  // Cloak clasp and hem trim.
  ctx.fillStyle = "#ffd978";
  ctx.beginPath(); ctx.arc(0, -96, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#ffd978"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-20, -56); ctx.quadraticCurveTo(0, -48, 20, -56); ctx.stroke();
  // Head: dark hair in a bun, warm skin.
  ctx.fillStyle = "#e8b98a";
  ctx.beginPath(); ctx.arc(2, -130, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#241a12";
  ctx.beginPath(); ctx.arc(0, -134, 13.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-11, -146, 6, 0, Math.PI * 2); ctx.fill();
  // Eye, looking in the facing direction.
  ctx.fillStyle = "#1c1206";
  ctx.beginPath(); ctx.arc(7, -131, 2, 0, Math.PI * 2); ctx.fill();
  // Arm holding the little brass lantern forward.
  ctx.strokeStyle = "#1f6f6b"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(8, -100); ctx.lineTo(26, -84); ctx.stroke();
  const lg = ctx.createRadialGradient(34, -78, 2, 34, -78, 30);
  lg.addColorStop(0, "rgba(255, 205, 110, 0.55)");
  lg.addColorStop(1, "rgba(255, 205, 110, 0)");
  ctx.fillStyle = lg;
  ctx.fillRect(4, -108, 60, 60);
  ctx.fillStyle = "#8a6d2f";
  ctx.fillRect(28, -92, 12, 16);
  ctx.fillStyle = "#ffd978";
  ctx.fillRect(31, -88, 6, 9);
  ctx.restore();
}

function drawBram(ctx, x, y, t) {
  const sway = Math.sin(t * 0.9) * 1.5;
  ctx.save();
  ctx.translate(x + sway, y);
  // Shadow.
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 30, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Navy fisherman's coat.
  ctx.fillStyle = "#22355e";
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.quadraticCurveTo(-30, -138, -28, -60);
  ctx.quadraticCurveTo(-14, -50, 0, -52);
  ctx.quadraticCurveTo(14, -50, 28, -60);
  ctx.quadraticCurveTo(30, -138, 0, -150);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#101d38"; ctx.lineWidth = 2; ctx.stroke();
  // Coat buttons and a rope belt.
  ctx.fillStyle = "#d9b36a";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(0, -128 + i * 16, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = "#c9b183"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-26, -62); ctx.lineTo(26, -62); ctx.stroke();
  // Legs, boots planted wide like a man used to a rocking deck.
  ctx.fillStyle = "#1c1a16";
  ctx.fillRect(-22, -54, 16, 52);
  ctx.fillRect(8, -54, 16, 52);
  ctx.fillRect(-26, -6, 22, 8);
  ctx.fillRect(6, -6, 22, 8);
  // Head with grey beard and flat cap.
  ctx.fillStyle = "#d9a67c";
  ctx.beginPath(); ctx.arc(0, -164, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#c8c8c8";
  ctx.beginPath();
  ctx.moveTo(-13, -158); ctx.quadraticCurveTo(0, -138, 13, -158);
  ctx.quadraticCurveTo(10, -132, 0, -130); ctx.quadraticCurveTo(-10, -132, -13, -158);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#2c3a2c";
  ctx.beginPath(); ctx.ellipse(0, -176, 17, 7, 0, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-17, -178, 34, 5);
  // Bushy eyebrows and eyes.
  ctx.fillStyle = "#e8e8e8";
  ctx.fillRect(-11, -170, 9, 3);
  ctx.fillRect(2, -170, 9, 3);
  ctx.fillStyle = "#1c1206";
  ctx.beginPath(); ctx.arc(-6, -166, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -166, 1.8, 0, Math.PI * 2); ctx.fill();
  // A fishing rod resting on his shoulder.
  ctx.strokeStyle = "#6b4a2c"; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-34, -60); ctx.lineTo(30, -190); ctx.stroke();
  ctx.strokeStyle = "rgba(230, 230, 230, 0.7)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(30, -190); ctx.quadraticCurveTo(44, -150, 26, -120); ctx.stroke();
  ctx.restore();
}
