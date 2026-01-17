import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface MinecraftButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

const MinecraftButton = forwardRef<HTMLButtonElement, MinecraftButtonProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const baseStyles = `
      relative font-minecraft uppercase tracking-wider transition-all duration-100
      border-4 cursor-pointer select-none
    `;

    const variants = {
      default: `
        bg-gradient-to-b from-stone to-stone-dark
        border-t-[hsl(0_0%_60%)] border-l-[hsl(0_0%_60%)]
        border-b-[hsl(0_0%_25%)] border-r-[hsl(0_0%_25%)]
        text-card-foreground
        hover:from-[hsl(0_0%_55%)] hover:to-stone-dark
        active:border-t-[hsl(0_0%_25%)] active:border-l-[hsl(0_0%_25%)]
        active:border-b-[hsl(0_0%_60%)] active:border-r-[hsl(0_0%_60%)]
      `,
      primary: `
        bg-gradient-to-b from-grass-light to-grass
        border-t-[hsl(95_50%_55%)] border-l-[hsl(95_50%_55%)]
        border-b-[hsl(95_45%_25%)] border-r-[hsl(95_45%_25%)]
        text-primary-foreground
        hover:from-[hsl(95_55%_55%)] hover:to-grass
        active:border-t-[hsl(95_45%_25%)] active:border-l-[hsl(95_45%_25%)]
        active:border-b-[hsl(95_50%_55%)] active:border-r-[hsl(95_50%_55%)]
      `,
      danger: `
        bg-gradient-to-b from-redstone to-[hsl(0_70%_35%)]
        border-t-[hsl(0_70%_55%)] border-l-[hsl(0_70%_55%)]
        border-b-[hsl(0_70%_25%)] border-r-[hsl(0_70%_25%)]
        text-destructive-foreground
        hover:from-[hsl(0_70%_50%)] hover:to-[hsl(0_70%_35%)]
        active:border-t-[hsl(0_70%_25%)] active:border-l-[hsl(0_70%_25%)]
        active:border-b-[hsl(0_70%_55%)] active:border-r-[hsl(0_70%_55%)]
      `,
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          'shadow-block hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_hsl(30_40%_15%)]',
          '[text-shadow:2px_2px_0px_hsl(0_0%_0%_/_0.5)]',
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

MinecraftButton.displayName = 'MinecraftButton';

export default MinecraftButton;