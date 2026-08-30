import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import storeItems from "../components/store.json";
import { ACHIEVEMENTS, newlyUnlocked, unlockedAchievements } from "./achievements";
import {
  applyClick,
  applyIdle,
  applyPurchase,
  clickPower,
  itemCost,
  virusesPerSecond,
} from "./economy";
import {
  clearSave,
  defaultSave,
  loadSave,
  recordRun,
  writeSave,
} from "./storage";

const GameContext = createContext(null);

function playTone(enabled, frequency, duration) {
  if (!enabled || typeof window === "undefined") {
    return;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    return;
  }

  try {
    const context = new AudioCtx();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "square";
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.04;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    setTimeout(() => {
      oscillator.stop();
      context.close();
    }, duration);
  } catch (error) {
    // Audio is optional.
  }
}

function vibrateIfEnabled(enabled) {
  if (enabled && typeof navigator !== "undefined" && navigator.vibrate) {
    navigator.vibrate(12);
  }
}

export function GameProvider({ children }) {
  const [save, setSave] = useState(() => loadSave());
  const [page, setPage] = useState("clicker");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [floaters, setFloaters] = useState([]);
  const saveRef = useRef(save);

  useEffect(() => {
    saveRef.current = save;
  }, [save]);

  const items = storeItems;
  const vps = useMemo(() => virusesPerSecond(items, save.owned), [items, save.owned]);
  const power = useMemo(() => clickPower(items, save.owned), [items, save.owned]);

  const pushToast = useCallback((message) => {
    const id = `${Date.now()}-${message}`;
    setToasts((current) => [...current, { id, message }]);
    setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 2800);
  }, []);

  const syncAchievements = useCallback(
    (nextSave) => {
      const unlocked = unlockedAchievements(nextSave);
      const fresh = newlyUnlocked(nextSave.unlocked, unlocked);
      if (fresh.length) {
        fresh.forEach((id) => {
          const achievement = ACHIEVEMENTS.find((entry) => entry.id === id);
          if (achievement) {
            pushToast(`Award: ${achievement.name}`);
          }
        });
      }
      return {
        ...nextSave,
        unlocked,
        bestViruses: Math.max(nextSave.bestViruses || 0, nextSave.viruses),
        bestTotal: Math.max(nextSave.bestTotal || 0, nextSave.totalViruses),
      };
    },
    [pushToast]
  );

  useEffect(() => {
    const current = saveRef.current;
    const idle = applyIdle(current, items, Date.now() - (current.lastTick || Date.now()));
    if (idle.gained > 0) {
      const next = syncAchievements({
        ...idle.state,
        lastTick: Date.now(),
      });
      setSave(next);
      pushToast(`Idle spread: +${Math.floor(idle.gained)}`);
    }
    // Offline catch-up should only run once on launch.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSave((current) => {
        const idle = applyIdle(current, items, 100);
        if (idle.gained <= 0) {
          return current;
        }
        return syncAchievements({
          ...idle.state,
          lastTick: Date.now(),
        });
      });
    }, 100);
    return () => clearInterval(timer);
  }, [items, syncAchievements]);

  useEffect(() => {
    writeSave(save);
  }, [save]);

  const clickVirus = useCallback(
    (clientX, clientY) => {
      let powerGained = 1;
      setSave((current) => {
        const result = applyClick(current, items);
        powerGained = result.power;
        return syncAchievements({
          ...result.state,
          lastTick: Date.now(),
        });
      });
      playTone(save.sound, 420, 70);
      vibrateIfEnabled(save.vibrate);
      if (typeof clientX === "number" && typeof clientY === "number") {
        const id = `${Date.now()}-${Math.random()}`;
        setFloaters((current) => [
          ...current,
          { id, x: clientX, y: clientY, value: powerGained },
        ]);
        setTimeout(() => {
          setFloaters((current) => current.filter((floater) => floater.id !== id));
        }, 700);
      }
    },
    [items, save.sound, save.vibrate, syncAchievements]
  );

  const buyItem = useCallback(
    (itemId) => {
      const item = items.find((entry) => entry.id === itemId);
      if (!item) {
        return false;
      }

      let bought = false;
      setSave((current) => {
        const result = applyPurchase(current, item);
        bought = result.ok;
        if (!result.ok) {
          return current;
        }
        return syncAchievements({
          ...result.state,
          lastTick: Date.now(),
        });
      });

      if (bought) {
        playTone(save.sound, 640, 90);
        vibrateIfEnabled(save.vibrate);
      } else {
        playTone(save.sound, 160, 120);
      }
      return bought;
    },
    [items, save.sound, save.vibrate, syncAchievements]
  );

  const resetGame = useCallback(() => {
    const previous = saveRef.current;
    const runs = recordRun(previous);
    clearSave();
    const next = {
      ...defaultSave(),
      sound: previous.sound,
      vibrate: previous.vibrate,
      runs,
      bestViruses: previous.bestViruses || 0,
      bestTotal: Math.max(previous.bestTotal || 0, previous.totalViruses || 0),
    };
    setSave(next);
    writeSave(next);
    pushToast("Outbreak reset");
  }, [pushToast]);

  const toggleSound = useCallback(() => {
    setSave((current) => ({ ...current, sound: !current.sound }));
  }, []);

  const toggleVibrate = useCallback(() => {
    setSave((current) => ({ ...current, vibrate: !current.vibrate }));
  }, []);

  const value = {
    save,
    items,
    page,
    setPage,
    settingsOpen,
    setSettingsOpen,
    toasts,
    floaters,
    vps,
    power,
    clickVirus,
    buyItem,
    resetGame,
    toggleSound,
    toggleVibrate,
    itemCost: (item) => itemCost(item, (save.owned && save.owned[item.id]) || 0),
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error("useGame must be used inside GameProvider");
  }
  return context;
}
