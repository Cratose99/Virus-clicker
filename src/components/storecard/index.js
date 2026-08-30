import React, { useState } from "react";
import "./style.css";
import Buy from "../../assets/buyiconpixel.png";
import Arrow from "../../assets/arrowpixel2.png";
import { formatNumber } from "../../game/format";

function Storecard(props) {
  const [open, setOpen] = useState(false);
  const [buying, setBuying] = useState(false);

  function handleBuy() {
    const bought = props.onBuy();
    if (!bought) {
      return;
    }
    setBuying(true);
    setTimeout(() => setBuying(false), 690);
  }

  return (
    <div className={`storecard Pixlefont ${props.canBuy ? "" : "storecard-locked"}`}>
      <img className="storecardbackground" alt="" src={props.background} />

      <div className="storecardimg">
        <img alt={props.name} src={props.image} className="scpicture" />
      </div>
      <img
        className="arrowdown"
        alt="open description"
        src={Arrow}
        style={{ display: open ? "none" : "block" }}
        onClick={() => setOpen(true)}
      />
      <img
        className="arrowup"
        alt="close description"
        src={Arrow}
        style={{ display: open ? "block" : "none" }}
        onClick={() => setOpen(false)}
      />
      <p className="storecardtitle">{props.name}</p>
      <p className="storecardcost">{formatNumber(props.cost)}</p>
      <p className="storecardowned">{props.owned} owned</p>

      <div className="storecardbuy">
        <img
          alt={`Buy ${props.name}`}
          src={Buy}
          className={`scbuy ${buying ? "buyclick" : ""}`}
          onClick={handleBuy}
        />
      </div>
      <div className="storecarddesc" style={{ display: open ? "block" : "none" }}>
        <p className="Pixlefont descspacing">{props.desc}</p>
        <p className="Pixlefont descmeta">+{formatNumber(props.rate)} / sec each</p>
        <p className="Pixlefont descblink">.</p>
      </div>
    </div>
  );
}

export default Storecard;
