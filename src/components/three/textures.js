import * as THREE from "three";

export function createPlaqueTexture(numberText, accentHex = "#C59B38", isDark = true) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 256, 256);

  // Subtle background disk
  ctx.fillStyle = isDark ? "#0B1F3A" : "#FAF9F5";
  ctx.fillRect(0, 0, 256, 256);

  // Outer brass ring
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(128, 128, 108, 0, Math.PI * 2);
  ctx.stroke();

  // Inner thin steel line
  ctx.strokeStyle = isDark ? "rgba(203,213,225,0.45)" : "rgba(11,31,58,0.25)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.stroke();

  // Small eyebrow text
  ctx.fillStyle = isDark ? "#CBD5E1" : "#475569";
  ctx.font = "600 20px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("PILLAR", 128, 86);

  // Bold editorial number
  ctx.fillStyle = isDark ? "#FAF9F5" : "#0B1F3A";
  ctx.font = "600 92px Newsreader, Georgia, serif";
  ctx.fillText(numberText, 128, 148);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createFlutedTexture(isDark = true) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const flutes = 16;
  const step = canvas.width / flutes;

  for (let i = 0; i < flutes; i++) {
    const x = i * step;
    const grad = ctx.createLinearGradient(x, 0, x + step, 0);
    if (isDark) {
      grad.addColorStop(0, "#102442");
      grad.addColorStop(0.28, "#264673");
      grad.addColorStop(0.55, "#193357");
      grad.addColorStop(1, "#09182E");
    } else {
      grad.addColorStop(0, "#DDD6C5");
      grad.addColorStop(0.32, "#FAF9F5");
      grad.addColorStop(0.65, "#EFECE3");
      grad.addColorStop(1, "#CFC8B6");
    }
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, step + 1, canvas.height);
  }

  // Subtle horizontal stone bands
  ctx.fillStyle = isDark ? "rgba(197,155,56,0.08)" : "rgba(11,31,58,0.05)";
  for (let y = 0; y < 512; y += 128) {
    ctx.fillRect(0, y, 512, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBrushedSteelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#94A3B8";
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const alpha = 0.06 + (y % 7) * 0.015;
    ctx.fillStyle = y % 4 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(15,23,42,${alpha})`;
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}