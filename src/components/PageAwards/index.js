import React from "react";
import "./style.css";
import Awardslogo from "../../assets/Awards_Blue.PNG";
import Achievements from "../Achievements";
import Leaderboards from "../Leaderboards";

function PageAwards() {
  return (
    <div className="awardsPage">
      <div className="awardsheader">
        <img className="Pageawards-logo" src={Awardslogo} alt="Awards" />
      </div>
      <div className="awardsscroll">
        <Achievements />
        <Leaderboards />
        <div className="storeempty"></div>
      </div>
    </div>
  );
}

export default PageAwards;
