import React from "react";
import "./style.css";
import { useGame } from "../../game/GameContext";
import { formatNumber } from "../../game/format";

function Leaderboards() {
  const { save } = useGame();
  const runs = save.runs || [];

  return (
    <div className="awards-section">
      <h2 className="awards-heading Pixlefont">Your Records</h2>
      <div className="record-card Pixlefont">
        <div className="record-label">Best viruses</div>
        <div className="record-value">{formatNumber(save.bestViruses || save.viruses)}</div>
      </div>
      <div className="record-card Pixlefont">
        <div className="record-label">Best outbreak</div>
        <div className="record-value">{formatNumber(save.bestTotal || save.totalViruses)}</div>
      </div>
      <div className="record-card Pixlefont">
        <div className="record-label">Lifetime clicks</div>
        <div className="record-value">{formatNumber(save.clicks)}</div>
      </div>

      <h2 className="awards-heading Pixlefont">Past Runs</h2>
      {runs.length === 0 ? (
        <div className="record-card Pixlefont">
          <div className="record-value">Reset the outbreak to start a new run.</div>
        </div>
      ) : (
        runs.map((run, index) => (
          <div key={`${run.endedAt}-${index}`} className="record-card Pixlefont">
            <div className="record-label">Run {index + 1}</div>
            <div className="record-value">
              {formatNumber(run.totalViruses)} viruses / {formatNumber(run.clicks)} taps
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Leaderboards;
