import React from "react";
import "./style.css";
import settings from "../../assets/Settings_White.PNG";
import gear from "../../assets/Gear_White.png";
import { useGame } from "../../game/GameContext";

function SettingsButton() {
  const { settingsOpen, setSettingsOpen } = useGame();

  if (settingsOpen) {
    return null;
  }

  return (
    <div>
      <button
        type="button"
        className="settings-button"
        onClick={() => setSettingsOpen(true)}
        aria-label="Open settings"
      >
        <img className="settings-gear" src={gear} alt="" />
        <img className="settings-logo" src={settings} alt="Settings" />
      </button>
    </div>
  );
}

export default SettingsButton;
