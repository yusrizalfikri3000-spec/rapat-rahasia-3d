// Entry point aplikasi Rapat Rahasia 3D
(function () {
  const App = window.RapatRahasia;
  const el = App.getDomRefs();

  let lobbyCtrl;
  const gameFlowCtrl = App.createGameFlowController({
    state: App.State,
    el,
    Modes: App.Modes,
    sfx: App.sfx,
    scene3D: App.scene3D,
    onReturnLobby: () => lobbyCtrl.syncPreviewScene()
  });

  lobbyCtrl = App.createLobbyController({
    state: App.State,
    el,
    Data: App.Data,
    Utils: App.Utils,
    Modes: App.Modes,
    scene3D: App.scene3D,
    onStartGame: () => gameFlowCtrl.startNewGame()
  });

  lobbyCtrl.init();
  gameFlowCtrl.init();
})();
