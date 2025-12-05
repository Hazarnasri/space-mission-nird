import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpaceButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "accent";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
}

export const SpaceButton = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className,
  disabled = false,
}: SpaceButtonProps) => {
  const baseStyles =
    "relative font-display font-bold uppercase tracking-wider transition-all duration-300 rounded-lg overflow-hidden";

  const variantStyles = {
    primary:
      "bg-primary text-primary-foreground hover:shadow-[0_0_30px_hsl(var(--primary)/0.6)] border-2 border-primary",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/80 border-2 border-border hover:border-primary",
    accent:
      "bg-accent text-accent-foreground hover:shadow-[0_0_30px_hsl(var(--accent)/0.6)] border-2 border-accent",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg md:text-xl",
  };

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        baseStyles,
        variantStyles[variant],
        sizeStyles[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 opacity-0"
        style={{
          background:
            variant === "primary"
              ? "radial-gradient(circle, hsl(var(--primary) / 0.3) 0%, transparent 70%)"
              : variant === "accent"
              ? "radial-gradient(circle, hsl(var(--accent) / 0.3) 0%, transparent 70%)"
              : "transparent",
        }}
        whileHover={{ opacity: 1 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
