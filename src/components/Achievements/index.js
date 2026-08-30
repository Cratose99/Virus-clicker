import React from "react";
import "./style.css";
import { ACHIEVEMENTS } from "../../game/achievements";
import { useGame } from "../../game/GameContext";

function Achievements() {
  const { save } = useGame();
  const unlocked = new Set(save.unlocked || []);

  return (
    <div className="awards-section">
      <h2 className="awards-heading Pixlefont">Achievements</h2>
      {ACHIEVEMENTS.map((achievement) => {
        const isOn = unlocked.has(achievement.id);
        return (
          <div
            key={achievement.id}
            className={`award-card Pixlefont ${isOn ? "award-on" : "award-off"}`}
          >
            <div className="award-name">{isOn ? achievement.name : "???"}</div>
            <div className="award-desc">
              {isOn ? achievement.description : "Keep spreading to unlock."}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Achievements;
