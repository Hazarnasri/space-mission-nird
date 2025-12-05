import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { CrashingRocket } from "../Rocket";
import { X, Check, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Mission2Props {
  onComplete: () => void;
  onBack: () => void;
}

interface Question {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const questions: Question[] = [
  {
    question: "Which solution helps reduce dependence on Big Tech?",
    options: ["Using only one cloud provider", "Installing open-source alternatives", "Buying newest devices yearly", "Sharing passwords across platforms"],
    correct: 1,
    explanation: "Open-source software gives you control, transparency, and freedom from vendor lock-in.",
  },
  {
    question: "How can schools effectively reuse old devices?",
    options: ["Throw them away immediately", "Install lightweight Linux operating systems", "Use them as paperweights", "Store them indefinitely"],
    correct: 1,
    explanation: "Lightweight Linux distros can breathe new life into older hardware, extending device lifespan significantly.",
  },
  {
    question: "Which practice reduces digital pollution?",
    options: ["Streaming 4K videos continuously", "Keeping all emails forever with attachments", "Regularly cleaning digital storage", "Mining cryptocurrency on spare devices"],
    correct: 2,
    explanation: "Digital hygiene reduces energy consumption in data centers and extends device storage life.",
  },
  {
    question: "What is digital sovereignty?",
    options: ["Using only government-approved software", "Having control over your own data and digital tools", "Blocking all foreign websites", "Paying taxes on digital purchases"],
    correct: 1,
    explanation: "Digital sovereignty means having autonomy and control over your digital infrastructure and data.",
  },
  {
    question: "Which format promotes long-term accessibility?",
    options: ["Proprietary formats like .docx", "Open formats like .odt or .pdf", "Encrypted binary formats", "Cloud-only formats"],
    correct: 1,
    explanation: "Open formats ensure documents remain accessible regardless of which software you use in the future.",
  },
];

// Create crash/explosion sound
const createCrashSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // Metal crash sound
  const bufferSize = audioContext.sampleRate * 1.5;
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    const t = i / audioContext.sampleRate;
    const decay = Math.exp(-t * 3);
    // Metal clang + explosion
    data[i] = (
      Math.sin(200 * Math.PI * t) * 0.3 +
      Math.sin(150 * Math.PI * t) * 0.2 +
      (Math.random() * 2 - 1) * 0.5
    ) * decay;
  }
  
  const noise = audioContext.createBufferSource();
  noise.buffer = buffer;
  
  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3000, audioContext.currentTime);
  filter.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 1.5);
  
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.8, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1.5);
  
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  
  noise.start();
  noise.stop(audioContext.currentTime + 1.5);
};

// Speak "Mission Failed" using Web Speech API
const speakMissionFailed = () => {
  if ('speechSynthesis' in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance("Mission Failed");
    utterance.rate = 0.8;
    utterance.pitch = 0.5;
    utterance.volume = 1;
    
    // Try to get a deep/robotic voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => 
      v.name.toLowerCase().includes('male') || 
      v.name.toLowerCase().includes('daniel') ||
      v.name.toLowerCase().includes('alex')
    );
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }
    
    window.speechSynthesis.speak(utterance);
  }
};

