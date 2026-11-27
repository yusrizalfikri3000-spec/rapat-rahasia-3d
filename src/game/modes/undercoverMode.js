window.RapatRahasia = window.RapatRahasia || {};
window.RapatRahasia.Modes = window.RapatRahasia.Modes || {};

// Strategi mode Undercover (+ Mr. White)
window.RapatRahasia.Modes.undercover = {
  adjustRoleCounts(state) {
    const maxBad = Math.max(1, Math.floor((state.playerCount - 1) / 2));
    if (state.ucCount + state.mwCount > maxBad) {
      state.ucCount = Math.max(1, maxBad - state.mwCount);
      if (state.ucCount + state.mwCount > maxBad) {
        state.mwCount = Math.max(0, maxBad - state.ucCount);
      }
    }
    if (state.ucCount === 0 && state.mwCount === 0) state.ucCount = 1;
    const civCount = state.playerCount - state.ucCount - state.mwCount;
    return `Komposisi: ${civCount} Karyawan • ${state.ucCount} Undercover • ${state.mwCount} Mr. White`;
  },

  setupRound(state, el) {
    const { Data, Utils } = window.RapatRahasia;

    if (state.category === "custom") {
      const c = el.customCivilian.value.trim();
      const u = el.customUndercover.value.trim();
      if (!c || !u) {
        alert("Isi dulu Kata Karyawan dan Kata Undercover pada kolom Kata Custom!");
        return false;
      }
      state.civilianWord = c;
      state.undercoverWord = u;
    } else {
      let pool = [];
      if (state.category === "all") {
        Object.values(Data.undercoverPairs).forEach((list) => pool.push(...list));
      } else {
        pool = Data.undercoverPairs[state.category] || Data.undercoverPairs.office;
      }
      const pair = Utils.pickNonRepeating(
        pool,
        state.usedWordKeys,
        (item) => `${item[0]}|${item[1]}`
      );
      if (Math.random() < 0.5) {
        state.civilianWord = pair[0];
        state.undercoverWord = pair[1];
      } else {
        state.civilianWord = pair[1];
        state.undercoverWord = pair[0];
      }
    }

    const activeNames = state.names.slice(0, state.playerCount).map((n, i) => n || `Teman ${i + 1}`);
    let roles = [];
    for (let i = 0; i < state.ucCount; i++) roles.push("undercover");
    for (let i = 0; i < state.mwCount; i++) roles.push("mrwhite");
    while (roles.length < state.playerCount) roles.push("civilian");
    roles = Utils.shuffle(roles);

    state.players = activeNames.map((name, i) => ({
      index: i,
      name,
      color: Data.seatColors[i % Data.seatColors.length],
      role: roles[i],
      word: roles[i] === "civilian" ? state.civilianWord : (roles[i] === "undercover" ? state.undercoverWord : ""),
      alive: true
    }));
    return true;
  },

  getSecretCardView(player) {
    if (player.role === "mrwhite") {
      return {
        isSpyStyle: true,
        roleTag: "MR. WHITE (TANPA KATA)",
        wordText: "🤫 Kamu Tidak Dapat Kata!",
        descText: "Dengarkan petunjuk teman lain dan pura-puralah tahu. Jika tertangkap, tebak kata mereka untuk menang!"
      };
    }
    return {
      isSpyStyle: false,
      roleTag: "KATA RAHASIAMU",
      wordText: player.word,
      descText: "Hafalkan kata ini! Kamu bisa jadi Karyawan atau Undercover. Beri petunjuk yang aman."
    };
  },

  setupDiscussGuide(state, el, scene3D) {
    const { Utils } = window.RapatRahasia;
    el.discussUcGuide.classList.remove("hidden");
    el.discussSpyGuide.classList.add("hidden");
    el.btnSpyGuessOpen.classList.add("hidden");

    const alive = state.players.filter((p) => p.alive);
    const order = Utils.shuffle(alive);
    if (state.round === 1 && order.length > 1 && order[0].role === "mrwhite") {
      const nonMwIdx = order.findIndex((p) => p.role !== "mrwhite");
      if (nonMwIdx > 0) [order[0], order[nonMwIdx]] = [order[nonMwIdx], order[0]];
    }
    state.speakerOrder = order;
    state.speakerCursor = 0;

    if (order.length > 0) {
      el.firstSpeakerName.textContent = `${order[0].name} (#1/${order.length})`;
      scene3D.focusPlayer(order[0].index, false);
    }
  },

  handleElimination(target) {
    if (target.role === "mrwhite") {
      return {
        type: "mrwhite_guess",
        emoji: "🤯",
        title: `${target.name} adalah MR. WHITE!`,
        body: "Mr. White tertangkap! Tapi ia punya 1 kesempatan terakhir menebak kata Karyawan."
      };
    }
    const roleLabel = target.role === "undercover" ? "PENYUSUP (UNDERCOVER) 🕵️" : "KARYAWAN BIASA 💼";
    return {
      type: "modal",
      emoji: target.role === "undercover" ? "🎯" : "😬",
      title: `${target.name} Tereliminasi!`,
      body: `Ternyata ${target.name} adalah ${roleLabel}.`
    };
  },

  checkWinCondition(state) {
    const alive = state.players.filter((p) => p.alive);
    const badAlive = alive.filter((p) => p.role === "undercover" || p.role === "mrwhite");
    const civAlive = alive.filter((p) => p.role === "civilian");

    if (badAlive.length === 0) {
      return {
        finished: true,
        emoji: "🏆",
        title: "Karyawan Menang!",
        subtitle: "Semua Undercover & Mr. White berhasil dikeluarkan dari rapat!"
      };
    }
    if (badAlive.length >= civAlive.length || civAlive.length <= 1) {
      return {
        finished: true,
        emoji: "🕵️",
        title: "Penyusup Menang!",
        subtitle: "Jumlah penyusup sudah mendominasi meja rapat!"
      };
    }
    return { finished: false, resetTimerOnNextRound: true };
  },

  getWinSummaryHtml(state) {
    return `Kata Karyawan: <strong>${state.civilianWord}</strong> &nbsp;•&nbsp; Kata Undercover: <strong>${state.undercoverWord}</strong>`;
  },

  getRosterRoleInfo(player) {
    if (player.role === "undercover") return { cssClass: "role-uc", roleText: "Undercover" };
    if (player.role === "mrwhite") return { cssClass: "role-mw", roleText: "Mr. White" };
    return { cssClass: "", roleText: "Karyawan" };
  }
};
