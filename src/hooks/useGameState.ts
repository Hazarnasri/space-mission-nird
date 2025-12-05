import { useState, useCallback } from "react";

export type MissionStatus = "locked" | "available" | "completed";

export interface GameState {
  currentScreen: "home" | "missions" | "mission1" | "mission2" | "mission3" | "mission4" | "mission5" | "complete";
  missionStatuses: MissionStatus[];
  score: number;
  badges: string[];
}

const initialState: GameState = {
  currentScreen: "home",
  missionStatuses: ["available", "locked", "locked", "locked", "locked"],
  score: 0,
  badges: [],
};

export const useGameState = () => {
  const [state, setState] = useState<GameState>(initialState);

  const goToScreen = useCallback((screen: GameState["currentScreen"]) => {
    setState((prev) => ({ ...prev, currentScreen: screen }));
  }, []);

  const completeMission = useCallback((missionIndex: number, badge?: string) => {
    setState((prev) => {
      const newStatuses = [...prev.missionStatuses];
      newStatuses[missionIndex] = "completed";
      
      // Unlock next mission
      if (missionIndex < newStatuses.length - 1) {
        newStatuses[missionIndex + 1] = "available";
      }

      const newBadges = badge ? [...prev.badges, badge] : prev.badges;

      return {
        ...prev,
        missionStatuses: newStatuses,
        badges: newBadges,
        score: prev.score + 100,
      };
    });
  }, []);

  const addScore = useCallback((points: number) => {
    setState((prev) => ({ ...prev, score: prev.score + points }));
  }, []);

  const resetGame = useCallback(() => {
    setState(initialState);
  }, []);

  const allMissionsCompleted = state.missionStatuses.every((s) => s === "completed");

  return {
    ...state,
    goToScreen,
    completeMission,
    addScore,
    resetGame,
    allMissionsCompleted,
  };
};
