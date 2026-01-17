import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface WoodenSignProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

const WoodenSign = ({ children, className, title }: WoodenSignProps) => {
  return (
    <div className={cn("relative", className)}>
      {/* Sign post */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 w-4 h-8 bg-hang-sign-background border-2 border-wood-dark" />

      {/* Main sign */}
      <div className="bg-plank-background bg-contain  border-2 border-wood-dark relative">
        {/* Wood grain effect */}

        {title && (
          <h3 className="font-minecraft text-xl text-card-foreground bg-black/30 backdrop-sepia-50 text-center mb-4 mc-text-shadow p-2">
            {title}
          </h3>
        )}

        <div className="relative z-10 text-card-foreground font-minecraft bg-black/30 backdrop-sepia-50 p-2">
          {children}
        </div>
      </div>
    </div>
  );
};

export default WoodenSign;
