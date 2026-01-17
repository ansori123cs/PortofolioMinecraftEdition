const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-8 bg-plank-background border-t-4 border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-4">
          {/* Logo */}
          <div className="font-minecraft text-lg text-card-foreground mc-text-shadow">
            {"<AnsoriDev/>"}
          </div>

          {/* Credits */}
          <p className="font-minecraft text-xs text-card-foreground/70 text-center">
            Crafted with Love By Ansori
          </p>

          {/* Copyright */}
          <p className="font-minecraft text-xs text-card-foreground/50 text-white">
            © {currentYear} All rights reserved.
          </p>

          {/* Fun Minecraft reference */}
          <div className="mt-2 font-minecraft text-xs text-gold">
            [Achievement Unlocked: Visited Portfolio!]
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
