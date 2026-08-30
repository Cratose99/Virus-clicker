export const SAVE_KEY = "virus-clicker-save-v1";

export function defaultSave() {
  return {
    viruses: 0,
    totalViruses: 0,
    clicks: 0,
    owned: {},
    unlocked: [],
    sound: true,
    vibrate: true,
    bestViruses: 0,
    bestTotal: 0,
    runs: [],
    lastTick: Date.now(),
  };
}

export function loadSave() {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return defaultSave();
    }
    return {
      ...defaultSave(),
      ...JSON.parse(raw),
    };
  } catch (error) {
    return defaultSave();
  }
}

export function writeSave(save) {
  try {
    window.localStorage.setItem(
      SAVE_KEY,
      JSON.stringify({
        ...save,
        lastTick: Date.now(),
      })
    );
  } catch (error) {
    // Storage can be blocked in private mode; keep playing in memory.
  }
}

export function clearSave() {
  try {
    window.localStorage.removeItem(SAVE_KEY);
  } catch (error) {
    // Ignore storage failures.
  }
}

export function recordRun(save) {
  if (save.totalViruses < 1 && save.clicks < 1) {
    return save.runs || [];
  }

  const run = {
    totalViruses: Math.floor(save.totalViruses),
    clicks: save.clicks,
    endedAt: Date.now(),
  };

  return [run, ...(save.runs || [])].slice(0, 8);
}
