import { Lock, LockOpen } from "lucide-react";
import { useState } from "react";

interface LockBadgeProps {
  isLocked: boolean;
  onUnlockClick?: () => void;
  size?: number;
}

export function LockBadge({ isLocked, onUnlockClick, size = 20 }: LockBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!isLocked) {
    return null; // Hide when unlocked
  }

  return (
    <div className="relative">
      <div
        onClick={(e) => {
          e.stopPropagation();
          onUnlockClick?.();
        }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onTouchStart={() => setShowTooltip(true)}
        onTouchEnd={() => setTimeout(() => setShowTooltip(false), 2000)}
        className="p-1 rounded-full bg-muted/80 backdrop-blur-sm hover:bg-muted transition-colors cursor-pointer"
        style={{ width: size, height: size }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.stopPropagation();
            e.preventDefault();
            onUnlockClick?.();
          }
        }}
      >
        <Lock className="w-full h-full text-muted-foreground" strokeWidth={2.5} />
      </div>

      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute top-full right-0 mt-2 z-50 animate-in slide-in-from-top-2">
          <div className="bg-foreground text-background text-xs px-3 py-2 rounded-lg shadow-lg whitespace-nowrap">
            Login to unlock
            <div className="absolute -top-1 right-3 w-2 h-2 bg-foreground rotate-45" />
          </div>
        </div>
      )}
    </div>
  );
}