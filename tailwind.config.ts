import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        minecraft: ["Minecraft", "monospace"],
      },
      backgroundImage: {
        "grass-backround": "url('/src/assets/images/grass.png')",
        "stone-backround": "url('/src/assets/images/stone.png')",
        "backround-main": "url('/src/assets/images/backround.png')",
        "map-background": "url('/src/assets/images/map_background.png')",
        "hang-sign-background": "url('/src/assets/images/hang-sign.png')",
        "sign-background": "url('/src/assets/images/sign.png')",
        "plank-background": "url('/src/assets/images/plank.png')",
        "oak-background": "url('/src/assets/images/oak.png')",
        "dirt-background": "url('/src/assets/images/dirt.png')",
        "stone-bg-background": "url('/src/assets/images/stone-bg.png')",
        "stone-brick-background": "url('/src/assets/images/stone-brick.png')",
        "oak-plank-background": "url('/src/assets/images/oak-plank.png')",
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Minecraft specific colors
        grass: {
          DEFAULT: "hsl(var(--grass))",
          light: "hsl(var(--grass-light))",
        },
        dirt: {
          DEFAULT: "hsl(var(--dirt))",
          dark: "hsl(var(--dirt-dark))",
        },
        stone: {
          DEFAULT: "hsl(var(--stone))",
          dark: "hsl(var(--stone-dark))",
        },
        wood: {
          DEFAULT: "hsl(var(--wood))",
          dark: "hsl(var(--wood-dark))",
        },
        sky: {
          DEFAULT: "hsl(var(--sky))",
          dark: "hsl(var(--sky-dark))",
        },
        gold: "hsl(var(--gold))",
        diamond: "hsl(var(--diamond))",
        redstone: "hsl(var(--redstone))",
        emerald: "hsl(var(--emerald))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "block-float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pixel-fade": {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "block-bounce": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "block-float": "block-float 3s ease-in-out infinite",
        "pixel-fade": "pixel-fade 0.3s ease-out",
        "block-bounce": "block-bounce 1s ease-in-out infinite",
      },
      boxShadow: {
        block: "4px 4px 0px hsl(30 40% 15%)",
        "block-hover": "6px 6px 0px hsl(30 40% 12%)",
        "inset-block":
          "inset 2px 2px 0px hsl(0 0% 100% / 0.2), inset -2px -2px 0px hsl(0 0% 0% / 0.3)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
