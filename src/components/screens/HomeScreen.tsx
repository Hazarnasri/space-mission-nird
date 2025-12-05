import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { Rocket } from "../Rocket";
import { SpaceButton } from "../SpaceButton";

interface HomeScreenProps {
  onLaunch: () => void;
}

export const HomeScreen = ({ onLaunch }: HomeScreenProps) => {
  const [isLaunching, setIsLaunching] = useState(false);

  const handleLaunch = () => {
    setIsLaunching(true);
    setTimeout(() => {
      onLaunch();
    }, 2000);
  };

  return (
    <div className="min-h-screen space-bg relative overflow-hidden flex flex-col items-center justify-center">
      <StarField count={150} />

      {/* Launch Pad */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-secondary to-transparent" />
      
      {/* Platform */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="w-40 h-4 bg-muted rounded-t-lg" />
        <div className="w-48 h-2 bg-border rounded-b-lg -mt-px mx-auto" style={{ width: "120%" }} />
      </motion.div>

      {/* Rocket */}
      <motion.div
        className="absolute bottom-32 left-1/2 -translate-x-1/2"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <Rocket isLaunching={isLaunching} />
      </motion.div>

      {/* Title */}
      <AnimatePresence>
        {!isLaunching && (
          <motion.div
            className="relative z-10 text-center px-4"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ marginBottom: "300px" }}
          >
            <motion.div
              className="mb-4"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
            >
              <span className="text-sm md:text-base font-display uppercase tracking-[0.3em] text-primary">
                Welcome to
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-black mb-4 glow-text">
              <span className="text-gradient">NIRD</span>
              <br />
              <span className="text-foreground">Space Mission</span>
            </h1>

            <motion.p
              className="text-lg md:text-xl text-muted-foreground max-w-md mx-auto mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Explore the galaxy of digital independence and build a sustainable future
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <SpaceButton onClick={handleLaunch} variant="accent" size="lg">
                🚀 Start Mission
              </SpaceButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launch Smoke */}
      <AnimatePresence>
        {isLaunching && (
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-64"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="w-full h-full bg-gradient-radial from-muted/50 via-muted/30 to-transparent rounded-full blur-3xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
