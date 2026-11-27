window.RapatRahasia = window.RapatRahasia || {};

// State permainan terpusat
window.RapatRahasia.State = {
  mode: "undercover",
  playerCount: 16,
  timerMinutes: 4,
  ucCount: 3,
  mwCount: 1,
  spyCount: 2,
  category: "all",
  spyTheme: "all",
  names: window.RapatRahasia.Utils.loadNames(),
  players: [],
  round: 1,
  revealIdx: 0,
  speakerOrder: [],
  speakerCursor: 0,
  timerRemaining: 240,
  timerPaused: false,
  timerInterval: null,
  selectedVoteIdx: -1,
  civilianWord: "",
  undercoverWord: "",
  spyLocation: null,
  usedWordKeys: [],
  usedLocationNames: [],
  pendingAction: null
};
