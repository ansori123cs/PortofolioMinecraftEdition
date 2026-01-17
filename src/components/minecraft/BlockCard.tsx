import { ReactNode, CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface BlockCardProps {
  children: ReactNode;
  className?: string;
  variant?: "stone" | "plank" | "wood";
  style?: CSSProperties;
}

const BlockCard = ({
  children,
  className,
  variant = "stone",
  style,
}: BlockCardProps) => {
  const variants = {
    stone: "bg-stone-backround bg-cover",
    plank: "bg-plank-background bg-cover",
    wood: "bg-oak-background bg-cover",
  };

  return (
    <div
      className={cn(
        "mc-block p-6 block-lift text-white",
        variants[variant],
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
};

export default BlockCard;
