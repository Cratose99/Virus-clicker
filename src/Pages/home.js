import React from "react";
import Navbar from "../components/Navbar";
import "./style.css";
import SettingsButton from "../components/SettingsButton";
import PageController from "../components/PageController";
import Settings from "../components/PageSettings";
import { GameProvider, useGame } from "../game/GameContext";
import { formatNumber } from "../game/format";

function Toasts() {
  const { toasts } = useGame();
  if (!toasts.length) {
    return null;
  }

  return (
    <div className="game-toasts" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="game-toast Pixlefont">
          {toast.message}
        </div>
      ))}
    </div>
  );
}

function Floaters() {
  const { floaters } = useGame();
  return (
    <div className="click-floaters">
      {floaters.map((floater) => (
        <span
          key={floater.id}
          className="click-floater Pixlefont"
          style={{ left: floater.x, top: floater.y }}
        >
          +{formatNumber(floater.value)}
        </span>
      ))}
    </div>
  );
}

function HomeShell() {
  return (
    <div className="app-shell">
      <Toasts />
      <Floaters />
      <PageController />
      <SettingsButton />
      <Settings />
      <Navbar />
    </div>
  );
}

function Home() {
  return (
    <GameProvider>
      <HomeShell />
    </GameProvider>
  );
}

export default Home;
