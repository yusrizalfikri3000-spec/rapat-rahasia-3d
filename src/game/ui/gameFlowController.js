window.RapatRahasia = window.RapatRahasia || {};

// Controller alur permainan utama (Reveal -> Diskusi -> Voting -> Event/GameOver)
window.RapatRahasia.createGameFlowController = function (deps) {
  const { state, el, Modes, sfx, scene3D, onReturnLobby } = deps;

  function showScreen(name) {
    Object.values(el.screens).forEach((s) => s.classList.add("hidden"));
    if (name && el.screens[name]) el.screens[name].classList.remove("hidden");
    const inGame = name !== "lobby";
    el.roundPill.classList.toggle("hidden", !inGame);
    el.alivePill.classList.toggle("hidden", !inGame);
    el.btnRestartTop.classList.toggle("hidden", !inGame);
  }

  function updateHudStats() {
    el.roundNumber.textContent = state.round;
    const alive = state.players.filter((p) => p.alive).length;
    el.aliveCount.textContent = `${alive}/${state.players.length}`;
  }

  function startNewGame() {
    const modeHandler = Modes[state.mode];
    if (!modeHandler.setupRound(state, el)) return;

    sfx.beep(560, 0.1);
    scene3D.clearCelebration();
    state.round = 1;
    state.selectedVoteIdx = -1;
    scene3D.setPlayers(state.players);
    updateHudStats();
    startRevealPhase();
  }

  // Fase 1: Bagi Kartu Bergantian
  function startRevealPhase() {
    state.revealIdx = 0;
    showScreen("reveal");
    el.phaseSubtitle.textContent = "Fase Bagi Kartu • Jangan biarkan teman mengintip";
    el.revealTotal.textContent = state.players.length;
    renderCurrentReveal();
  }

  function renderCurrentReveal() {
    const p = state.players[state.revealIdx];
    el.revealIndex.textContent = state.revealIdx + 1;
    el.revealPlayerName.textContent = `Giliran: ${p.name}`;
    el.revealInstruction.textContent = "Berikan layar ke pemain ini. Jika sudah aman, buka kartumu.";
    el.secretCard.classList.add("hidden");
    el.btnPeekCard.classList.remove("hidden");
    el.btnNextPlayer.classList.add("hidden");

    scene3D.focusPlayer(state.revealIdx, true);
    scene3D.setMysteryCardVisible(true, false);
  }

  function peekSecretCard() {
    const p = state.players[state.revealIdx];
    const cardView = Modes[state.mode].getSecretCardView(p);
    sfx.flip();
    scene3D.setMysteryCardVisible(true, true);

    el.secretCard.classList.remove("hidden", "spy-style");
    if (cardView.isSpyStyle) el.secretCard.classList.add("spy-style");
    el.secretRoleTag.textContent = cardView.roleTag;
    el.secretWord.textContent = cardView.wordText;
    el.secretDesc.textContent = cardView.descText;

    el.btnPeekCard.classList.add("hidden");
    el.btnNextPlayer.classList.remove("hidden");
    el.btnNextPlayer.textContent =
      state.revealIdx === state.players.length - 1
        ? "🙈 Sembunyikan & Mulai Rapat!"
        : "🙈 Sembunyikan & Oper ke Berikutnya";
  }

  function nextRevealPlayer() {
    sfx.beep(480, 0.08);
    state.revealIdx++;
    if (state.revealIdx >= state.players.length) {
      scene3D.setMysteryCardVisible(false, false);
      startDiscussPhase(true);
    } else {
      renderCurrentReveal();
    }
  }

  // Fase 2: Diskusi & Timer
  function startDiscussPhase(resetTimer) {
    showScreen("discuss");
    el.phaseSubtitle.textContent = "Fase Diskusi • Adu argumen & cari penyusup!";
    scene3D.setVoteSelection(-1);
    scene3D.onSeatClick = null;

    if (resetTimer) {
      state.timerRemaining = state.timerMinutes * 60;
      state.timerPaused = false;
      el.btnToggleTimer.textContent = "⏸️ Jeda";
    }

    Modes[state.mode].setupDiscussGuide(state, el, scene3D);
    runDiscussTimer();
  }

  function highlightCurrentSpeaker() {
    if (!state.speakerOrder.length) return;
    const idx = state.speakerCursor % state.speakerOrder.length;
    const p = state.speakerOrder[idx];
    el.firstSpeakerName.textContent = `${p.name} (#${idx + 1}/${state.speakerOrder.length})`;
    scene3D.focusPlayer(p.index, false);
  }

  function updateTimerUI() {
    const m = Math.floor(state.timerRemaining / 60);
    const s = state.timerRemaining % 60;
    el.discussTimer.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    el.discussTimer.classList.toggle("urgent", state.timerRemaining <= 20);
  }

  function runDiscussTimer() {
    clearInterval(state.timerInterval);
    updateTimerUI();
    state.timerInterval = setInterval(() => {
      if (state.timerPaused) return;
      if (state.timerRemaining > 0) {
        state.timerRemaining--;
        updateTimerUI();
        if (state.timerRemaining === 0) {
          sfx.eject();
          clearInterval(state.timerInterval);
          if (state.mode === "spyfall") startVotePhase();
        }
      }
    }, 1000);
  }

  // Fase 3: Voting Meja 3D
  function startVotePhase() {
    clearInterval(state.timerInterval);
    showScreen("vote");
    el.phaseSubtitle.textContent = "Fase Voting • Klik karakter di meja 3D atau daftar nama";
    state.selectedVoteIdx = -1;
    el.voteConfirmBar.classList.add("hidden");

    renderVoteCards();
    scene3D.focusPlayer(-1);
    scene3D.onSeatClick = (idx) => {
      const target = state.players[idx];
      if (target && target.alive) selectVoteTarget(idx);
    };
  }

  function renderVoteCards() {
    el.voteCardsGrid.innerHTML = "";
    state.players.forEach((p) => {
      if (!p.alive) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vote-card" + (state.selectedVoteIdx === p.index ? " selected" : "");
      btn.innerHTML = `<span class="seat-dot" style="background:${p.color}"></span><span>${p.name}</span>`;
      btn.addEventListener("click", () => selectVoteTarget(p.index));
      el.voteCardsGrid.appendChild(btn);
    });
  }

  function selectVoteTarget(idx) {
    sfx.beep(440, 0.06);
    state.selectedVoteIdx = idx;
    el.selectedSuspectName.textContent = state.players[idx].name;
    el.voteConfirmBar.classList.remove("hidden");
    renderVoteCards();
    scene3D.setVoteSelection(idx);
  }

  function confirmElimination() {
    if (state.selectedVoteIdx < 0) return;
    const target = state.players[state.selectedVoteIdx];
    target.alive = false;
    sfx.eject();

    scene3D.onSeatClick = null;
    scene3D.setPlayers(state.players);
    scene3D.focusPlayer(target.index, true);
    updateHudStats();

    el.mrwhiteGuessBox.classList.add("hidden");
    el.spyGuessBox.classList.add("hidden");
    el.btnEventContinue.classList.remove("hidden");

    const outcome = Modes[state.mode].handleElimination(target, state, el);
    el.eventEmoji.textContent = outcome.emoji;
    el.eventTitle.textContent = outcome.title;
    el.eventBody.textContent = outcome.body;

    if (outcome.type === "mrwhite_guess") {
      el.mrwhiteGuessBox.classList.remove("hidden");
      el.mrwhiteGuessInput.value = "";
      el.btnEventContinue.classList.add("hidden");
    } else {
      state.pendingAction = () => advanceAfterElimination();
    }
    el.modalEvent.classList.remove("hidden");
  }

  function submitMrWhiteGuess() {
    const guess = el.mrwhiteGuessInput.value.trim().toLowerCase();
    if (!guess) return;
    const answer = state.civilianWord.trim().toLowerCase();
    el.modalEvent.classList.add("hidden");

    if (guess === answer) {
      finishGame("🤡", "Mr. White Menang!", `Tebakan "${state.civilianWord}" tepat sasaran! Mr. White mencuri kemenangan!`);
    } else {
      el.mrwhiteGuessBox.classList.add("hidden");
      el.btnEventContinue.classList.remove("hidden");
      el.eventEmoji.textContent = "❌";
      el.eventTitle.textContent = "Tebakan Mr. White Salah!";
      el.eventBody.textContent = "Mr. White gagal menebak kata rahasia dan resmi keluar dari rapat.";
      state.pendingAction = () => advanceAfterElimination();
      el.modalEvent.classList.remove("hidden");
    }
  }

  function openSpyGuessModal() {
    clearInterval(state.timerInterval);
    el.eventEmoji.textContent = "🎯";
    el.eventTitle.textContent = "Spy Mengaku & Menebak Lokasi";
    el.eventBody.textContent = "Jika benar, Spy langsung menang! Jika salah, warga lokasi menang.";
    el.mrwhiteGuessBox.classList.add("hidden");
    el.spyGuessBox.classList.remove("hidden");
    el.btnEventContinue.classList.add("hidden");

    el.spyGuessOptions.innerHTML = "";
    Modes.spyfall.getFilteredLocations(state).forEach((loc) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "loc-chip";
      btn.textContent = loc.name;
      btn.addEventListener("click", () => {
        el.modalEvent.classList.add("hidden");
        if (loc.name === state.spyLocation.name) {
          finishGame("🕵️", "Spy Menang!", `Spy berhasil menebak lokasi "${state.spyLocation.name}" dengan tepat!`);
        } else {
          finishGame("🏆", "Warga Lokasi Menang!", `Spy salah menebak "${loc.name}". Lokasi asli adalah "${state.spyLocation.name}".`);
        }
      });
      el.spyGuessOptions.appendChild(btn);
    });

    el.modalEvent.classList.remove("hidden");
  }

  function advanceAfterElimination() {
    const check = Modes[state.mode].checkWinCondition(state);
    if (check.finished) {
      finishGame(check.emoji, check.title, check.subtitle);
      return;
    }
    state.round++;
    updateHudStats();
    startDiscussPhase(check.resetTimerOnNextRound);
  }

  function finishGame(emoji, title, subtitle) {
    clearInterval(state.timerInterval);
    sfx.win();
    scene3D.triggerCelebration();
    scene3D.focusPlayer(-1);

    const modeHandler = Modes[state.mode];
    el.winEmoji.textContent = emoji;
    el.winTitle.textContent = title;
    el.winSubtitle.textContent = subtitle;
    el.winWordsSummary.innerHTML = modeHandler.getWinSummaryHtml(state);

    el.finalRoster.innerHTML = "";
    state.players.forEach((p) => {
      const info = modeHandler.getRosterRoleInfo(p);
      const card = document.createElement("div");
      card.className = `roster-item ${info.cssClass}`.trim();
      card.innerHTML = `
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="seat-dot" style="background:${p.color}"></span>
          <strong>${p.name}</strong>
        </div>
        <div class="roster-role">${info.roleText} ${p.alive ? "" : "(Keluar)"}</div>
      `;
      el.finalRoster.appendChild(card);
    });

    el.modalGameover.classList.remove("hidden");
  }

  function returnToLobby() {
    clearInterval(state.timerInterval);
    state.pendingAction = null;
    el.modalGameover.classList.add("hidden");
    el.modalEvent.classList.add("hidden");
    scene3D.clearCelebration();
    scene3D.setMysteryCardVisible(false, false);
    scene3D.onSeatClick = null;
    scene3D.focusPlayer(-1);
    el.phaseSubtitle.textContent = "Game Sosial Kantor • Pass & Play 1 Layar";
    showScreen("lobby");
    onReturnLobby();
  }

  function bindEvents() {
    el.btnPeekCard.addEventListener("click", peekSecretCard);
    el.btnNextPlayer.addEventListener("click", nextRevealPlayer);

    document.getElementById("btn-next-speaker").addEventListener("click", () => {
      sfx.beep(520, 0.06);
      state.speakerCursor++;
      highlightCurrentSpeaker();
    });

    el.btnToggleTimer.addEventListener("click", () => {
      state.timerPaused = !state.timerPaused;
      el.btnToggleTimer.textContent = state.timerPaused ? "▶️ Lanjut" : "⏸️ Jeda";
    });

    document.getElementById("btn-add-minute").addEventListener("click", () => {
      state.timerRemaining += 60;
      updateTimerUI();
    });

    document.getElementById("btn-go-vote").addEventListener("click", startVotePhase);
    el.btnSpyGuessOpen.addEventListener("click", openSpyGuessModal);
    document.getElementById("btn-back-discuss").addEventListener("click", () => startDiscussPhase(false));
    document.getElementById("btn-confirm-eject").addEventListener("click", confirmElimination);
    document.getElementById("btn-mrwhite-submit").addEventListener("click", submitMrWhiteGuess);
    el.mrwhiteGuessInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitMrWhiteGuess();
    });

    el.btnEventContinue.addEventListener("click", () => {
      el.modalEvent.classList.add("hidden");
      if (typeof state.pendingAction === "function") {
        const fn = state.pendingAction;
        state.pendingAction = null;
        fn();
      }
    });

    document.getElementById("btn-play-again").addEventListener("click", () => {
      el.modalGameover.classList.add("hidden");
      startNewGame();
    });
    document.getElementById("btn-to-lobby").addEventListener("click", returnToLobby);
    el.btnRestartTop.addEventListener("click", returnToLobby);

    el.btnSound.addEventListener("click", () => {
      sfx.enabled = !sfx.enabled;
      el.btnSound.textContent = sfx.enabled ? "🔊 Suara" : "🔇 Diam";
    });
    el.btnRules.addEventListener("click", () => el.modalRules.classList.remove("hidden"));
    document.getElementById("btn-close-rules").addEventListener("click", () => el.modalRules.classList.add("hidden"));
  }

  return {
    init() {
      bindEvents();
      showScreen("lobby");
    },
    startNewGame
  };
};
