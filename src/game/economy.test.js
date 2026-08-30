import {
  applyClick,
  applyIdle,
  applyPurchase,
  clickPower,
  itemCost,
  virusesPerSecond,
} from "./economy";
import { newlyUnlocked, unlockedAchievements } from "./achievements";

const items = [
  { id: 1, baseCost: 15, baseRate: 0.1, clickBonus: 0 },
  { id: 2, baseCost: 100, baseRate: 1, clickBonus: 0.2 },
];

const blank = {
  viruses: 0,
  totalViruses: 0,
  clicks: 0,
  owned: {},
  unlocked: [],
};

describe("economy", () => {
  it("scales item cost with ownership", () => {
    expect(itemCost(items[0], 0)).toBe(15);
    expect(itemCost(items[0], 1)).toBe(17);
    expect(itemCost(items[0], 10)).toBe(60);
  });

  it("adds click power and virus count", () => {
    const result = applyClick(blank, items);
    expect(result.power).toBe(1);
    expect(result.state.viruses).toBe(1);
    expect(result.state.clicks).toBe(1);
  });

  it("buys an item when the player can afford it", () => {
    const rich = { ...blank, viruses: 20 };
    const result = applyPurchase(rich, items[0]);
    expect(result.ok).toBe(true);
    expect(result.state.owned[1]).toBe(1);
    expect(result.state.viruses).toBe(5);
  });

  it("rejects purchases the player cannot afford", () => {
    const result = applyPurchase(blank, items[0]);
    expect(result.ok).toBe(false);
    expect(result.state.viruses).toBe(0);
  });

  it("earns idle viruses over time", () => {
    const owned = { ...blank, owned: { 1: 10 } };
    expect(virusesPerSecond(items, owned.owned)).toBeCloseTo(1);
    const idle = applyIdle(owned, items, 2000);
    expect(idle.gained).toBeCloseTo(2);
    expect(idle.state.viruses).toBeCloseTo(2);
  });

  it("includes click bonuses from owned items", () => {
    expect(clickPower(items, { 2: 5 })).toBeCloseTo(2);
  });
});

describe("achievements", () => {
  it("unlocks patient zero after the first click", () => {
    const ids = unlockedAchievements({ ...blank, clicks: 1, totalViruses: 1 });
    expect(ids).toContain("first_click");
  });

  it("reports only newly unlocked awards", () => {
    expect(newlyUnlocked(["first_click"], ["first_click", "viruses_100"])).toEqual([
      "viruses_100",
    ]);
  });
});
