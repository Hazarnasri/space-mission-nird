import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { X, Check, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Mission5Props {
  onComplete: () => void;
  onBack: () => void;
}

interface Choice {
  id: string;
  question: string;
  options: { label: string; isGood: boolean; explanation: string }[];
  selected: number | null;
}

const choices: Choice[] = [
  {
    id: "os",
    question: "Choose your base operating system",
    options: [
      { label: "Lightweight Open-Source OS", isGood: true, explanation: "Efficient, customizable, and runs well on any hardware!" },
      { label: "Heavy Proprietary OS", isGood: false, explanation: "Requires powerful hardware and limits your control." },
    ],
    selected: null,
  },
  {
    id: "communication",
    question: "Set up your communication system",
    options: [
      { label: "Open-Source Platforms", isGood: true, explanation: "Privacy-respecting and interoperable communication!" },
      { label: "Closed Proprietary Platforms", isGood: false, explanation: "Your data is collected and you're locked into one ecosystem." },
    ],
    selected: null,
  },
  {
    id: "storage",
    question: "Configure your data storage",
    options: [
      { label: "Hybrid Local + Self-Hosted Cloud", isGood: true, explanation: "You control your data while maintaining accessibility!" },
      { label: "Single Big Tech Cloud Only", isGood: false, explanation: "All your data controlled by one company." },
    ],
    selected: null,
  },
  {
    id: "devices",
    question: "Manage your hardware fleet",
    options: [
      { label: "Repair & Reuse Culture", isGood: true, explanation: "Sustainable, cost-effective, and reduces e-waste!" },
      { label: "Constant Buying New", isGood: false, explanation: "Wasteful and expensive approach." },
    ],
    selected: null,
  },
];

export const Mission5Build = ({ onComplete, onBack }: Mission5Props) => {
  const [buildChoices, setBuildChoices] = useState<Choice[]>(choices);
  const [currentStep, setCurrentStep] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const completedSteps = buildChoices.filter((c) => c.selected !== null).length;
  const goodChoices = buildChoices.filter((c) => c.selected !== null && c.options[c.selected!].isGood).length;
  const currentChoice = buildChoices[currentStep];

  const handleSelect = (optionIndex: number) => {
    if (showFeedback) return;

    setBuildChoices((prev) =>
      prev.map((c, i) => (i === currentStep ? { ...c, selected: optionIndex } : c))
    );
    setShowFeedback(true);

    setTimeout(() => {
      setShowFeedback(false);
      if (currentStep < buildChoices.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setCompleted(true);
      }
    }, 2500);
  };

  const selectedOption = currentChoice?.selected !== null ? currentChoice.options[currentChoice.selected!] : null;

  return (
    <div className="min-h-screen space-bg relative overflow-hidden">
      <StarField count={80} />

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
        <SpaceButton onClick={onBack} variant="secondary" size="sm">
          <X className="w-4 h-4 mr-2" /> Exit
        </SpaceButton>
        <div className="glass-card px-4 py-2 rounded-lg">
          <span className="text-muted-foreground">Building: </span>
          <span className="font-display text-primary">{completedSteps}/{buildChoices.length}</span>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-4xl w-full grid lg:grid-cols-2 gap-8 items-center">
          {/* Space Base Visualization */}
          <motion.div
            className="order-2 lg:order-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="relative">
              {/* Base platform */}
              <motion.div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full relative"
                style={{
                  background: "radial-gradient(circle, hsl(var(--secondary)) 0%, hsl(var(--card)) 100%)",
                  boxShadow: "0 0 60px hsl(var(--primary) / 0.2)",
                }}
              >
                {/* Central dome */}
                <motion.div
                  className={cn(
                    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full transition-all duration-500",
                    completedSteps > 0 ? "bg-primary/80" : "bg-muted"
                  )}
                  animate={completedSteps > 0 ? { boxShadow: ["0 0 20px hsl(var(--primary) / 0.5)", "0 0 40px hsl(var(--primary) / 0.8)", "0 0 20px hsl(var(--primary) / 0.5)"] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Module 1 - OS */}
                <motion.div
                  className={cn(
                    "absolute top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-500",
                    buildChoices[0].selected !== null
                      ? buildChoices[0].options[buildChoices[0].selected!].isGood
                        ? "bg-space-green/80"
                        : "bg-destructive/80"
                      : "bg-muted/50"
                  )}
                >
                  💿
                </motion.div>

                {/* Module 2 - Communication */}
                <motion.div
                  className={cn(
                    "absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-500",
                    buildChoices[1].selected !== null
                      ? buildChoices[1].options[buildChoices[1].selected!].isGood
                        ? "bg-space-green/80"
                        : "bg-destructive/80"
                      : "bg-muted/50"
                  )}
                >
                  📡
                </motion.div>

                {/* Module 3 - Storage */}
                <motion.div
                  className={cn(
                    "absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-500",
                    buildChoices[2].selected !== null
                      ? buildChoices[2].options[buildChoices[2].selected!].isGood
                        ? "bg-space-green/80"
                        : "bg-destructive/80"
                      : "bg-muted/50"
                  )}
                >
                  💾
                </motion.div>

                {/* Module 4 - Devices */}
                <motion.div
                  className={cn(
                    "absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-all duration-500",
                    buildChoices[3].selected !== null
                      ? buildChoices[3].options[buildChoices[3].selected!].isGood
                        ? "bg-space-green/80"
                        : "bg-destructive/80"
                      : "bg-muted/50"
                  )}
                >
                  🔧
                </motion.div>

                {/* Connecting lines */}
                {completedSteps > 0 && (
                  <svg className="absolute inset-0 w-full h-full">
                    <line
                      x1="50%" y1="50%" x2="50%" y2="15%"
                      className={cn(
                        "stroke-2 transition-all duration-500",
                        buildChoices[0].selected !== null ? "stroke-primary" : "stroke-muted"
                      )}
                    />
                    <line
                      x1="50%" y1="50%" x2="85%" y2="50%"
                      className={cn(
                        "stroke-2 transition-all duration-500",
                        buildChoices[1].selected !== null ? "stroke-primary" : "stroke-muted"
                      )}
                    />
                    <line
                      x1="50%" y1="50%" x2="50%" y2="85%"
                      className={cn(
                        "stroke-2 transition-all duration-500",
                        buildChoices[2].selected !== null ? "stroke-primary" : "stroke-muted"
                      )}
                    />
                    <line
                      x1="50%" y1="50%" x2="15%" y2="50%"
                      className={cn(
                        "stroke-2 transition-all duration-500",
                        buildChoices[3].selected !== null ? "stroke-primary" : "stroke-muted"
                      )}
                    />
                  </svg>
                )}
              </motion.div>

              {/* Base label */}
              <div className="text-center mt-4">
                <span className="font-display text-sm text-muted-foreground">Your Space Base</span>
              </div>
            </div>
          </motion.div>

          {/* Choice Panel */}
          <AnimatePresence mode="wait">
            {!completed && currentChoice && (
              <motion.div
                key={currentStep}
                className="order-1 lg:order-2 glass-card rounded-xl p-6"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
              >
                {/* Progress */}
                <div className="flex gap-2 mb-6">
                  {buildChoices.map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-2 flex-1 rounded-full transition-colors",
                        i < completedSteps
                          ? "bg-primary"
                          : i === currentStep
                          ? "bg-primary/50"
                          : "bg-muted"
                      )}
                    />
                  ))}
                </div>

                <h3 className="text-lg font-display font-bold mb-6">
                  {currentChoice.question}
                </h3>

                <div className="space-y-3">
                  {currentChoice.options.map((option, i) => (
                    <motion.button
                      key={i}
                      className={cn(
                        "w-full p-4 rounded-lg text-left transition-all border-2",
                        showFeedback && currentChoice.selected === i
                          ? option.isGood
                            ? "bg-space-green/20 border-space-green"
                            : "bg-destructive/20 border-destructive"
                          : "bg-secondary hover:bg-secondary/80 border-transparent hover:border-primary/50"
                      )}
                      onClick={() => handleSelect(i)}
                      disabled={showFeedback}
                      whileHover={!showFeedback ? { scale: 1.02 } : {}}
                      whileTap={!showFeedback ? { scale: 0.98 } : {}}
                    >
                      <div className="flex items-center gap-3">
                        <ChevronRight className="w-5 h-5 text-primary" />
                        <span className="font-medium">{option.label}</span>
                        {showFeedback && currentChoice.selected === i && (
                          <Check className={cn(
                            "w-5 h-5 ml-auto",
                            option.isGood ? "text-space-green" : "text-destructive"
                          )} />
                        )}
                      </div>
                    </motion.button>
                  ))}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {showFeedback && selectedOption && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "mt-4 p-4 rounded-lg",
                        selectedOption.isGood
                          ? "bg-space-green/10 border border-space-green/30"
                          : "bg-destructive/10 border border-destructive/30"
                      )}
                    >
                      <p className={cn(
                        "text-sm",
                        selectedOption.isGood ? "text-space-green" : "text-destructive"
                      )}>
                        {selectedOption.isGood ? "✓ Great choice!" : "✗ Not ideal, but let's continue!"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {selectedOption.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
              <div className="text-6xl mb-4">🛰️</div>
              <h2 className="text-2xl font-display font-bold mb-2 text-primary">
                Space Base Complete!
              </h2>
              <p className="text-lg font-display text-star-gold mb-4">
                {goodChoices}/{buildChoices.length} optimal choices
              </p>
              <p className="text-muted-foreground mb-6">
                {goodChoices === buildChoices.length
                  ? "Perfect! You now have all the tools to build a resilient digital future!"
                  : "You've learned valuable lessons about building digital resilience. Every choice matters!"}
              </p>
              <SpaceButton onClick={onComplete} variant="accent">
                Complete Your Journey →
              </SpaceButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
