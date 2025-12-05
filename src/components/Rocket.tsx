import { motion } from "framer-motion";

interface RocketProps {
  isLaunching: boolean;
  className?: string;
  isCrashing?: boolean;
}

export const Rocket = ({ isLaunching, className = "", isCrashing = false }: RocketProps) => {
  return (
    <motion.div
      className={`relative ${className}`}
      animate={
        isLaunching
          ? {
              y: [0, -20, -window.innerHeight],
              scale: [1, 1.1, 0.3],
              opacity: [1, 1, 0],
            }
          : { y: [0, -10, 0] }
      }
      transition={
        isLaunching
          ? { duration: 2, ease: "easeIn" }
          : { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }
    >
      {/* Rocket Body */}
      <svg
        viewBox="0 0 100 220"
        className="w-24 h-48 md:w-32 md:h-64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Rocket Nose Cone */}
        <path
          d="M50 0 L70 50 L30 50 Z"
          className="fill-foreground"
        />
        {/* Rocket Body */}
        <rect
          x="30"
          y="50"
          width="40"
          height="100"
          rx="2"
          className="fill-foreground"
        />
        {/* Window */}
        <circle
          cx="50"
          cy="85"
          r="12"
          className="fill-primary"
        />
        <circle
          cx="50"
          cy="85"
          r="8"
          className="fill-background"
        />
        {/* Fins */}
        <path
          d="M30 130 L10 160 L30 150 Z"
          className="fill-accent"
        />
        <path
          d="M70 130 L90 160 L70 150 Z"
          className="fill-accent"
        />
        {/* Bottom/Engine */}
        <path
          d="M30 150 L35 170 L65 170 L70 150 Z"
          className="fill-secondary"
        />
        {/* Flame - integrated into SVG */}
        <ellipse cx="50" cy="185" rx="12" ry="25" fill="url(#flameGradient1)" />
        <ellipse cx="50" cy="182" rx="8" ry="20" fill="url(#flameGradient2)" />
        <ellipse cx="50" cy="180" rx="5" ry="15" fill="url(#flameGradient3)" />
        
        {/* Gradient definitions */}
        <defs>
          <linearGradient id="flameGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="50%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="flameGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="60%" stopColor="#f97316" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <linearGradient id="flameGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#facc15" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>

      {/* Animated flame overlay for pulsing effect */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none"
        animate={
          isLaunching
            ? { scaleY: [1, 2, 3], opacity: [0.8, 1, 0] }
            : { scaleY: [0.9, 1.1, 0.9], opacity: [0.4, 0.7, 0.4] }
        }
        transition={{ duration: isLaunching ? 2 : 0.3, repeat: isLaunching ? 0 : Infinity }}
      >
        <div className="w-8 h-10 md:w-10 md:h-14 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/60 via-orange-600/40 to-transparent rounded-b-full blur-md" />
        </div>
      </motion.div>
    </motion.div>
  );
};

// Crashing rocket component that splits into two pieces
export const CrashingRocket = ({ onCrashComplete }: { onCrashComplete?: () => void }) => {
  return (
    <div className="relative">
      {/* Top piece - nose cone and upper body */}
      <motion.svg
        viewBox="0 0 100 100"
        className="w-16 h-24 md:w-20 md:h-28 absolute"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ x: 0, y: 0, rotate: 0 }}
        animate={{ 
          x: [-20, -80],
          y: [0, 300],
          rotate: [0, -120, -200]
        }}
        transition={{ duration: 1.2, ease: "easeIn" }}
      >
        <path d="M50 0 L70 50 L30 50 Z" className="fill-foreground" />
        <rect x="30" y="50" width="40" height="50" rx="2" className="fill-foreground" />
        <circle cx="50" cy="75" r="10" className="fill-primary" />
        <circle cx="50" cy="75" r="6" className="fill-background" />
      </motion.svg>

      {/* Bottom piece - lower body, fins and engine */}
      <motion.svg
        viewBox="0 0 100 120"
        className="w-16 h-28 md:w-20 md:h-32 absolute"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ x: 0, y: 60, rotate: 0 }}
        animate={{ 
          x: [20, 100],
          y: [60, 350],
          rotate: [0, 90, 180]
        }}
        transition={{ duration: 1.2, ease: "easeIn" }}
        onAnimationComplete={onCrashComplete}
      >
        <rect x="30" y="0" width="40" height="60" rx="2" className="fill-foreground" />
        <path d="M30 40 L10 70 L30 60 Z" className="fill-accent" />
        <path d="M70 40 L90 70 L70 60 Z" className="fill-accent" />
        <path d="M30 60 L35 80 L65 80 L70 60 Z" className="fill-secondary" />
        {/* Smoke/fire trail */}
        <ellipse cx="50" cy="95" rx="15" ry="20" fill="#f97316" opacity="0.6" />
      </motion.svg>

      {/* Debris particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-muted rounded-sm"
          initial={{ x: 0, y: 40, opacity: 1 }}
          animate={{
            x: (Math.random() - 0.5) * 200,
            y: [40, 250 + Math.random() * 100],
            rotate: Math.random() * 720,
            opacity: [1, 1, 0]
          }}
          transition={{ duration: 1 + Math.random() * 0.5, ease: "easeIn" }}
        />
      ))}
    </div>
  );
};
