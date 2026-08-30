export function ownedCount(owned, id) {
  return (owned && owned[id]) || 0;
}

export function itemCost(item, count) {
  const owned = Number.isFinite(count) ? count : 0;
  return Math.floor(item.baseCost * Math.pow(1.15, owned));
}

export function virusesPerSecond(items, owned) {
  return items.reduce((total, item) => {
    return total + ownedCount(owned, item.id) * item.baseRate;
  }, 0);
}

export function clickPower(items, owned) {
  const bonus = items.reduce((total, item) => {
    return total + ownedCount(owned, item.id) * (item.clickBonus || 0);
  }, 0);
  return 1 + bonus;
}

export function totalOwned(owned) {
  return Object.keys(owned || {}).reduce((total, id) => {
    return total + ownedCount(owned, id);
  }, 0);
}

export function canAfford(viruses, cost) {
  return viruses >= cost;
}

export function applyPurchase(state, item) {
  const count = ownedCount(state.owned, item.id);
  const cost = itemCost(item, count);
  if (!canAfford(state.viruses, cost)) {
    return { ok: false, state, cost };
  }

  return {
    ok: true,
    cost,
    state: {
      ...state,
      viruses: state.viruses - cost,
      owned: {
        ...state.owned,
        [item.id]: count + 1,
      },
    },
  };
}

export function applyClick(state, items) {
  const power = clickPower(items, state.owned);
  return {
    power,
    state: {
      ...state,
      viruses: state.viruses + power,
      totalViruses: state.totalViruses + power,
      clicks: state.clicks + 1,
    },
  };
}

export function applyIdle(state, items, elapsedMs, capMs = 8 * 60 * 60 * 1000) {
  const elapsed = Math.max(0, Math.min(elapsedMs, capMs));
  const gained = virusesPerSecond(items, state.owned) * (elapsed / 1000);
  if (gained <= 0) {
    return { gained: 0, state };
  }

  return {
    gained,
    state: {
      ...state,
      viruses: state.viruses + gained,
      totalViruses: state.totalViruses + gained,
    },
  };
}
