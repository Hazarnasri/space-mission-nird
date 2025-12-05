import { motion } from "framer-motion";
import { StarField } from "../StarField";
import { SpaceButton } from "../SpaceButton";
import { Download, RotateCcw } from "lucide-react";

interface CompleteScreenProps {
  score: number;
  badges: string[];
  onRestart: () => void;
}

export const CompleteScreen = ({ score, badges, onRestart }: CompleteScreenProps) => {
  const handleDownloadCertificate = () => {
    // Create a simple text certificate
    const certificateContent = `
╔══════════════════════════════════════════════════════════════╗
║                                                              ║
║                    CERTIFICATE OF COMPLETION                 ║
║                                                              ║
║                      NIRD SPACE MISSION                      ║
║                                                              ║
║     This certifies that the bearer has successfully          ║
║     completed all missions in the NIRD Space Mission         ║
║     educational program.                                     ║
║                                                              ║
║     Topics Mastered:                                         ║
║     • Digital Resilience & Independence                      ║
║     • Open-Source Software Alternatives                      ║
║     • Device Repair & Reuse                                  ║
║     • Digital Sobriety & Sustainability                      ║
║     • Building Resilient Digital Infrastructure              ║
║                                                              ║
║     Final Score: ${score} points                                    ║
║     Badges Earned: ${badges.length}                                        ║
║                                                              ║
║     Date: ${new Date().toLocaleDateString()}                                      ║
║                                                              ║
║     "Building a sustainable, resilient digital future"       ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
    `;

    const blob = new Blob([certificateContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "NIRD_Space_Mission_Certificate.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen space-bg relative overflow-hidden flex items-center justify-center">
      <StarField count={200} />

      {/* Glowing space base */}
      <motion.div
        className="absolute w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(var(--space-green) / 0.2) 0%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10 text-center px-4">
        {/* Celebration animation */}
        <motion.div
          className="mb-8"
          initial={{ scale: 0 }}
          animate={{ scale: 1, rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="text-8xl md:text-9xl">🎉</div>
        </motion.div>

        <motion.h1
          className="text-4xl md:text-6xl font-display font-black mb-4 glow-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-gradient">Mission Complete!</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          You explored digital independence and learned how to build a sustainable, resilient digital world.
        </motion.p>

        {/* Stats */}
        <motion.div
          className="flex justify-center gap-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="text-4xl font-display font-bold text-primary mb-2">{score}</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wider">Final Score</div>
          </div>
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="text-4xl font-display font-bold text-star-gold mb-2">{badges.length}</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wider">Badges Earned</div>
          </div>
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="text-4xl font-display font-bold text-space-green mb-2">5/5</div>
            <div className="text-sm text-muted-foreground uppercase tracking-wider">Missions</div>
          </div>
        </motion.div>

        {/* Badges */}
        {badges.length > 0 && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="font-display text-lg mb-4 text-muted-foreground">Your Badges</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {badges.map((badge, index) => (
                <motion.div
                  key={index}
                  className="px-4 py-2 rounded-full bg-star-gold/20 border border-star-gold/50 text-star-gold font-semibold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.1 }}
                >
                  🏅 {badge}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Key Learnings */}
        <motion.div
          className="glass-card rounded-xl p-6 mb-8 max-w-2xl mx-auto text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
        >
          <h3 className="font-display font-bold text-center mb-4">Key Learnings</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-space-green">✓</span>
              Big Tech dependence creates lock-in, privacy risks, and sustainability issues
            </li>
            <li className="flex items-start gap-2">
              <span className="text-space-green">✓</span>
              Open-source tools provide freedom, transparency, and control
            </li>
            <li className="flex items-start gap-2">
              <span className="text-space-green">✓</span>
              Repairing and reusing devices reduces e-waste and saves resources
            </li>
            <li className="flex items-start gap-2">
              <span className="text-space-green">✓</span>
              Digital sobriety means making conscious, sustainable tech choices
            </li>
            <li className="flex items-start gap-2">
              <span className="text-space-green">✓</span>
              Building digital resilience starts with small, intentional decisions
            </li>
          </ul>
        </motion.div>

        {/* Actions */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <SpaceButton onClick={handleDownloadCertificate} variant="accent" size="lg">
            <Download className="w-5 h-5 mr-2" />
            Download Certificate
          </SpaceButton>
          <SpaceButton onClick={onRestart} variant="secondary" size="lg">
            <RotateCcw className="w-5 h-5 mr-2" />
            Play Again
          </SpaceButton>
        </motion.div>

        {/* Footer message */}
        <motion.p
          className="mt-12 text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Share your journey and inspire others to build a resilient digital future! 🚀
        </motion.p>
      </div>
    </div>
  );
};
