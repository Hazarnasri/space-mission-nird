import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { X, Target } from "lucide-react";
import asteroid1 from "@/assets/asteroid1.png";
import asteroid2 from "@/assets/asteroid2.png";

interface Mission1Props {
  onComplete: () => void;
  onBack: () => void;
}

interface Asteroid {
  id: number;
  x: number;
  y: number;
  label: string;
  message: string;
  destroyed: boolean;
  image: string;
  visible: boolean;
}

interface FireParticle {
  id: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

const asteroidData = [
  { label: "Closed Ecosystems", message: "Proprietary systems lock you into one vendor, limiting your choices and control over your own data." },
  { label: "Planned Obsolescence", message: "Devices designed to become outdated force unnecessary purchases and create e-waste." },
  { label: "Data Collection", message: "Big Tech companies often collect and monetize your personal data without transparent consent." },
  { label: "Locked Platforms", message: "Walled gardens prevent interoperability and trap users in specific ecosystems." },
  { label: "Heavy Systems", message: "Bloated software requires powerful hardware, making older devices seem obsolete." },
  { label: "Vendor Lock-in", message: "Proprietary formats make it difficult to switch providers or export your data." },
];

// Create destruction explosion sound
const createDestructionSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // Explosion noise
  const bufferSize = audioContext.sampleRate * 0.8;
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    const decay = Math.pow(1 - i / bufferSize, 2);
    data[i] = (Math.random() * 2 - 1) * decay;
  }
  
  const noise = audioContext.createBufferSource();
  noise.buffer = buffer;
  
  // Low-pass filter for deep rumble
  const filter = audioContext.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2000, audioContext.currentTime);
  filter.frequency.exponentialRampToValueAtTime(50, audioContext.currentTime + 0.8);
  
  // Add distortion for crunch
  const distortion = audioContext.createWaveShaper();
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) {
    const x = (i - 128) / 128;
    curve[i] = Math.tanh(x * 3);
  }
  distortion.curve = curve;
  
  // Gain envelope
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(1, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
  
  noise.connect(distortion);
  distortion.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);
  
  noise.start();
  noise.stop(audioContext.currentTime + 0.8);
};

// Create laser/fire sound
const createLaserSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  const oscillator = audioContext.createOscillator();
  oscillator.type = "sawtooth";
  oscillator.frequency.setValueAtTime(1500, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.15);
  
  const gain = audioContext.createGain();
  gain.gain.setValueAtTime(0.3, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
  
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.15);
};

