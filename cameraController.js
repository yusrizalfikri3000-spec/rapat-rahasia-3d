window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Scene = window.RapatRahasia.Scene || {};

// Kontrol kamera orbit halus, zoom, serta klik raycast pada kursi 3D
window.RapatRahasia.Scene.CameraController = class CameraController {
  constructor(canvas, camera) {
    this.canvas = canvas;
    this.camera = camera;
    this.orbitTheta = 0.6;
    this.targetTheta = 0.6;
    this.orbitPhi = 0.92;
    this.targetPhi = 0.92;
    this.orbitRadius = 15.5;
    this.targetRadius = 15.5;
    this.autoRotate = true;

    this.isDragging = false;
    this.dragMoved = false;
    this.lastPointer = { x: 0, y: 0 };
  }

  bindEvents(onClickCanvas) {
    this.canvas.addEventListener("pointerdown", (e) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointermove", (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPointer.x;
      const dy = e.clientY - this.lastPointer.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        this.dragMoved = true;
        this.autoRotate = false;
      }
      this.targetTheta -= dx * 0.007;
      this.targetPhi = Math.max(0.45, Math.min(1.38, this.targetPhi - dy * 0.005));
      this.lastPointer = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("pointerup", (e) => {
      if (this.isDragging && !this.dragMoved && onClickCanvas) {
        onClickCanvas(e);
      }
      this.isDragging = false;
    });

    this.canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.targetRadius = Math.max(8, Math.min(26, this.targetRadius + e.deltaY * 0.01));
    }, { passive: false });
  }

  focusAngle(angle, playerCount, zoomCloser) {
    this.autoRotate = false;
    this.targetTheta = angle + 0.15;
    this.targetPhi = zoomCloser ? 1.04 : 0.94;
    const baseR = playerCount > 12 ? 15.5 : 13.5;
    this.targetRadius = zoomCloser ? baseR * 0.85 : baseR;
  }

  update() {
    if (this.autoRotate) {
      this.targetTheta += 0.0018;
    }
    this.orbitTheta += (this.targetTheta - this.orbitTheta) * 0.08;
    this.orbitPhi += (this.targetPhi - this.orbitPhi) * 0.08;
    this.orbitRadius += (this.targetRadius - this.orbitRadius) * 0.08;

    if (!this.camera) return;
    this.camera.position.x = this.orbitRadius * Math.sin(this.orbitPhi) * Math.cos(this.orbitTheta);
    this.camera.position.y = this.orbitRadius * Math.cos(this.orbitPhi) + 1.2;
    this.camera.position.z = this.orbitRadius * Math.sin(this.orbitPhi) * Math.sin(this.orbitTheta);
    this.camera.lookAt(0, 1.35, 0);
  }
};
