import React from "react";
import "./style.css";
import PageClicker from "../PageClicker";
import PageStore from "../PageStore";
import PageAwards from "../PageAwards";
import { useGame } from "../../game/GameContext";

function PageController() {
  const { page } = useGame();

  return (
    <div className="page-stage">
      <div className={page === "clicker" ? "page-visible" : "page-hidden"}>
        <PageClicker />
      </div>
      <div className={page === "store" ? "page-visible" : "page-hidden"}>
        <PageStore />
      </div>
      <div className={page === "awards" ? "page-visible" : "page-hidden"}>
        <PageAwards />
      </div>
    </div>
  );
}

export default PageController;
