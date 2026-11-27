window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Scene = window.RapatRahasia.Scene || {};

// Renderer cadangan berbasis Canvas 2D perspektif bila offline tanpa Three.js CDN
window.RapatRahasia.Scene.FallbackRenderer = class FallbackRenderer {
  constructor(canvas, cameraCtrl) {
    this.canvas = canvas;
    this.cameraCtrl = cameraCtrl;
    this.ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
  }

  render(players, focusedIndex, selectedVoteIndex) {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.fillStyle = "#090d16";
    ctx.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2 - 20;
    const rx = Math.min(w, h) * 0.32;
    const ry = rx * Math.cos(this.cameraCtrl.orbitPhi * 0.65);

    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const n = players.length || 1;
    players.forEach((p, idx) => {
      const a = (idx / n) * Math.PI * 2 + this.cameraCtrl.orbitTheta;
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      const isFocus = idx === focusedIndex || idx === selectedVoteIndex;

      ctx.save();
      ctx.globalAlpha = p.alive ? 1 : 0.35;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, isFocus ? 22 : 16, 0, Math.PI * 2);
      ctx.fill();

      if (isFocus) {
        ctx.strokeStyle = idx === selectedVoteIndex ? "#ef4444" : "#93c5fd";
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      ctx.fillStyle = "#f8fafc";
      ctx.font = "bold 12px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(p.name, px, py - 24);
      ctx.restore();
    });
  }
};
