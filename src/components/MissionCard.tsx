import { motion } from "framer-motion";
import { Lock, Check, Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface MissionCardProps {
  number: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: "locked" | "available" | "completed";
  onClick: () => void;
}

export const MissionCard = ({
  number,
  title,
  description,
  icon,
  status,
  onClick,
}: MissionCardProps) => {
  const isLocked = status === "locked";
  const isCompleted = status === "completed";

  return (
    <motion.div
      className={cn(
        "glass-card rounded-xl p-6 cursor-pointer relative overflow-hidden group",
        isLocked && "opacity-50 cursor-not-allowed",
        isCompleted && "border-space-green/50"
      )}
      onClick={() => !isLocked && onClick()}
      whileHover={!isLocked ? { scale: 1.02, y: -5 } : {}}
      whileTap={!isLocked ? { scale: 0.98 } : {}}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Glow effect on hover */}
      {!isLocked && (
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: isCompleted
              ? "radial-gradient(circle at center, hsl(var(--space-green) / 0.1) 0%, transparent 70%)"
              : "radial-gradient(circle at center, hsl(var(--primary) / 0.1) 0%, transparent 70%)",
          }}
        />
      )}

      <div className="relative z-10">
        {/* Mission Number Badge */}
        <div
          className={cn(
            "absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm",
            isCompleted
              ? "bg-space-green text-primary-foreground"
              : isLocked
              ? "bg-muted text-muted-foreground"
              : "bg-primary text-primary-foreground"
          )}
        >
          {isCompleted ? <Check className="w-5 h-5" /> : isLocked ? <Lock className="w-4 h-4" /> : number}
        </div>

        {/* Icon */}
        <div
          className={cn(
            "w-16 h-16 rounded-full flex items-center justify-center mb-4",
            isCompleted
              ? "bg-space-green/20 text-space-green"
              : isLocked
              ? "bg-muted text-muted-foreground"
              : "bg-primary/20 text-primary"
          )}
        >
          {icon}
        </div>

        {/* Content */}
        <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-4">{description}</p>

        {/* Action */}
        {!isLocked && (
          <div
            className={cn(
              "flex items-center gap-2 text-sm font-semibold",
              isCompleted ? "text-space-green" : "text-primary"
            )}
          >
            {isCompleted ? (
              <>
                <Check className="w-4 h-4" />
                Completed
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Start Mission
              </>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};
