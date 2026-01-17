import { Cloud, Container, Palette, Triangle, Workflow } from "lucide-react";
import InventorySlot from "../minecraft/InventorySlot";

const skills = [
  { name: "ASP.Net.Core", emoji: "ASP.Net", level: 80 },
  { name: "Next.js", emoji: "Next.js", level: 92 },
  { name: "TypeScript", emoji: "TS", level: 90 },
  { name: "Node.js", emoji: "Node.js", level: 88 },
  { name: "React", emoji: "React", level: 95 },
  { name: "Python", emoji: "Py", level: 85 },
  { name: "Tailwind", emoji: <Palette />, level: 95 },
  { name: "PostgreSQL", emoji: "PostgreSQL", level: 82 },
  { name: "Docker", emoji: <Container />, level: 78 },
  { name: "AWS", emoji: <Cloud />, level: 75 },
  { name: "Git", emoji: "GIT", level: 90 },
  { name: "Redis", emoji: "Redis", level: 72 },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 relative bg-dirt-background">
      {/* Section overlay for better readability */}
      <div className="absolute inset-0 bg-dirt/30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Section Title */}
          <div className="text-center mb-12">
            <h2 className="font-minecraft text-3xl sm:text-4xl text-card-foreground [text-shadow:3px_3px_0px_hsl(25_60%_15%)]">
              Skills Inventory
            </h2>
            <p className="font-minecraft text-sm text-white text-card-foreground/80 mt-2">
              Hover over items to see details
            </p>
          </div>

          {/* Inventory Grid */}
          <div className="bg-oak-background bg-contain  border-8 border-border p-4 sm:p-6 shadow-block">
            {/* Inventory Header */}
            <div className="font-minecraft text-card-foreground text-sm mb-4 pb-2 border-b-2 border-border/50">
              Technical Skills
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-3 justify-items-center">
              {skills.map((skill) => (
                <InventorySlot
                  key={skill.name}
                  label={`${skill.name} (${skill.level}%)`}
                >
                  <div className="flex flex-col items-center">
                    <span className=" pixelated text-xs text-white">
                      {skill.emoji}
                    </span>
                    {/* Level bar */}
                    <div className="absolute bottom-1 left-1 right-1 h-1.5 bg-stone-dark/50 border border-border/50">
                      <div
                        className="h-full bg-grass transition-all duration-300"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </InventorySlot>
              ))}
            </div>

            {/* Hotbar separator */}
            <div className="mt-6 pt-4 border-t-2 border-border/50">
              <div className="font-minecraft text-card-foreground text-sm mb-3">
                Currently Equipped (Main Stack)
              </div>
              <div className="flex justify-center gap-2">
                {["ASP.Net", "TS", "Next.js", "Node.js"].map((emoji, i) => (
                  <div
                    key={i}
                    className="mc-slot w-14 h-14 sm:w-16 sm:h-16 ring-2 ring-gold/50"
                  >
                    <span className="text-xs sm:text-xs text-white pixelated">
                      {emoji}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
