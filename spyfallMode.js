window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Modes = window.RapatRahasia.Modes || {};

// Strategi mode Spyfall
window.RapatRahasia.Modes.spyfall = {
  adjustRoleCounts(state) {
    const maxSpy = Math.max(1, Math.floor((state.playerCount - 1) / 3));
    if (state.spyCount > maxSpy) state.spyCount = maxSpy;
    return `Komposisi: ${state.playerCount - state.spyCount} Warga Lokasi • ${state.spyCount} Mata-mata (Spy)`;
  },

  getFilteredLocations(state) {
    const all = window.RapatRahasia.Data.spyfallLocations;
    return state.spyTheme === "all" ? all : all.filter((loc) => loc.theme === state.spyTheme);
  },

  setupRound(state) {
    const { Data, Utils } = window.RapatRahasia;
    const locs = this.getFilteredLocations(state);
    const chosen = Utils.pickNonRepeating(
      locs,
      state.usedLocationNames,
      (loc) => loc.name
    );
    state.spyLocation = chosen;

    let roles = [];
    for (let i = 0; i < state.spyCount; i++) roles.push("spy");
    while (roles.length < state.playerCount) roles.push("resident");
    roles = Utils.shuffle(roles);

    const shuffledRoles = Utils.shuffle(chosen.roles);
    let roleCursor = 0;
    const activeNames = state.names.slice(0, state.playerCount).map((n, i) => n || `Teman ${i + 1}`);

    state.players = activeNames.map((name, i) => {
      const isSpy = roles[i] === "spy";
      const subRole = isSpy ? "Mata-mata" : shuffledRoles[roleCursor++ % shuffledRoles.length];
      return {
        index: i,
        name,
        color: Data.seatColors[i % Data.seatColors.length],
        role: roles[i],
        subRole,
        word: isSpy ? "???" : chosen.name,
        alive: true
      };
    });
    return true;
  },

  getSecretCardView(player) {
    if (player.role === "spy") {
      return {
        isSpyStyle: true,
        roleTag: "MATA-MATA (SPY)",
        wordText: "🕵️ Lokasi Tidak Diketahui",
        descText: "Cari tahu lokasinya lewat pertanyaan teman-teman tanpa ketahuan bahwa kamu adalah Spy!"
      };
    }
    return {
      isSpyStyle: false,
      roleTag: `PERAN: ${player.subRole}`,
      wordText: `📍 ${player.word}`,
      descText: "Jawab pertanyaan dengan jujur tapi jangan terlalu gamblang agar Spy tidak mudah menebak lokasi."
    };
  },

  setupDiscussGuide(state, el, scene3D) {
    el.discussUcGuide.classList.add("hidden");
    el.discussSpyGuide.classList.remove("hidden");
    el.btnSpyGuessOpen.classList.remove("hidden");

    el.spyLocationsGrid.innerHTML = "";
    this.getFilteredLocations(state).forEach((loc) => {
      const span = document.createElement("span");
      span.className = "loc-chip";
      span.textContent = loc.name;
      el.spyLocationsGrid.appendChild(span);
    });
    scene3D.focusPlayer(-1);
  },

  handleElimination(target) {
    const roleLabel = target.role === "spy" ? "MATA-MATA (SPY) 🕵️" : `WARGA LOKASI (${target.subRole})`;
    return {
      type: "modal",
      emoji: target.role === "spy" ? "🎯" : "😬",
      title: `${target.name} Dituduh!`,
      body: `Ternyata ${target.name} adalah ${roleLabel}.`
    };
  },

  checkWinCondition(state) {
    const alive = state.players.filter((p) => p.alive);
    const spyAlive = alive.filter((p) => p.role === "spy");
    const resAlive = alive.filter((p) => p.role === "resident");

    if (spyAlive.length === 0) {
      return {
        finished: true,
        emoji: "🏆",
        title: "Warga Lokasi Menang!",
        subtitle: "Semua Mata-mata (Spy) berhasil tertangkap!"
      };
    }
    if (spyAlive.length >= resAlive.length || resAlive.length <= 1) {
      return {
        finished: true,
        emoji: "🕵️",
        title: "Spy Menang!",
        subtitle: "Warga gagal menangkap semua Spy sebelum jumlah mereka mendominasi!"
      };
    }
    return { finished: false, resetTimerOnNextRound: false };
  },

  getWinSummaryHtml(state) {
    return `Lokasi Asli: <strong>${state.spyLocation.name}</strong>`;
  },

  getRosterRoleInfo(player) {
    if (player.role === "spy") return { cssClass: "role-uc", roleText: "Spy" };
    return { cssClass: "", roleText: player.subRole };
  }
};
