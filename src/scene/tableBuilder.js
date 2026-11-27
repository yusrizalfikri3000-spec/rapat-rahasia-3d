window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Scene = window.RapatRahasia.Scene || {};

// Membangun lantai ruangan, meja rapat bundar, pencahayaan, dan kartu misteri 3D
window.RapatRahasia.Scene.TableBuilder = {
  buildEnvironment(scene) {
    const THREE = window.THREE;

    const ambient = new THREE.AmbientLight(0x94a3b8, 0.72);
    scene.add(ambient);

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.55);
    scene.add(hemi);

    const mainDir = new THREE.DirectionalLight(0xffffff, 0.75);
    mainDir.position.set(10, 18, 12);
    mainDir.castShadow = true;
    mainDir.shadow.mapSize.set(1024, 1024);
    scene.add(mainDir);

    const spotlight = new THREE.SpotLight(0x60a5fa, 2.6, 30, Math.PI / 7, 0.5, 1.2);
    spotlight.position.set(0, 11, 0);
    const spotlightTarget = new THREE.Object3D();
    scene.add(spotlightTarget);
    spotlight.target = spotlightTarget;
    spotlight.visible = false;
    scene.add(spotlight);

    // Lantai
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(28, 64),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.15 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorRing = new THREE.Mesh(
      new THREE.RingGeometry(8.8, 9.0, 64),
      new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35
      })
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = 0.02;
    scene.add(floorRing);

    // Meja rapat bundar
    const tableGroup = new THREE.Group();
    const tableTop = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.6, 0.22, 48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.3 })
    );
    tableTop.position.y = 1.05;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    tableGroup.add(tableTop);

    const centerGlow = new THREE.Mesh(
      new THREE.RingGeometry(1.4, 1.56, 48),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      })
    );
    centerGlow.rotation.x = -Math.PI / 2;
    centerGlow.position.y = 1.17;
    tableGroup.add(centerGlow);

    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 1.4, 1.05, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.6 })
    );
    leg.position.y = 0.525;
    tableGroup.add(leg);
    scene.add(tableGroup);

    // Kartu misteri 3D
    const mysteryCard = this.createMysteryCard();
    mysteryCard.position.set(0, 2.35, 0);
    mysteryCard.visible = false;
    scene.add(mysteryCard);

    return { tableGroup, spotlight, spotlightTarget, mysteryCard };
  },

  createMysteryCard() {
    const THREE = window.THREE;
    const group = new THREE.Group();
    const cardGeo = new THREE.BoxGeometry(1.2, 1.65, 0.08);
    const frontMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.25, metalness: 0.4 });
    const backMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.25, metalness: 0.4 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.7 });
    const card = new THREE.Mesh(cardGeo, [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]);
    card.castShadow = true;
    group.add(card);
    return group;
  }
};
