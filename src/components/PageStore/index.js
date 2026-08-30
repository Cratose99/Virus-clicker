import React from "react";
import "./style.css";
import Storelogo from "../../assets/Store_Blue.PNG";
import Storecardhandler from "../storecardhandler";
import minivirus from "../../assets/virus_mini.png";
import { useGame } from "../../game/GameContext";
import { formatNumber } from "../../game/format";

function PageStore() {
  const { save } = useGame();

  return (
    <div className="storePage">
      <div className="storeheader">
        <div className="row">
          <img className="Pagestore-logo" src={Storelogo} alt="Store" />
        </div>
        <div className="storemoney Pixlefont">Virus: {formatNumber(save.viruses)}</div>
        <img className="minivirus1" src={minivirus} alt="" />
        <img className="minivirus2" src={minivirus} alt="" />
        <img className="minivirus3" src={minivirus} alt="" />
        <img className="minivirus4" src={minivirus} alt="" />
        <img className="minivirus5" src={minivirus} alt="" />
        <img className="minivirus6" src={minivirus} alt="" />
      </div>

      <div className="storescroll">
        <Storecardhandler />
      </div>
    </div>
  );
}

export default PageStore;
