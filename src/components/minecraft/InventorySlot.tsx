import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InventorySlotProps {
  children?: ReactNode;
  className?: string;
  label?: string;
  count?: number;
  onClick?: () => void;
}

const InventorySlot = ({ children, className, label, count, onClick }: InventorySlotProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'mc-slot group cursor-pointer block-lift',
        'w-16 h-16 sm:w-20 sm:h-20',
        className
      )}
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {children}
        {count !== undefined && count > 1 && (
          <span className="absolute bottom-0 right-0 font-minecraft text-xs text-card-foreground [text-shadow:1px_1px_0px_hsl(0_0%_0%)]">
            {count}
          </span>
        )}
      </div>
      {label && (
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="font-minecraft text-xs bg-foreground/90 text-background px-2 py-1 border-2 border-border">
            {label}
          </span>
        </div>
      )}
    </div>
  );
};

export default InventorySlot;