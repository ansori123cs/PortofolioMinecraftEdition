import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import MinecraftButton from "./MinecraftButton";

interface Project {
  title: string;
  description: string;
  tech: string[];
  emoji: string;
  variant: "stone" | "wood" | "plank";
  fullDescription: string;
  features: string[];
  links: { demo?: string; github?: string };
}

interface ChestModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const ChestModal = ({ isOpen, onClose, project }: ChestModalProps) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      // Delay content reveal for chest opening animation
      const timer = setTimeout(() => setShowContent(true), 400);
      return () => clearTimeout(timer);
    } else {
      setShowContent(false);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleLink = (link: string) => {
    window.open(
      link,
      "_blank",
      "toolbar=0,location=0,menubar=0,width=800,height=600",
    );
  };

  if (!isAnimating && !isOpen) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        "transition-opacity duration-300",
        isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
      )}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm" />

      {/* Chest Container */}
      <div
        className={cn(
          "relative max-w-2xl w-full transition-all duration-500",
          isOpen ? "scale-100 translate-y-0" : "scale-90 translate-y-8",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Chest Lid (animated) */}
        <div
          className={cn(
            "relative h-16 sm:h-20 origin-bottom transition-transform duration-500 ease-out",
            isOpen ? "transform-gpu -rotate-x-90" : "",
          )}
          style={{
            transformStyle: "preserve-3d",
            transform: isOpen
              ? "perspective(1000px) rotateX(-110deg)"
              : "perspective(1000px) rotateX(0deg)",
          }}
        >
          {/* Chest lid front */}
          <div className="absolute inset-0 bg-gradient-to-b from-[hsl(30_60%_35%)] to-[hsl(30_55%_28%)] border-4 border-border">
            {/* Lid decorations */}
            <div className="absolute inset-2 border-2 border-wood-dark/30" />
            {/* Lock */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-1/2 w-8 h-8 bg-gold border-2 border-[hsl(45_80%_35%)]" />
          </div>
        </div>

        {/* Chest Body */}
        <div className="relative bg-gradient-to-b from-[hsl(30_55%_30%)] to-[hsl(30_60%_22%)] border-4 border-t-0 border-border min-h-[400px] sm:min-h-[450px]">
          {/* Wood grain texture */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  transparent 16px,
                  hsl(30 55% 15%) 16px,
                  hsl(30 55% 15%) 18px
                )
              `,
            }}
          />

          {/* Side decorations */}
          <div className="absolute left-2 top-2 bottom-2 w-2 bg-wood-dark/30" />
          <div className="absolute right-2 top-2 bottom-2 w-2 bg-wood-dark/30" />

          {/* Content */}
          <div
            className={cn(
              "relative p-6 sm:p-8 transition-all duration-500",
              showContent
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4",
            )}
          >
            {project && (
              <>
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 font-minecraft text-card-foreground/70 hover:text-redstone text-xl transition-colors"
                >
                  ✕
                </button>

                {/* Project header */}
                <div className="text-center mb-6">
                  <div className="text-5xl sm:text-6xl mb-3 animate-block-bounce">
                    {project.emoji}
                  </div>
                  <h3 className="font-minecraft text-xl sm:text-2xl text-gold [text-shadow:2px_2px_0px_hsl(0_0%_0%_/_0.5)]">
                    {project.title}
                  </h3>
                </div>

                {/* Full description */}
                <div className="mc-slot p-4 mb-4 h-auto aspect-auto">
                  <p className="font-minecraft text-xs sm:text-sm text-card-foreground/90 leading-relaxed">
                    {project.fullDescription}
                  </p>
                </div>

                {/* Features list */}
                <div className="mb-4">
                  <h4 className="font-minecraft text-sm text-emerald mb-2 mc-text-shadow">
                    ✦ Features:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <div
                        key={feature}
                        className={cn(
                          "flex items-center gap-2 font-minecraft text-xs text-card-foreground/80",
                          "transition-all duration-300",
                          showContent
                            ? "opacity-100 translate-x-0"
                            : "opacity-0 -translate-x-4",
                        )}
                        style={{ transitionDelay: `${i * 100 + 200}ms` }}
                      >
                        <span className="text-grass">▸</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div className="mb-6">
                  <h4 className="font-minecraft text-sm text-diamond mb-2 mc-text-shadow">
                    ⚒ Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="font-minecraft text-xs px-3 py-1.5 bg-stone-dark/60 text-card-foreground border-2 border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <MinecraftButton
                    variant="primary"
                    size="md"
                    onClick={() => {
                      handleLink(project.links.demo);
                    }}
                  >
                    🌐 Live Demo
                  </MinecraftButton>
                  <MinecraftButton
                    variant="default"
                    size="md"
                    onClick={() => {
                      handleLink(project.links.github);
                    }}
                  >
                    📂 View Code
                  </MinecraftButton>
                </div>

                {/* Loot indicator */}
                <div className="mt-6 text-center">
                  <span className="font-minecraft text-xs text-gold/60">
                    [Rare Project Discovered!]
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Chest feet */}
        <div className="flex justify-between px-4">
          <div className="w-6 h-3 bg-wood-dark border-2 border-t-0 border-border" />
          <div className="w-6 h-3 bg-wood-dark border-2 border-t-0 border-border" />
        </div>
      </div>
    </div>
  );
};

export default ChestModal;
