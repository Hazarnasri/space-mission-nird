import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { X, Check, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";

interface Mission3Props {
  onComplete: () => void;
  onBack: () => void;
}

interface RepairAction {
  id: string;
  label: string;
  icon: string;
  applied: boolean;
}

const repairActions: RepairAction[] = [
  { id: "os", label: "Install Lightweight OS", icon: "💿", applied: false },
  { id: "battery", label: "Replace Battery", icon: "🔋", applied: false },
  { id: "bloat", label: "Remove Bloatware", icon: "🗑️", applied: false },
  { id: "format", label: "Use Open Formats", icon: "📄", applied: false },
  { id: "clean", label: "Clean & Dust Hardware", icon: "✨", applied: false },
  { id: "update", label: "Update Firmware", icon: "⬆️", applied: false },
];

export const Mission3Repair = ({ onComplete, onBack }: Mission3Props) => {
  const [actions, setActions] = useState<RepairAction[]>(repairActions);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [computerHealth, setComputerHealth] = useState(20);
  const [completed, setCompleted] = useState(false);
  const [showMessage, setShowMessage] = useState<string | null>(null);

  const appliedCount = actions.filter((a) => a.applied).length;

  const handleDragStart = (id: string) => {
    setDraggingId(id);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
  };

  const handleDrop = () => {
    if (!draggingId) return;

    const action = actions.find((a) => a.id === draggingId);
    if (!action || action.applied) return;

    setActions((prev) =>
      prev.map((a) => (a.id === draggingId ? { ...a, applied: true } : a))
    );

    const messages: Record<string, string> = {
      os: "A lightweight OS like Linux Mint runs great on older hardware!",
      battery: "New battery extends the device's mobile life by years!",
      bloat: "Removing unnecessary software frees up resources!",
      format: "Open formats ensure long-term file accessibility!",
      clean: "Regular cleaning prevents overheating and extends lifespan!",
      update: "Security updates keep the device safe and functional!",
    };

    setShowMessage(messages[draggingId]);
    setComputerHealth((prev) => Math.min(100, prev + 13));

    setTimeout(() => {
      setShowMessage(null);
      if (appliedCount + 1 === actions.length) {
        setCompleted(true);
      }
    }, 2000);

    setDraggingId(null);
  };

  const handleClick = (id: string) => {
    const action = actions.find((a) => a.id === id);
    if (!action || action.applied) return;

    setActions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, applied: true } : a))
    );

    const messages: Record<string, string> = {
      os: "A lightweight OS like Linux Mint runs great on older hardware!",
      battery: "New battery extends the device's mobile life by years!",
      bloat: "Removing unnecessary software frees up resources!",
      format: "Open formats ensure long-term file accessibility!",
      clean: "Regular cleaning prevents overheating and extends lifespan!",
      update: "Security updates keep the device safe and functional!",
    };

    setShowMessage(messages[id]);
    setComputerHealth((prev) => Math.min(100, prev + 13));

    setTimeout(() => {
      setShowMessage(null);
      const newAppliedCount = actions.filter((a) => a.applied).length + 1;
      if (newAppliedCount === actions.length) {
        setCompleted(true);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen space-bg relative overflow-hidden">
      <StarField count={60} />

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
        <SpaceButton onClick={onBack} variant="secondary" size="sm">
          <X className="w-4 h-4 mr-2" /> Exit
        </SpaceButton>
        <div className="glass-card px-4 py-2 rounded-lg">
          <span className="text-muted-foreground">Repairs: </span>
          <span className="font-display text-primary">{appliedCount}/{actions.length}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <motion.h2
          className="text-2xl md:text-3xl font-display font-bold mb-2 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Space Repair Station
        </motion.h2>
        <p className="text-muted-foreground text-center mb-8">
          Click on repair actions to fix the space computer!
        </p>

        <div className="flex flex-col lg:flex-row items-center gap-8 w-full max-w-4xl">
          {/* Repair Actions */}
          <motion.div
            className="glass-card rounded-xl p-6 flex-1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h3 className="font-display font-bold mb-4 text-center">Repair Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              {actions.map((action) => (
                <motion.div
                  key={action.id}
                  className={cn(
                    "p-3 rounded-lg cursor-pointer transition-all text-center",
                    action.applied
                      ? "bg-space-green/20 border border-space-green/50 cursor-default"
                      : "bg-secondary hover:bg-secondary/80 border border-transparent hover:border-primary/50"
                  )}
                  draggable={!action.applied}
                  onDragStart={() => handleDragStart(action.id)}
                  onDragEnd={handleDragEnd}
                  onClick={() => handleClick(action.id)}
                  whileHover={!action.applied ? { scale: 1.05 } : {}}
                  whileTap={!action.applied ? { scale: 0.95 } : {}}
                >
                  <span className="text-2xl block mb-1">{action.icon}</span>
                  <span className="text-xs font-medium">{action.label}</span>
                  {action.applied && (
                    <Check className="w-4 h-4 text-space-green mx-auto mt-1" />
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Computer */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <div
              className={cn(
                "relative p-8 rounded-2xl transition-all duration-500",
                draggingId ? "ring-4 ring-primary ring-dashed" : "",
                "bg-gradient-to-b from-secondary to-card"
              )}
            >
              {/* Monitor */}
              <div className="w-48 h-36 md:w-64 md:h-48 bg-background rounded-lg border-4 border-muted flex items-center justify-center relative overflow-hidden">
                {/* Screen content */}
                <motion.div
                  className="absolute inset-2 rounded bg-gradient-to-br from-primary/20 to-space-glow/10"
                  animate={{
                    opacity: computerHealth > 50 ? 1 : [0.3, 0.7, 0.3],
                  }}
                  transition={{ duration: 1, repeat: computerHealth > 50 ? 0 : Infinity }}
                />
                <Monitor
                  className={cn(
                    "w-16 h-16 transition-colors duration-500",
                    computerHealth > 80
                      ? "text-space-green"
                      : computerHealth > 50
                      ? "text-primary"
                      : computerHealth > 30
                      ? "text-star-gold"
                      : "text-destructive"
                  )}
                />
              </div>
              {/* Stand */}
              <div className="w-8 h-6 bg-muted mx-auto" />
              <div className="w-24 h-2 bg-muted mx-auto rounded-b-lg" />

              {/* Health Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Health</span>
                  <span className="font-display text-primary">{computerHealth}%</span>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background:
                        computerHealth > 80
                          ? "hsl(var(--space-green))"
                          : computerHealth > 50
                          ? "hsl(var(--primary))"
                          : computerHealth > 30
                          ? "hsl(var(--star-gold))"
                          : "hsl(var(--destructive))",
                    }}
                    animate={{ width: `${computerHealth}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Drop zone indicator */}
              {draggingId && (
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-dashed border-primary flex items-center justify-center bg-primary/10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="text-primary font-semibold">Drop Here!</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Message Popup */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="fixed bottom-24 left-1/2 -translate-x-1/2 glass-card rounded-lg px-6 py-3 z-30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <p className="text-sm text-foreground">✨ {showMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Completion Screen */}
      <AnimatePresence>
        {completed && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-30 bg-background/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="glass-card rounded-xl p-8 max-w-lg mx-4 text-center"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
            >
              <div className="text-6xl mb-4">🔧</div>
              <h2 className="text-2xl font-display font-bold mb-4 text-primary">
                Repair Complete!
              </h2>
              <p className="text-muted-foreground mb-6">
                Repair and reuse are foundations of digital sobriety. By extending device life, we reduce e-waste and save resources!
              </p>
              <SpaceButton onClick={onComplete} variant="accent">
                Continue Journey →
              </SpaceButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
