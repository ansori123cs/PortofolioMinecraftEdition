import { cn } from '@/lib/utils';

type IconType = 
  | 'pickaxe' 
  | 'sword' 
  | 'heart' 
  | 'star' 
  | 'diamond' 
  | 'emerald' 
  | 'redstone'
  | 'book'
  | 'compass'
  | 'chest';

interface PixelIconProps {
  icon: IconType;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const iconPaths: Record<IconType, string> = {
  pickaxe: '⛏️',
  sword: '🗡️',
  heart: '❤️',
  star: '⭐',
  diamond: '💎',
  emerald: '💚',
  redstone: '🔴',
  book: '📖',
  compass: '🧭',
  chest: '📦',
};

const PixelIcon = ({ icon, size = 'md', className }: PixelIconProps) => {
  const sizes = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-5xl',
  };

  return (
    <span 
      className={cn(
        'pixelated inline-block',
        sizes[size],
        className
      )}
      role="img"
      aria-label={icon}
    >
      {iconPaths[icon]}
    </span>
  );
};

export default PixelIcon;