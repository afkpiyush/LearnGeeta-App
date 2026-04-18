import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AdCardProps {
  image: string;
  title?: string;
  subtitle?: string;
  onClick?: () => void;
}

export function AdCard({ image, title, subtitle, onClick }: AdCardProps) {
  return (
    <button
      onClick={onClick}
      className="relative w-full h-[96px] rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(245,124,0,0.12)] ring-1 ring-black/5 transition-all duration-200 ease-out active:scale-[0.985]"
    >
      {/* Background Image */}
      <ImageWithFallback
        src={image}
        alt={title || "Promo"}
        className="w-full h-full object-cover"
      />

      {/* Gradient Overlay (optional) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

      {/* Floating Avatar Button - Orange circle with white "V" */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg ring-2 ring-white/60">
          <span className="text-white font-bold text-xl">V</span>
        </div>
      </div>

      {/* Optional text content */}
      {(title || subtitle) && (
        <div className="absolute left-20 right-4 top-1/2 -translate-y-1/2 text-left">
          {title && <h3 className="text-white font-semibold text-sm leading-tight drop-shadow-sm">{title}</h3>}
          {subtitle && <p className="text-white/90 text-xs mt-1 leading-snug line-clamp-2">{subtitle}</p>}
        </div>
      )}
    </button>
  );
}
