window.RapatRahasia = window.RapatRahasia || {};

// Controller layar Lobby: pilih mode, jumlah pemain, daftar nama, dan preview meja 3D
window.RapatRahasia.createLobbyController = function (deps) {
  const { state, el, Data, Utils, Modes, scene3D, onStartGame } = deps;

  function updateRoleSummary() {
    const modeHandler = Modes[state.mode];
    el.roleSummary.textContent = modeHandler.adjustRoleCounts(state);
    el.ucCountVal.textContent = state.ucCount;
    el.mwCountVal.textContent = state.mwCount;
    el.spyCountVal.textContent = state.spyCount;
  }

  function syncPreviewScene() {
    const previewPlayers = [];
    for (let i = 0; i < state.playerCount; i++) {
      previewPlayers.push({
        name: state.names[i] || `Teman ${i + 1}`,
        color: Data.seatColors[i % Data.seatColors.length],
        alive: true
      });
    }
    scene3D.setPlayers(previewPlayers);
  }

  function renderNameInputs() {
    el.playerNamesList.innerHTML = "";
    while (state.names.length < 20) {
      state.names.push(`Teman ${state.names.length + 1}`);
    }

    for (let i = 0; i < state.playerCount; i++) {
      const row = document.createElement("div");
      row.className = "player-name-item";

      const dot = document.createElement("span");
      dot.className = "seat-dot";
      dot.style.background = Data.seatColors[i % Data.seatColors.length];

      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 18;
      input.value = state.names[i] || `Teman ${i + 1}`;
      input.placeholder = `Pemain ${i + 1}`;
      input.addEventListener("input", () => {
        state.names[i] = input.value.trim() || `Teman ${i + 1}`;
        Utils.saveNames(state.names);
        syncPreviewScene();
      });

      row.append(dot, input);
      el.playerNamesList.appendChild(row);
    }
    syncPreviewScene();
  }

  function bindEvents() {
    document.querySelectorAll("#mode-selector .seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#mode-selector .seg-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.mode = btn.dataset.mode;
        el.ucOptions.classList.toggle("hidden", state.mode !== "undercover");
        el.spyOptions.classList.toggle("hidden", state.mode !== "spyfall");
        updateRoleSummary();
      });
    });

    el.playerCount.addEventListener("input", () => {
      state.playerCount = Number(el.playerCount.value);
      el.playerCountVal.textContent = state.playerCount;
      updateRoleSummary();
      renderNameInputs();
    });

    el.timerMinutes.addEventListener("input", () => {
      state.timerMinutes = Number(el.timerMinutes.value);
      el.timerVal.textContent = state.timerMinutes;
    });

    document.getElementById("uc-minus").addEventListener("click", () => {
      if (state.ucCount > 0 && state.ucCount + state.mwCount > 1) {
        state.ucCount--;
        updateRoleSummary();
      }
    });
    document.getElementById("uc-plus").addEventListener("click", () => {
      state.ucCount++;
      updateRoleSummary();
    });

    document.getElementById("mw-minus").addEventListener("click", () => {
      if (state.mwCount > 0 && state.ucCount + state.mwCount > 1) {
        state.mwCount--;
        updateRoleSummary();
      }
    });
    document.getElementById("mw-plus").addEventListener("click", () => {
      state.mwCount++;
      updateRoleSummary();
    });

    document.getElementById("spy-minus").addEventListener("click", () => {
      if (state.spyCount > 1) {
        state.spyCount--;
        updateRoleSummary();
      }
    });
    document.getElementById("spy-plus").addEventListener("click", () => {
      state.spyCount++;
      updateRoleSummary();
    });

    el.categorySelect.addEventListener("change", () => {
      state.category = el.categorySelect.value;
      el.customWordBox.classList.toggle("hidden", state.category !== "custom");
    });

    el.spyTheme.addEventListener("change", () => {
      state.spyTheme = el.spyTheme.value;
    });

    document.getElementById("btn-shuffle-seats").addEventListener("click", () => {
      const active = Utils.shuffle(state.names.slice(0, state.playerCount));
      for (let i = 0; i < state.playerCount; i++) state.names[i] = active[i];
      Utils.saveNames(state.names);
      renderNameInputs();
    });

    document.getElementById("btn-reset-names").addEventListener("click", () => {
      state.names = Array.from({ length: 20 }, (_, i) => `Teman ${i + 1}`);
      Utils.saveNames(state.names);
      renderNameInputs();
    });

    document.getElementById("btn-start-game").addEventListener("click", onStartGame);
  }

  return {
    init() {
      updateRoleSummary();
      renderNameInputs();
      bindEvents();
    },
    syncPreviewScene
  };
};
