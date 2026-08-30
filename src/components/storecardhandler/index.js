import React from "react";
import "./style.css";
import Scard from "../storecard";
import Unknown from "../storecardunknown";
import { useGame } from "../../game/GameContext";

function Storecardhandler() {
  const { items, save, buyItem, itemCost } = useGame();

  return (
    <div>
      {items.map((item) => (
        <Scard
          key={item.id}
          id={item.id}
          name={item.name}
          image={item.image}
          desc={item.desc || item.description}
          background={item.background}
          cost={itemCost(item)}
          owned={(save.owned && save.owned[item.id]) || 0}
          rate={item.baseRate}
          canBuy={save.viruses >= itemCost(item)}
          onBuy={() => buyItem(item.id)}
        />
      ))}
      <div id="cardunknown">
        <Unknown />
      </div>
      <div className="storeempty"></div>
    </div>
  );
}

export default Storecardhandler;
