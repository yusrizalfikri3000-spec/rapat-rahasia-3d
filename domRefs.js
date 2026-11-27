window.RapatRahasia = window.RapatRahasia || {};

// Referensi elemen DOM terpusat agar controller tidak berulang-ulang query DOM
window.RapatRahasia.getDomRefs = function () {
  const byId = (id) => document.getElementById(id);
  return {
    screens: {
      lobby: byId("screen-lobby"),
      reveal: byId("screen-reveal"),
      discuss: byId("screen-discuss"),
      vote: byId("screen-vote")
    },
    phaseSubtitle: byId("phase-subtitle"),
    roundPill: byId("round-pill"),
    roundNumber: byId("round-number"),
    alivePill: byId("alive-pill"),
    aliveCount: byId("alive-count"),
    btnRestartTop: byId("btn-restart-top"),
    btnSound: byId("btn-sound"),
    btnRules: byId("btn-rules"),

    playerCount: byId("player-count"),
    playerCountVal: byId("player-count-val"),
    timerMinutes: byId("timer-minutes"),
    timerVal: byId("timer-val"),
    ucOptions: byId("undercover-options"),
    spyOptions: byId("spyfall-options"),
    ucCountVal: byId("uc-count-val"),
    mwCountVal: byId("mw-count-val"),
    spyCountVal: byId("spy-count-val"),
    categorySelect: byId("category-select"),
    customWordBox: byId("custom-word-box"),
    customCivilian: byId("custom-civilian"),
    customUndercover: byId("custom-undercover"),
    spyTheme: byId("spy-theme"),
    roleSummary: byId("role-summary-text"),
    playerNamesList: byId("player-names-list"),

    revealIndex: byId("reveal-index"),
    revealTotal: byId("reveal-total"),
    revealPlayerName: byId("reveal-player-name"),
    revealInstruction: byId("reveal-instruction"),
    secretCard: byId("secret-card"),
    secretRoleTag: byId("secret-role-tag"),
    secretWord: byId("secret-word"),
    secretDesc: byId("secret-desc"),
    btnPeekCard: byId("btn-peek-card"),
    btnNextPlayer: byId("btn-next-player"),

    discussTimer: byId("discuss-timer"),
    btnToggleTimer: byId("btn-toggle-timer"),
    discussUcGuide: byId("discuss-undercover-guide"),
    discussSpyGuide: byId("discuss-spyfall-guide"),
    firstSpeakerName: byId("first-speaker-name"),
    spyLocationsGrid: byId("spyfall-locations-grid"),
    btnSpyGuessOpen: byId("btn-spy-guess-open"),

    voteCardsGrid: byId("vote-cards-grid"),
    voteConfirmBar: byId("vote-confirm-bar"),
    selectedSuspectName: byId("selected-suspect-name"),

    modalEvent: byId("modal-event"),
    eventEmoji: byId("event-emoji"),
    eventTitle: byId("event-title"),
    eventBody: byId("event-body"),
    mrwhiteGuessBox: byId("mrwhite-guess-box"),
    mrwhiteGuessInput: byId("mrwhite-guess-input"),
    spyGuessBox: byId("spy-guess-box"),
    spyGuessOptions: byId("spy-guess-options"),
    btnEventContinue: byId("btn-event-continue"),

    modalGameover: byId("modal-gameover"),
    winEmoji: byId("win-emoji"),
    winTitle: byId("win-title"),
    winSubtitle: byId("win-subtitle"),
    winWordsSummary: byId("win-words-summary"),
    finalRoster: byId("final-roster"),
    modalRules: byId("modal-rules")
  };
};
