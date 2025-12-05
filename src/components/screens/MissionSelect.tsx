import { motion } from "framer-motion";
import { Rocket, Brain, Wrench, Sparkles, Building2 } from "lucide-react";
import { StarField } from "../StarField";
import { MissionCard } from "../MissionCard";
import { ProgressBar } from "../ProgressBar";
import { SpaceButton } from "../SpaceButton";
import type { MissionStatus } from "@/hooks/useGameState";

interface MissionSelectProps {
  missionStatuses: MissionStatus[];
  score: number;
  badges: string[];
  onSelectMission: (mission: number) => void;
  onComplete: () => void;
  allMissionsCompleted: boolean;
}

const missions = [
  {
    title: "Asteroid Belt",
    description: "Navigate through Big Tech dependencies and learn about digital freedom",
    icon: <Rocket className="w-8 h-8" />,
  },
  {
    title: "Quiz Planet",
    description: "Test your knowledge about digital resilience and sustainability",
    icon: <Brain className="w-8 h-8" />,
  },
  {
    title: "Repair Station",
    description: "Learn to repair and reuse devices for a sustainable future",
    icon: <Wrench className="w-8 h-8" />,
  },
  {
    title: "Galaxy of Free Software",
    description: "Discover open-source alternatives to proprietary tools",
    icon: <Sparkles className="w-8 h-8" />,
  },
  {
    title: "Build Your Base",
    description: "Construct your own digital-resilient space base",
    icon: <Building2 className="w-8 h-8" />,
  },
];

export const MissionSelect = ({
  missionStatuses,
  score,
  badges,
  onSelectMission,
  onComplete,
  allMissionsCompleted,
}: MissionSelectProps) => {
  const completedCount = missionStatuses.filter((s) => s === "completed").length;

  return (
    <div className="min-h-screen space-bg relative overflow-hidden">
      <StarField count={80} />

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold mb-2 glow-text">
            Mission Control
          </h1>
          <p className="text-muted-foreground">Choose your next mission, Space Cadet</p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="glass-card rounded-xl p-4 mb-8 flex flex-col md:flex-row items-center justify-between gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-primary">{score}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Score</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div className="text-center">
              <div className="text-2xl font-display font-bold text-accent">{badges.length}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">Badges</div>
            </div>
          </div>
          <div className="w-full md:w-64">
            <ProgressBar current={completedCount} total={5} label="Progress" />
          </div>
        </motion.div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {missions.map((mission, index) => (
            <MissionCard
              key={index}
              number={index + 1}
              title={mission.title}
              description={mission.description}
              icon={mission.icon}
              status={missionStatuses[index]}
              onClick={() => onSelectMission(index)}
            />
          ))}
        </div>

        {/* Complete Button */}
        {allMissionsCompleted && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <SpaceButton onClick={onComplete} variant="accent" size="lg">
              🎉 Complete Your Journey
            </SpaceButton>
          </motion.div>
        )}

        {/* Badges Display */}
        {badges.length > 0 && (
          <motion.div
            className="mt-8 glass-card rounded-xl p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-display text-lg font-bold mb-4 text-center">Your Badges</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={index}
                  className="px-4 py-2 rounded-full bg-star-gold/20 border border-star-gold/50 text-star-gold text-sm font-semibold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  🏅 {badge}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
