import { useGameState } from "@/hooks/useGameState";
import { HomeScreen } from "@/components/screens/HomeScreen";
import { MissionSelect } from "@/components/screens/MissionSelect";
import { Mission1Asteroid } from "@/components/screens/Mission1Asteroid";
import { Mission2Quiz } from "@/components/screens/Mission2Quiz";
import { Mission3Repair } from "@/components/screens/Mission3Repair";
import { Mission4Galaxy } from "@/components/screens/Mission4Galaxy";
import { Mission5Build } from "@/components/screens/Mission5Build";
import { CompleteScreen } from "@/components/screens/CompleteScreen";

const Index = () => {
  const {
    currentScreen,
    missionStatuses,
    score,
    badges,
    goToScreen,
    completeMission,
    resetGame,
    allMissionsCompleted,
  } = useGameState();

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onLaunch={() => goToScreen("missions")} />;

      case "missions":
        return (
          <MissionSelect
            missionStatuses={missionStatuses}
            score={score}
            badges={badges}
            onSelectMission={(index) => {
              const screens = ["mission1", "mission2", "mission3", "mission4", "mission5"] as const;
              goToScreen(screens[index]);
            }}
            onComplete={() => goToScreen("complete")}
            allMissionsCompleted={allMissionsCompleted}
          />
        );

      case "mission1":
        return (
          <Mission1Asteroid
            onComplete={() => {
              completeMission(0, "Asteroid Navigator");
              goToScreen("missions");
            }}
            onBack={() => goToScreen("missions")}
          />
        );

      case "mission2":
        return (
          <Mission2Quiz
            onComplete={() => {
              completeMission(1, "Digital Resilience Cadet");
              goToScreen("missions");
            }}
            onBack={() => goToScreen("missions")}
          />
        );

      case "mission3":
        return (
          <Mission3Repair
            onComplete={() => {
              completeMission(2, "Master Repairer");
              goToScreen("missions");
            }}
            onBack={() => goToScreen("missions")}
          />
        );

      case "mission4":
        return (
          <Mission4Galaxy
            onComplete={() => {
              completeMission(3, "Open Source Explorer");
              goToScreen("missions");
            }}
            onBack={() => goToScreen("missions")}
          />
        );

      case "mission5":
        return (
          <Mission5Build
            onComplete={() => {
              completeMission(4, "Base Commander");
              goToScreen("missions");
            }}
            onBack={() => goToScreen("missions")}
          />
        );

      case "complete":
        return (
          <CompleteScreen
            score={score}
            badges={badges}
            onRestart={resetGame}
          />
        );

      default:
        return <HomeScreen onLaunch={() => goToScreen("missions")} />;
    }
  };

  return <>{renderScreen()}</>;
};

export default Index;
