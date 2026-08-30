import React from "react";
import "./style.css";
import minivirus from "../../assets/virus_mini.png";
import virus from "../../assets/Virus.png";
import title from "../../assets/Virus_Clicker_Blue.PNG";
import "../../hover.css";
import { useGame } from "../../game/GameContext";
import { formatNumber, formatRate } from "../../game/format";

function PageClicker() {
  const { save, vps, power, clickVirus } = useGame();

  function handlePointerDown(event) {
    event.preventDefault();
    clickVirus(event.clientX, event.clientY);
  }

  return (
    <div className="clickerPage">
      <div className="backgroundMain"></div>
      <div className="x1">
        <img className="y1" src={minivirus} alt="" />
      </div>
      <div className="x2">
        <img className="y2" src={minivirus} alt="" />
      </div>
      <div className="x3">
        <img className="y3" src={minivirus} alt="" />
      </div>
      <div className="x4">
        <img className="y4" src={minivirus} alt="" />
      </div>
      <div className="x5">
        <img className="y5" src={minivirus} alt="" />
      </div>
      <div className="backgroundTop"></div>

      <div className="clicker-hud">
        <img className="clicker-title" src={title} alt="Virus Clicker" />
        <div className="clicker-count Pixlefont">{formatNumber(save.viruses)}</div>
        <div className="clicker-rate Pixlefont">{formatRate(vps)}</div>
        <div className="clicker-power Pixlefont">Tap +{formatNumber(power)}</div>
      </div>

      <button
        type="button"
        className="clicker hvr-bounce-out"
        onPointerDown={handlePointerDown}
        aria-label="Infect"
      >
        <img className="virus1" src={virus} alt="virus" draggable="false" />
      </button>
    </div>
  );
}

export default PageClicker;