export const Mission2Quiz = ({ onComplete, onBack }: Mission2Props) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [isCrashing, setIsCrashing] = useState(false);
  const [showBlackScreen, setShowBlackScreen] = useState(false);
  const [showMissionFailed, setShowMissionFailed] = useState(false);

  // Load voices on mount
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  const handleAnswer = (index: number) => {
    if (showResult || isCrashing) return;
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === question.correct) {
      setCorrectAnswers((prev) => prev + 1);
    } else {
      // Trigger crash sequence for wrong answer
      triggerCrashSequence();
    }
  };

  const triggerCrashSequence = () => {
    setIsCrashing(true);
    
    // Play crash sound
    try {
      createCrashSound();
    } catch (e) {
      console.log("Audio not supported");
    }
    
    // After rocket crash animation, show black screen
    setTimeout(() => {
      setShowBlackScreen(true);
    }, 1500);
    
    // Show "fake crash" effect for a few seconds
    setTimeout(() => {
      setShowMissionFailed(true);
      // Speak "Mission Failed"
      try {
        speakMissionFailed();
      } catch (e) {
        console.log("Speech not supported");
      }
    }, 3500);
    
    // Reset and restart mission
    setTimeout(() => {
      setShowBlackScreen(false);
      setShowMissionFailed(false);
      setIsCrashing(false);
      setCurrentQuestion(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setCorrectAnswers(0);
    }, 5500);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(true);
    }
  };

  // Black screen overlay (fake crash)
  if (showBlackScreen) {
    return (
      <motion.div 
        className="fixed inset-0 bg-black z-[9999] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
      >
        <AnimatePresence>
          {showMissionFailed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                className="text-6xl md:text-8xl font-display font-bold text-destructive mb-4"
                animate={{ 
                  textShadow: [
                    "0 0 20px hsl(var(--destructive))",
                    "0 0 60px hsl(var(--destructive))",
                    "0 0 20px hsl(var(--destructive))"
                  ]
                }}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                MISSION FAILED
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-muted-foreground text-xl"
              >
                Restarting mission...
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen space-bg relative overflow-hidden">
      <StarField count={80} />

      {/* Crashing Rocket - splits into 2 pieces */}
      <AnimatePresence>
        {isCrashing && !showBlackScreen && (
          <motion.div
            className="fixed inset-0 z-50 pointer-events-none"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2">
              <CrashingRocket />
            </div>
            
            {/* Explosion effect at the end */}
            <motion.div
              className="absolute bottom-20 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0, 2, 3, 4] }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <div className="w-40 h-40 bg-gradient-radial from-yellow-500 via-orange-600 to-red-700 rounded-full blur-2xl" />
            </motion.div>
            <motion.div
              className="absolute bottom-24 left-1/2 -translate-x-1/2"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 2] }}
              transition={{ delay: 1.1, duration: 0.4 }}
            >
              <div className="w-24 h-24 bg-gradient-radial from-white via-yellow-400 to-transparent rounded-full blur-xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Planet Background */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
        <SpaceButton onClick={onBack} variant="secondary" size="sm">
          <X className="w-4 h-4 mr-2" /> Exit
        </SpaceButton>
        <div className="glass-card px-4 py-2 rounded-lg">
          <span className="text-muted-foreground">Question </span>
          <span className="font-display text-primary">{currentQuestion + 1}/{questions.length}</span>
        </div>
      </div>

      {/* Quiz Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.div
              key={currentQuestion}
              className="glass-card rounded-xl p-6 md:p-8 max-w-2xl w-full"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: isCrashing ? 0.3 : 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              {/* Question */}
              <div className="mb-8">
                <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center mx-auto mb-6 text-3xl">
                  🪐
                </div>
                <h2 className="text-xl md:text-2xl font-display font-bold text-center">
                  {question.question}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {question.options.map((option, index) => (
                  <motion.button
                    key={index}
                    className={cn(
                      "w-full p-4 rounded-lg text-left transition-all border-2",
                      showResult
                        ? index === question.correct
                          ? "bg-space-green/20 border-space-green text-foreground"
                          : index === selectedAnswer
                          ? "bg-destructive/20 border-destructive text-foreground"
                          : "bg-secondary/50 border-transparent text-muted-foreground"
                        : "bg-secondary hover:bg-secondary/80 border-transparent hover:border-primary/50 text-foreground"
                    )}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult || isCrashing}
                    whileHover={!showResult && !isCrashing ? { scale: 1.02 } : {}}
                    whileTap={!showResult && !isCrashing ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-background/50 flex items-center justify-center font-display text-sm">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                      {showResult && index === question.correct && (
                        <Check className="w-5 h-5 ml-auto text-space-green" />
                      )}
                      {showResult && index === selectedAnswer && index !== question.correct && (
                        <XCircle className="w-5 h-5 ml-auto text-destructive" />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Result - only show for correct answers */}
              <AnimatePresence>
                {showResult && isCorrect && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-lg mb-6 bg-space-green/10 border border-space-green/30"
                  >
                    <p className="font-semibold mb-2 text-space-green">
                      ✓ Correct!
                    </p>
                    <p className="text-sm text-muted-foreground">{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next Button - only show for correct answers */}
              {showResult && isCorrect && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <SpaceButton onClick={handleNext} variant="primary">
                    {currentQuestion < questions.length - 1 ? "Next Question →" : "See Results"}
                  </SpaceButton>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              className="glass-card rounded-xl p-8 max-w-lg text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-6xl mb-4">🏅</div>
              <h2 className="text-2xl font-display font-bold mb-2 text-primary">
                Quiz Complete!
              </h2>
              <p className="text-3xl font-display font-bold text-star-gold mb-4">
                {correctAnswers}/{questions.length}
              </p>
              <p className="text-muted-foreground mb-6">
                {correctAnswers >= 4
                  ? "Excellent! You've earned the Digital Resilience Cadet Badge!"
                  : correctAnswers >= 2
                  ? "Good effort! Keep learning about digital independence."
                  : "Keep exploring! There's more to learn about digital resilience."}
              </p>
              <SpaceButton onClick={onComplete} variant="accent">
                Continue Journey →
              </SpaceButton>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
