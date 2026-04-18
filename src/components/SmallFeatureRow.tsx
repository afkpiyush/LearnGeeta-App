import { LockBadge } from "./LockBadge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface SmallFeatureCardProps {
  label: string;
  title: string;
  image: string;
  isLocked: boolean;
  onClick?: () => void;
  onUnlockClick?: () => void;
}

function SmallFeatureCard({
  label,
  title,
  image,
  isLocked,
  onClick,
  onUnlockClick,
}: SmallFeatureCardProps) {
  return (
    <button
      onClick={isLocked ? onUnlockClick : onClick}
      className={`relative h-[126px] rounded-2xl overflow-hidden transition-all duration-200 ease-out shadow-[0_10px_24px_rgba(245,124,0,0.10)] ring-1 ring-black/5 active:scale-[0.985] ${
        isLocked ? "opacity-70" : "opacity-100"
      }`}
      style={{ width: "calc((100% - 12px) / 2)" }}
    >
      {/* Background Image */}
      <ImageWithFallback
        src={image}
        alt={title}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

      {/* Top-left label pill */}
      <div
        className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-white/60 shadow-sm"
        style={{ fontSize: "10px" }}
      >
        <span className="font-semibold text-foreground tracking-[0.06em]">{label}</span>
      </div>

      {/* Top-right lock icon */}
      <div className="absolute top-2.5 right-2.5">
        <LockBadge isLocked={isLocked} onUnlockClick={onUnlockClick} size={20} />
      </div>

      {/* Bottom-left title */}
      <div className="absolute bottom-2.5 left-2.5 right-2.5">
        <h3 className="text-white font-semibold text-left text-sm leading-snug line-clamp-2 drop-shadow-sm">
          {title}
        </h3>
      </div>
    </button>
  );
}

interface SmallFeatureRowProps {
  cards: Array<{
    label: string;
    title: string;
    image: string;
    isLocked: boolean;
    onClick?: () => void;
    onUnlockClick?: () => void;
  }>;
}

export function SmallFeatureRow({ cards }: SmallFeatureRowProps) {
  return (
    <div className="flex gap-3">
      {cards.map((card, index) => (
        <SmallFeatureCard key={index} {...card} />
      ))}
    </div>
  );
}
