window.RapatRahasia = window.RapatRahasia || {};

// Orkestrator scene 3D utama yang menggabungkan builder, kamera, konfeti, dan fallback
(function () {
  const { TableBuilder, AvatarBuilder, ConfettiSystem, CameraController, FallbackRenderer } =
    window.RapatRahasia.Scene;

  class Scene3DManager {
    constructor(canvas) {
      this.canvas = canvas;
      this.hasThree = typeof window.THREE !== "undefined";
      this.players = [];
      this.seats = [];
      this.focusedIndex = -1;
      this.selectedVoteIndex = -1;
      this.onSeatClick = null;
      this.cardRevealed = false;

      if (this.hasThree) {
        this.initThree();
      } else {
        this.cameraCtrl = new CameraController(this.canvas, null);
        this.fallback = new FallbackRenderer(this.canvas, this.cameraCtrl);
      }

      this.cameraCtrl.bindEvents((e) => this.handleCanvasClick(e));
      this.animate();
    }

    initThree() {
      const THREE = window.THREE;
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0x090d16);
      this.scene.fog = new THREE.FogExp2(0x090d16, 0.022);

      this.camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 120);
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true });
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.raycaster = new THREE.Raycaster();
      this.pointerNDC = new THREE.Vector2();
      this.cameraCtrl = new CameraController(this.canvas, this.camera);

      const env = TableBuilder.buildEnvironment(this.scene);
      this.tableGroup = env.tableGroup;
      this.spotlight = env.spotlight;
      this.spotlightTarget = env.spotlightTarget;
      this.mysteryCard = env.mysteryCard;

      this.seatsGroup = new THREE.Group();
      this.scene.add(this.seatsGroup);
      this.confetti = new ConfettiSystem(this.scene);

      window.addEventListener("resize", () => {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      });
    }

    handleCanvasClick(e) {
      if (!this.onSeatClick || !this.hasThree) return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.seatsGroup.children, true);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.playerIndex;
        if (typeof idx === "number") this.onSeatClick(idx);
      }
    }

    setPlayers(players) {
      this.players = players;
      if (!this.hasThree) return;

      while (this.seatsGroup.children.length > 0) {
        this.seatsGroup.remove(this.seatsGroup.children[0]);
      }
      this.seats = [];

      const n = players.length;
      const tableScale = n > 12 ? 1 + (n - 12) * 0.055 : 1;
      this.tableGroup.scale.set(tableScale, 1, tableScale);
      const seatRadius = 5.6 * tableScale;
      this.cameraCtrl.targetRadius = Math.max(13.5, seatRadius * 2.15);

      players.forEach((p, idx) => {
        const built = AvatarBuilder.createSeat(p, idx, n, seatRadius);
        this.seatsGroup.add(built.seat);
        this.seats.push(built);
      });
    }

    focusPlayer(index, zoomCloser = false) {
      this.focusedIndex = index;
      if (index < 0 || index >= this.players.length) {
        if (this.spotlight) this.spotlight.visible = false;
        this.cameraCtrl.autoRotate = true;
        return;
      }

      const n = this.players.length;
      const angle = (index / n) * Math.PI * 2 - Math.PI / 2;
      this.cameraCtrl.focusAngle(angle, n, zoomCloser);

      if (this.hasThree && this.seats[index]) {
        const pos = this.seats[index].seat.position;
        this.spotlightTarget.position.set(pos.x, 1.4, pos.z);
        this.spotlight.position.set(pos.x * 0.45, 9.5, pos.z * 0.45);
        this.spotlight.color.set(this.selectedVoteIndex === index ? 0xef4444 : 0x60a5fa);
        this.spotlight.visible = true;
      }
    }

    setVoteSelection(index) {
      this.selectedVoteIndex = index;
      if (index >= 0) {
        this.focusPlayer(index, false);
      } else if (this.spotlight) {
        this.spotlight.visible = false;
      }
    }

    setMysteryCardVisible(visible, revealed = false) {
      this.cardRevealed = revealed;
      if (this.mysteryCard) this.mysteryCard.visible = visible;
    }

    triggerCelebration() {
      if (this.confetti) this.confetti.trigger();
    }

    clearCelebration() {
      if (this.confetti) this.confetti.clear();
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      const t = performance.now() * 0.001;
      this.cameraCtrl.update();

      if (!this.hasThree) {
        this.fallback.render(this.players, this.focusedIndex, this.selectedVoteIndex);
        return;
      }

      this.seats.forEach((s, idx) => {
        const p = this.players[idx];
        if (!p) return;
        const isFocus = idx === this.focusedIndex;
        const bob = p.alive ? Math.sin(t * 2.2 + idx) * 0.035 : 0;
        s.avatar.position.y = bob + (isFocus ? 0.18 : 0);
        s.padMat.opacity = isFocus ? 0.9 : (p.alive ? 0.3 : 0.06);
      });

      if (this.mysteryCard && this.mysteryCard.visible) {
        this.mysteryCard.position.y = 2.35 + Math.sin(t * 2.5) * 0.1;
        const targetRotY = this.cardRevealed ? Math.PI : 0;
        this.mysteryCard.rotation.y += (targetRotY - this.mysteryCard.rotation.y) * 0.12;
      }

      this.confetti.update();
      this.renderer.render(this.scene, this.camera);
    }
  }

  window.RapatRahasia.scene3D = new Scene3DManager(document.getElementById("game-canvas"));
})();
