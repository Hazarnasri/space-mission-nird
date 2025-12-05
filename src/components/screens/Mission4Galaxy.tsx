import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Mission4Props {
  onComplete: () => void;
  onBack: () => void;
}

interface Constellation {
  id: string;
  name: string;
  category: string;
  tools: { name: string; description: string }[];
  color: string;
  position: { x: number; y: number };
  visited: boolean;
}

const constellations: Constellation[] = [
  {
    id: "browsing",
    name: "Navigator Nebula",
    category: "Web Browsing",
    tools: [
      { name: "Firefox", description: "Privacy-focused browser with strong customization options" },
      { name: "Brave", description: "Built-in ad blocking and privacy features" },
    ],
    color: "hsl(var(--space-orange))",
    position: { x: 20, y: 25 },
    visited: false,
  },
  {
    id: "office",
    name: "Writer's Ring",
    category: "Office & Documents",
    tools: [
      { name: "LibreOffice", description: "Complete office suite compatible with all formats" },
      { name: "OnlyOffice", description: "Modern interface with great collaboration features" },
    ],
    color: "hsl(var(--primary))",
    position: { x: 75, y: 20 },
    visited: false,
  },
  {
    id: "creative",
    name: "Artist Cluster",
    category: "Creative Tools",
    tools: [
      { name: "GIMP", description: "Powerful image editing, free Photoshop alternative" },
      { name: "Krita", description: "Digital painting and illustration" },
      { name: "Inkscape", description: "Vector graphics editor" },
    ],
    color: "hsl(var(--space-pink))",
    position: { x: 50, y: 45 },
    visited: false,
  },
  {
    id: "media",
    name: "Media Moon",
    category: "Media Players",
    tools: [
      { name: "VLC", description: "Plays virtually any media format" },
      { name: "Audacity", description: "Audio editing and recording" },
    ],
    color: "hsl(var(--star-gold))",
    position: { x: 25, y: 65 },
    visited: false,
  },
  {
    id: "communication",
    name: "Signal Station",
    category: "Communication",
    tools: [
      { name: "Jitsi", description: "Secure video conferencing" },
      { name: "Element", description: "Decentralized messaging with Matrix" },
      { name: "Thunderbird", description: "Feature-rich email client" },
    ],
    color: "hsl(var(--space-green))",
    position: { x: 70, y: 60 },
    visited: false,
  },
  {
    id: "os",
    name: "System Star",
    category: "Operating Systems",
    tools: [
      { name: "Linux Mint", description: "User-friendly, great for beginners" },
      { name: "Ubuntu", description: "Popular with excellent community support" },
      { name: "Debian", description: "Rock-solid stability for servers" },
    ],
    color: "hsl(var(--space-purple))",
    position: { x: 45, y: 80 },
    visited: false,
  },
];

export const Mission4Galaxy = ({ onComplete, onBack }: Mission4Props) => {
  const [stars, setStars] = useState<Constellation[]>(constellations);
  const [selectedStar, setSelectedStar] = useState<Constellation | null>(null);
  const [completed, setCompleted] = useState(false);

  const visitedCount = stars.filter((s) => s.visited).length;

  const handleVisit = (id: string) => {
    const star = stars.find((s) => s.id === id);
    if (!star) return;

    setSelectedStar(star);

    setStars((prev) =>
      prev.map((s) => (s.id === id ? { ...s, visited: true } : s))
    );
  };

  const handleClose = () => {
    setSelectedStar(null);
    if (visitedCount + 1 === stars.length || stars.filter((s) => s.visited).length === stars.length) {
      setTimeout(() => setCompleted(true), 500);
    }
  };

  return (
    <div className="min-h-screen space-bg relative overflow-hidden">
      <StarField count={120} />

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex justify-between items-center">
        <SpaceButton onClick={onBack} variant="secondary" size="sm">
          <X className="w-4 h-4 mr-2" /> Exit
        </SpaceButton>
        <div className="glass-card px-4 py-2 rounded-lg">
          <span className="text-muted-foreground">Explored: </span>
          <span className="font-display text-primary">{visitedCount}/{stars.length}</span>
        </div>
      </div>

      {/* Title */}
      <motion.div
        className="absolute top-20 left-0 right-0 text-center z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-2xl md:text-3xl font-display font-bold glow-text">
          Galaxy of Free Software
        </h2>
        <p className="text-muted-foreground mt-2">Click on constellations to explore open-source alternatives</p>
      </motion.div>

      {/* Galaxy Map */}
      <div className="absolute inset-0 mt-32">
        {stars.map((star, index) => (
          <motion.div
            key={star.id}
            className="absolute cursor-pointer group"
            style={{ left: `${star.position.x}%`, top: `${star.position.y}%` }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleVisit(star.id)}
          >
            {/* Constellation glow */}
            <motion.div
              className="absolute -inset-8 rounded-full opacity-30"
              style={{ background: `radial-gradient(circle, ${star.color} 0%, transparent 70%)` }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
            />

            {/* Main star */}
            <motion.div
              className={cn(
                "w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center relative",
                star.visited ? "ring-2 ring-space-green" : "group-hover:ring-2 group-hover:ring-primary"
              )}
              style={{ background: `radial-gradient(circle, ${star.color} 0%, ${star.color}40 100%)` }}
              whileHover={{ scale: 1.1 }}
            >
              <span className="text-2xl">{star.visited ? "✓" : "✦"}</span>
              {/* Orbiting dots */}
              {!star.visited && (
                <>
                  <motion.div
                    className="absolute w-2 h-2 rounded-full bg-foreground/50"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "40px 0px" }}
                  />
                  <motion.div
                    className="absolute w-1.5 h-1.5 rounded-full bg-foreground/30"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    style={{ transformOrigin: "30px 0px" }}
                  />
                </>
              )}
            </motion.div>

            {/* Label */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
              <span className="text-xs font-display text-foreground/80">{star.name}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedStar && !completed && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-30 bg-background/50 backdrop-blur-sm p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              className="glass-card rounded-xl p-6 max-w-md w-full"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                style={{ background: selectedStar.color }}
              >
                <span className="text-2xl">✦</span>
              </div>
              <h3 className="text-xl font-display font-bold text-center mb-1">
                {selectedStar.name}
              </h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                {selectedStar.category}
              </p>

              <div className="space-y-3 mb-6">
                {selectedStar.tools.map((tool, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-secondary/50 border border-border"
                  >
                    <div className="font-semibold text-foreground flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      {tool.name}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 ml-6">
                      {tool.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted-foreground text-center mb-4">
                Open-source tools give you freedom, privacy, and control over your digital life.
              </p>

              <div className="text-center">
                <SpaceButton onClick={handleClose} variant="primary" size="sm">
                  Continue Exploring
                </SpaceButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              <div className="text-6xl mb-4">✨</div>
              <h2 className="text-2xl font-display font-bold mb-4 text-primary">
                Galaxy Explored!
              </h2>
              <p className="text-muted-foreground mb-6">
                You've discovered the galaxy of free and open-source software! These tools provide independence, privacy, and sustainability for your digital journey.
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