export const Mission1Asteroid = ({ onComplete, onBack }: Mission1Props) => {
  const [asteroids, setAsteroids] = useState<Asteroid[]>([]);
  const [currentMessage, setCurrentMessage] = useState<string | null>(null);
  const [showMessage, setShowMessage] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [shipPosition, setShipPosition] = useState({ x: 50, y: 80 });
  const [explodingAsteroid, setExplodingAsteroid] = useState<number | null>(null);
  const [fireParticles, setFireParticles] = useState<FireParticle[]>([]);
  const [warpSpeed, setWarpSpeed] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const images = [asteroid1, asteroid2];
    const newAsteroids: Asteroid[] = asteroidData.map((data, i) => ({
      id: i,
      x: 15 + (i % 3) * 30 + Math.random() * 10,
      y: 15 + Math.floor(i / 3) * 25 + Math.random() * 10,
      label: data.label,
      message: data.message,
      destroyed: false,
      image: images[i % 2],
      visible: false,
    }));
    setAsteroids(newAsteroids);
    
    // Start time-traveling sequence - asteroids appear one by one
    setWarpSpeed(1);
    
    newAsteroids.forEach((_, index) => {
      setTimeout(() => {
        setAsteroids(prev => prev.map((a, i) => 
          i === index ? { ...a, visible: true } : a
        ));
        setVisibleCount(index + 1);
      }, 1000 + index * 800);
    });
    
    // Slow down warp after all asteroids appear
    setTimeout(() => {
      setWarpSpeed(0);
    }, 1000 + asteroidData.length * 800 + 500);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setShipPosition({ x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) });
  }, []);

  const shootAsteroid = (asteroidId: number, e: React.MouseEvent) => {
    const asteroid = asteroids.find((a) => a.id === asteroidId);
    if (!asteroid || asteroid.destroyed || !asteroid.visible) return;

    // Play laser sound
    try {
      createLaserSound();
    } catch (err) {
      console.log("Audio not supported");
    }

    // Create fire particles from cursor to asteroid
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const targetX = asteroid.x;
    const targetY = asteroid.y;
    
    const newParticles: FireParticle[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: shipPosition.x,
      y: shipPosition.y,
      targetX,
      targetY,
    }));
    
    setFireParticles(prev => [...prev, ...newParticles]);
    
    // Remove fire particles after animation
    setTimeout(() => {
      setFireParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 300);

    // Delay explosion for fire to reach target
    setTimeout(() => {
      // Play destruction sound
      try {
        createDestructionSound();
      } catch (err) {
        console.log("Audio not supported");
      }

      setExplodingAsteroid(asteroidId);

      setTimeout(() => {
        setAsteroids((prev) =>
          prev.map((a) => (a.id === asteroidId ? { ...a, destroyed: true } : a))
        );
        setExplodingAsteroid(null);
        setCurrentMessage(asteroid.message);
        setShowMessage(true);

        setTimeout(() => {
          setShowMessage(false);
          const remaining = asteroids.filter((a) => !a.destroyed && a.id !== asteroidId);
          if (remaining.length === 0) {
            setCompleted(true);
          }
        }, 3000);
      }, 500);
    }, 200);
  };

  const destroyedCount = asteroids.filter((a) => a.destroyed).length;

  return (
    <div
      className="min-h-screen space-bg relative overflow-hidden cursor-crosshair"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Star Field with warp effect */}
      <div className="absolute inset-0">
        <StarField count={100} />
        
        {/* Warp speed lines */}
        <AnimatePresence>
          {warpSpeed > 0 && (
            <>
              {Array.from({ length: 50 }).map((_, i) => (
                <motion.div
                  key={`warp-${i}`}
                  className="absolute bg-gradient-to-b from-transparent via-white to-transparent"
                  style={{
                    left: `${Math.random() * 100}%`,
                    width: "2px",
                    height: "0px",
                  }}
                  initial={{ top: "-10%", height: "0px", opacity: 0 }}
                  animate={{ 
                    top: "110%", 
                    height: "100px",
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: Math.random() * 0.5,
                    ease: "linear"
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
        
        {/* Space nebula moving background */}
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse at 30% 20%, hsl(280 70% 50% / 0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, hsl(200 70% 50% / 0.3) 0%, transparent 50%)"
          }}
          animate={{
            backgroundPosition: warpSpeed > 0 ? ["0% 0%", "100% 100%"] : "0% 0%"
          }}
          transition={{
            duration: 2,
            repeat: warpSpeed > 0 ? Infinity : 0,
            ease: "linear"
          }}
        />
      </div>

      {/* Fire particles */}
      {fireParticles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-4 h-4 pointer-events-none z-30"
          style={{ left: `${particle.x}%`, top: `${particle.y}%` }}
          initial={{ scale: 1, opacity: 1 }}
          animate={{
            left: `${particle.targetX}%`,
            top: `${particle.targetY}%`,
            scale: [1, 1.5, 0.5],
            opacity: [1, 1, 0]
          }}
          transition={{ duration: 0.2, ease: "linear" }}
        >
          <div className="w-full h-full rounded-full bg-gradient-radial from-yellow-300 via-orange-500 to-red-600 blur-sm" />
        </motion.div>
      ))}

      {/* Crosshair cursor with fire effect */}
      <motion.div
        className="absolute w-12 h-12 z-20 pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${shipPosition.x}%`, top: `${shipPosition.y}%` }}
      >
        <svg viewBox="0 0 48 48" className="w-full h-full">
          {/* Outer ring */}
          <circle cx="24" cy="24" r="18" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" opacity="0.5" />
          {/* Inner crosshair */}
          <line x1="24" y1="6" x2="24" y2="16" stroke="hsl(var(--accent))" strokeWidth="2" />
          <line x1="24" y1="32" x2="24" y2="42" stroke="hsl(var(--accent))" strokeWidth="2" />
          <line x1="6" y1="24" x2="16" y2="24" stroke="hsl(var(--accent))" strokeWidth="2" />
          <line x1="32" y1="24" x2="42" y2="24" stroke="hsl(var(--accent))" strokeWidth="2" />
          {/* Center dot */}
          <circle cx="24" cy="24" r="3" fill="hsl(var(--destructive))" />
        </svg>
        {/* Fire glow around cursor */}
        <div className="absolute inset-0 rounded-full bg-orange-500/20 blur-xl animate-pulse" />
      </motion.div>

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
        <SpaceButton onClick={onBack} variant="secondary" size="sm">
          <X className="w-4 h-4 mr-2" /> Exit
        </SpaceButton>
        <div className="glass-card px-4 py-2 rounded-lg">
          <span className="font-display text-primary">{destroyedCount}/{asteroids.length}</span>
          <span className="text-muted-foreground ml-2">Asteroids Destroyed</span>
        </div>
      </div>

      {/* Time travel message */}
      <AnimatePresence>
        {warpSpeed > 0 && (
          <motion.div
            className="absolute top-20 left-1/2 -translate-x-1/2 z-30 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <p className="text-primary font-display text-xl animate-pulse">
              ⚡ ENTERING ASTEROID BELT ⚡
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Asteroids incoming: {visibleCount}/{asteroids.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      {!completed && destroyedCount === 0 && warpSpeed === 0 && (
        <motion.div
          className="absolute top-20 left-1/2 -translate-x-1/2 z-10 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-muted-foreground text-sm">
            <Target className="inline w-4 h-4 mr-1" />
            Click on asteroids to destroy Big Tech dependencies!
          </p>
        </motion.div>
      )}

      {/* Asteroids */}
      <div className="absolute inset-0">
        {asteroids.map((asteroid) => (
          <AnimatePresence key={asteroid.id}>
            {!asteroid.destroyed && asteroid.visible ? (
              <motion.div
                className="absolute cursor-pointer group"
                style={{ left: `${asteroid.x}%`, top: `${asteroid.y}%` }}
                initial={{ scale: 0, rotate: -180, opacity: 0 }}
                animate={{
                  scale: explodingAsteroid === asteroid.id ? [1, 1.3, 0] : 1,
                  rotate: explodingAsteroid === asteroid.id ? [0, 45, 90] : 0,
                  y: explodingAsteroid === asteroid.id ? 0 : [0, -10, 0],
                  opacity: explodingAsteroid === asteroid.id ? [1, 1, 0] : 1,
                }}
                transition={{
                  y: { duration: 3 + Math.random() * 2, repeat: Infinity },
                  scale: explodingAsteroid === asteroid.id ? { duration: 0.5 } : { duration: 0.5 },
                  opacity: { duration: 0.5 },
                  rotate: { duration: 0.5 }
                }}
                onClick={(e) => shootAsteroid(asteroid.id, e)}
                whileHover={explodingAsteroid !== asteroid.id ? { scale: 1.1 } : {}}
              >
                <div className="relative flex flex-col items-center">
                  {/* Asteroid Image */}
                  <div className="relative w-24 h-24 md:w-28 md:h-28">
                    <img 
                      src={asteroid.image} 
                      alt={asteroid.label}
                      className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(139,92,246,0.5)] group-hover:drop-shadow-[0_0_25px_rgba(239,68,68,0.7)] transition-all"
                    />
                    {/* Explosion effect */}
                    {explodingAsteroid === asteroid.id && (
                      <>
                        {[...Array(16)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute rounded-full"
                            style={{
                              left: "50%",
                              top: "50%",
                              width: Math.random() * 12 + 4,
                              height: Math.random() * 12 + 4,
                              background: `linear-gradient(to right, ${
                                i % 3 === 0 ? '#ff6b35' : i % 3 === 1 ? '#ffd700' : '#ff4444'
                              }, ${
                                i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#ff6b35' : '#ff8800'
                              })`
                            }}
                            initial={{ x: "-50%", y: "-50%", scale: 1 }}
                            animate={{
                              x: `${Math.cos((i * 22.5 * Math.PI) / 180) * 120}px`,
                              y: `${Math.sin((i * 22.5 * Math.PI) / 180) * 120}px`,
                              scale: 0,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                          />
                        ))}
                        {/* Central explosion flash */}
                        <motion.div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background: "radial-gradient(circle, #fff 0%, #ffd700 30%, #ff6b35 60%, transparent 100%)"
                          }}
                          initial={{ scale: 0.5, opacity: 1 }}
                          animate={{ scale: 3, opacity: 0 }}
                          transition={{ duration: 0.5 }}
                        />
                        {/* Smoke rings */}
                        <motion.div
                          className="absolute inset-0 rounded-full border-4 border-orange-400/50"
                          initial={{ scale: 0.5, opacity: 1 }}
                          animate={{ scale: 4, opacity: 0 }}
                          transition={{ duration: 0.8 }}
                        />
                      </>
                    )}
                  </div>
                  {/* Label */}
                  <span className="mt-2 text-xs md:text-sm font-semibold text-foreground bg-background/60 backdrop-blur-sm px-3 py-1 rounded-full border border-border/50">
                    {asteroid.label}
                  </span>
                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-full bg-destructive/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        ))}
      </div>

      {/* Message Popup */}
      <AnimatePresence>
        {showMessage && currentMessage && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-30 bg-background/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-card rounded-xl p-6 max-w-md mx-4 text-center"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: -50 }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-4">
                💥
              </div>
              <p className="text-foreground">{currentMessage}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Screen */}
      <AnimatePresence>
        {completed && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-30 bg-background/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="glass-card rounded-xl p-8 max-w-lg mx-4 text-center"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
            >
              <div className="text-6xl mb-4">🎯</div>
              <h2 className="text-2xl font-display font-bold mb-4 text-primary">
                Mission Complete!
              </h2>
              <p className="text-muted-foreground mb-6">
                You've identified the dangers of Big Tech dependence. Understanding these problems is the first step toward digital independence!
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
