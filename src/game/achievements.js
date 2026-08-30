import { ownedCount, totalOwned } from "./economy";

export const ACHIEVEMENTS = [
  {
    id: "first_click",
    name: "Patient Zero",
    description: "Click the virus for the first time.",
    check: (state) => state.clicks >= 1,
  },
  {
    id: "click_100",
    name: "Rapid Mutation",
    description: "Click the virus 100 times.",
    check: (state) => state.clicks >= 100,
  },
  {
    id: "click_1000",
    name: "Unstoppable Strain",
    description: "Click the virus 1,000 times.",
    check: (state) => state.clicks >= 1000,
  },
  {
    id: "viruses_100",
    name: "Local Outbreak",
    description: "Reach 100 total viruses.",
    check: (state) => state.totalViruses >= 100,
  },
  {
    id: "viruses_1000",
    name: "City Spread",
    description: "Reach 1,000 total viruses.",
    check: (state) => state.totalViruses >= 1000,
  },
  {
    id: "viruses_1m",
    name: "Global Pandemic",
    description: "Reach 1,000,000 total viruses.",
    check: (state) => state.totalViruses >= 1000000,
  },
  {
    id: "first_bat",
    name: "Patient Bat",
    description: "Buy your first Bat.",
    check: (state) => ownedCount(state.owned, 1) >= 1,
  },
  {
    id: "own_10",
    name: "Vector Network",
    description: "Own 10 infection sources.",
    check: (state) => totalOwned(state.owned) >= 10,
  },
  {
    id: "own_50",
    name: "World Carrier",
    description: "Own 50 infection sources.",
    check: (state) => totalOwned(state.owned) >= 50,
  },
  {
    id: "buy_city",
    name: "Megacity Breach",
    description: "Infect a City.",
    check: (state) => ownedCount(state.owned, 7) >= 1,
  },
];

export function unlockedAchievements(state) {
  return ACHIEVEMENTS.filter((achievement) => achievement.check(state)).map(
    (achievement) => achievement.id
  );
}

export function newlyUnlocked(previousIds, nextIds) {
  const known = new Set(previousIds || []);
  return nextIds.filter((id) => !known.has(id));
}
