import React from "react";
import "./style.css";
import Settingslogo from "../../assets/Settings_Blue.PNG";
import X from "../../assets/xpixel.PNG";
import { useGame } from "../../game/GameContext";

function PageSettings() {
  const {
    settingsOpen,
    setSettingsOpen,
    save,
    toggleSound,
    toggleVibrate,
    resetGame,
  } = useGame();

  if (!settingsOpen) {
    return null;
  }

  return (
    <div className="settingsbox" role="dialog" aria-label="Settings">
      <img
        className="Pagesettings-X"
        src={X}
        alt="Close settings"
        onClick={() => setSettingsOpen(false)}
      />
      <div>
        <img className="Pagesettings-logo" src={Settingslogo} alt="Settings" />
      </div>
      <div className="settingsmenu">
        <button type="button" className="settings-row Pixlefont" onClick={toggleSound}>
          Sound: {save.sound ? "ON" : "OFF"}
        </button>
        <button type="button" className="settings-row Pixlefont" onClick={toggleVibrate}>
          Haptics: {save.vibrate ? "ON" : "OFF"}
        </button>
        <button
          type="button"
          className="settings-row Pixlefont settings-danger"
          onClick={resetGame}
        >
          Reset outbreak
        </button>
        <div className="settings-copy Pixlefont">
          <p>Tap the virus to spread.</p>
          <p>Buy hosts in the store for idle infections.</p>
          <p>Works on Android and iPhone as an app or home-screen game.</p>
        </div>
      </div>
    </div>
  );
}

export default PageSettings;
