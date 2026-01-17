import MinecraftButton from "../minecraft/MinecraftButton";

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen relative flex items-center justify-center overflow-hidden"
    >
      {/* Sky gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(200_70%_70%)] via-[hsl(200_60%_60%)] to-[hsl(95_40%_50%)]" />

      {/* Pixel clouds */}
      <div
        className="absolute top-20 left-10 w-32 h-12 bg-card-foreground/80 opacity-80"
        style={{
          clipPath:
            "polygon(0% 50%, 10% 50%, 10% 0%, 40% 0%, 40% 50%, 60% 50%, 60% 0%, 90% 0%, 90% 50%, 100% 50%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute top-32 right-20 w-24 h-10 bg-card-foreground/70 opacity-70"
        style={{
          clipPath:
            "polygon(0% 50%, 20% 50%, 20% 0%, 80% 0%, 80% 50%, 100% 50%, 100% 100%, 0% 100%)",
        }}
      />
      <div
        className="absolute top-40 left-1/3 w-20 h-8 bg-card-foreground/60 opacity-60"
        style={{
          clipPath:
            "polygon(10% 50%, 10% 0%, 90% 0%, 90% 50%, 100% 100%, 0% 100%)",
        }}
      />

      {/* Ground layer */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-grass-backround" />

      {/* Grass blocks decoration */}
      <div className="absolute bottom-32 left-10 w-16 h-16 bg-stone-backround to-dirt border-4 border-border shadow-block hidden sm:block" />
      <div className="absolute bottom-32 right-10 w-16 h-16 bg-stone-backround to-dirt border-4 border-border shadow-block hidden sm:block" />
      <div className="absolute bottom-32 left-32 w-12 h-12 bg-stone-backround to-dirt border-3 border-border shadow-block hidden lg:block" />
      <div className="absolute bottom-44 right-24 w-12 h-12 bg-stone-backround to-dirt border-3 border-border shadow-block hidden lg:block" />

      {/* Sun */}
      <div className="absolute top-16 right-16 sm:right-32 w-20 h-20 bg-gold shadow-[0_0_40px_hsl(45_90%_50%)]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        {/* Welcome message like Minecraft splash text */}
        <div className="mb-4">
          <span className="font-minecraft  text-card-foreground text-lg sm:text-base tracking-widest uppercase">
            [ Welcome to my world! ]
          </span>
        </div>

        <h1 className="font-minecraft text-4xl sm:text-6xl lg:text-7xl text-card-foreground mb-6 leading-tight">
          <span className="block [text-shadow:4px_4px_0px_hsl(30_40%_15%)]">
            Ahmad Ansori
          </span>
          <span className="block text-2xl sm:text-3xl lg:text-4xl mt-2 text-grass-light [text-shadow:2px_2px_0px_hsl(95_45%_20%)]">
            Full-Stack Crafter Ethusiast
          </span>
        </h1>

        <p className="font-minecraft text-lg sm:text-xl text-card-foreground/90 mb-8 max-w-2xl mx-auto mc-text-shadow">
          I build digital experiences block by block. Crafting clean code and
          pixel-perfect designs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <MinecraftButton
            variant="primary"
            size="lg"
            onClick={scrollToProjects}
          >
            View Projects
          </MinecraftButton>
          <MinecraftButton
            variant="default"
            size="lg"
            onClick={scrollToContact}
          >
            Contact Me
          </MinecraftButton>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
