window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Scene = window.RapatRahasia.Scene || {};

// Membangun kursi, avatar low-poly 3D, gelas kopi, dan badge nama sprite
window.RapatRahasia.Scene.AvatarBuilder = {
  makeNameSprite(name, colorHex, eliminated, badgeText) {
    const THREE = window.THREE;
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 96;
    const ctx = c.getContext("2d");

    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = eliminated ? "rgba(30, 41, 59, 0.8)" : "rgba(15, 23, 42, 0.9)";
    ctx.strokeStyle = eliminated ? "#64748b" : colorHex;
    ctx.lineWidth = 4;

    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(10, 14, 300, 68, 18);
    } else {
      ctx.rect(10, 14, 300, 68);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = eliminated ? "#94a3b8" : "#f8fafc";
    ctx.font = "bold 26px Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = badgeText ? `${badgeText} ${name}` : name;
    ctx.fillText(label.slice(0, 16), 160, 48);

    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(2.35, 0.7, 1);
    return sprite;
  },

  createSeat(player, idx, totalPlayers, seatRadius) {
    const THREE = window.THREE;
    const angle = (idx / totalPlayers) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * seatRadius;
    const z = Math.sin(angle) * seatRadius;

    const seat = new THREE.Group();
    seat.position.set(x, 0, z);
    seat.lookAt(0, 0, 0);

    const padMat = new THREE.MeshBasicMaterial({
      color: player.color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: player.alive ? 0.35 : 0.08
    });
    const pad = new THREE.Mesh(new THREE.RingGeometry(0.65, 0.85, 24), padMat);
    pad.rotation.x = -Math.PI / 2;
    pad.position.y = 0.03;
    seat.add(pad);

    // Kursi kantor
    const chairMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
    const seatBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.14, 0.9), chairMat);
    seatBase.position.set(0, 0.65, -0.15);
    seatBase.castShadow = true;
    seat.add(seatBase);

    const chairBack = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.0, 0.14), chairMat);
    chairBack.position.set(0, 1.15, -0.55);
    chairBack.castShadow = true;
    seat.add(chairBack);

    // Avatar pemain
    const avatar = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      color: player.alive ? player.color : "#475569",
      roughness: 0.45,
      transparent: !player.alive,
      opacity: player.alive ? 1 : 0.42
    });
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.9, 14), bodyMat);
    torso.position.y = 1.15;
    torso.castShadow = true;
    avatar.add(torso);

    const headMat = new THREE.MeshStandardMaterial({
      color: player.alive ? 0xfde68a : 0x64748b,
      roughness: 0.5,
      transparent: !player.alive,
      opacity: player.alive ? 1 : 0.45
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 16), headMat);
    head.position.y = 1.85;
    head.castShadow = true;
    avatar.add(head);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
    leftEye.position.set(-0.1, 1.88, 0.27);
    const rightEye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), eyeMat);
    rightEye.position.set(0.1, 1.88, 0.27);
    avatar.add(leftEye, rightEye);

    const mug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.09, 0.22, 12),
      new THREE.MeshStandardMaterial({ color: player.color, roughness: 0.3 })
    );
    mug.position.set(0.28, 1.27, 1.05);
    seat.add(mug);
    seat.add(avatar);

    const badge = player.alive ? "" : "❌";
    const sprite = this.makeNameSprite(player.name, player.color, !player.alive, badge);
    sprite.position.set(0, 2.65, 0);
    seat.add(sprite);

    seat.traverse((obj) => {
      obj.userData.playerIndex = idx;
    });

    return { seat, avatar, padMat };
  }
};
