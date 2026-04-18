import { LockBadge } from "./LockBadge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface FeatureLargeCardProps {
  label: string;
  labelIcon?: React.ReactNode;
  image: string;
  isLocked: boolean;
  onClick?: () => void;
  onUnlockClick?: () => void;
}

export function FeatureLargeCard({
  label,
  labelIcon,
  image,
  isLocked,
  onClick,
  onUnlockClick,
}: FeatureLargeCardProps) {
  return (
    <button
      onClick={isLocked ? onUnlockClick : onClick}
      className={`relative w-full h-[151px] rounded-3xl overflow-hidden transition-all duration-200 ease-out shadow-[0_12px_28px_rgba(245,124,0,0.14)] ring-1 ring-black/5 active:scale-[0.985] ${
        isLocked ? "opacity-70" : "opacity-100"
      }`}
    >
      {/* Background Image */}
      <ImageWithFallback
        src={image}
        alt={label}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />

      {/* Top-left label pill */}
      <div
        className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-white/60 shadow-sm"
        style={{ fontSize: "10px" }}
      >
        {labelIcon && <span className="text-primary">{labelIcon}</span>}
        <span className="font-semibold text-foreground tracking-[0.08em]">{label}</span>
      </div>

      {/* Top-right lock icon */}
      <div className="absolute top-3 right-3">
        <LockBadge isLocked={isLocked} onUnlockClick={onUnlockClick} size={20} />
      </div>
    </button>
  );
}
