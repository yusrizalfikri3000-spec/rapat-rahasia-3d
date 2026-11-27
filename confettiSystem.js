window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Scene = window.RapatRahasia.Scene || {};

// Sistem partikel konfeti 3D saat pemenang diumumkan
window.RapatRahasia.Scene.ConfettiSystem = class ConfettiSystem {
  constructor(scene) {
    this.group = new window.THREE.Group();
    scene.add(this.group);
    this.items = [];
  }

  trigger() {
    this.clear();
    const THREE = window.THREE;
    const colors = [0x3b82f6, 0x10b981, 0xf59e0b, 0xef4444, 0xec4899, 0x38bdf8];
    for (let i = 0; i < 120; i++) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, 0.28),
        new THREE.MeshBasicMaterial({ color: colors[i % colors.length], side: THREE.DoubleSide })
      );
      m.position.set((Math.random() - 0.5) * 14, 5 + Math.random() * 8, (Math.random() - 0.5) * 14);
      m.userData.vy = -(0.03 + Math.random() * 0.05);
      m.userData.vr = (Math.random() - 0.5) * 0.14;
      this.group.add(m);
      this.items.push(m);
    }
  }

  clear() {
    while (this.group.children.length > 0) {
      this.group.remove(this.group.children[0]);
    }
    this.items = [];
  }

  update() {
    this.items.forEach((m) => {
      m.position.y += m.userData.vy;
      m.rotation.x += m.userData.vr;
      m.rotation.y += m.userData.vr * 1.3;
      if (m.position.y < 0.1) m.position.y = 10;
    });
  }
};
