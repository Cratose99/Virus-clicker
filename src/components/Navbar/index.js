import React from "react";
import "./style.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faVirus } from "@fortawesome/free-solid-svg-icons";
import { faStore } from "@fortawesome/free-solid-svg-icons";
import { faMedal } from "@fortawesome/free-solid-svg-icons";
import { useGame } from "../../game/GameContext";

function Navbar() {
  const { page, setPage, setSettingsOpen } = useGame();

  function goTo(nextPage) {
    setSettingsOpen(false);
    setPage(nextPage);
  }

  return (
    <div className="game-tabbar">
      <div className="tabbar tabbar--material">
        <label className="tabbar__item tabbar--material__item">
          <input
            type="radio"
            name="tabbar-material-b"
            checked={page === "store"}
            onChange={() => goTo("store")}
          />
          <button
            type="button"
            className="tabbar__button tabbar--material__button storeBtn"
            onClick={() => goTo("store")}
            aria-label="Store"
          >
            <i>
              <FontAwesomeIcon icon={faStore} size="2x" color="#29bcd6" />
            </i>
          </button>
        </label>

        <label className="tabbar__item tabbar--material__item">
          <input
            type="radio"
            name="tabbar-material-b"
            checked={page === "clicker"}
            onChange={() => goTo("clicker")}
          />
          <button
            type="button"
            className="tabbar__button tabbar--material__button clickerBtn"
            onClick={() => goTo("clicker")}
            aria-label="Clicker"
          >
            <i>
              <FontAwesomeIcon icon={faVirus} size="2x" color="#29bcd6" />
            </i>
          </button>
        </label>

        <label className="tabbar__item tabbar--material__item">
          <input
            type="radio"
            name="tabbar-material-b"
            checked={page === "awards"}
            onChange={() => goTo("awards")}
          />
          <button
            type="button"
            className="tabbar__button tabbar--material__button awardBtn"
            onClick={() => goTo("awards")}
            aria-label="Awards"
          >
            <i>
              <FontAwesomeIcon icon={faMedal} size="2x" color="#29bcd6" />
            </i>
          </button>
        </label>
      </div>
    </div>
  );
}

export default Navbar;
