import { Video, ChevronRight } from "lucide-react";

export type ZoomReminderStatus = "upcoming" | "live" | "none" | "muted";

interface ZoomReminderBarProps {
  status: ZoomReminderStatus;
  timeRemaining?: string;
  className?: string;
  zoomUrl?: string;
  onJoinClick?: () => void;
}

export function ZoomReminderBar({
  status,
  timeRemaining = "00:30",
  className = "",
  zoomUrl,
  onJoinClick,
}: ZoomReminderBarProps) {
  // Determine background color, text color, and message based on status
  const getStylesAndContent = () => {
    switch (status) {
      case "upcoming":
        return {
          bgColor: "bg-[#FF7B00]",
          textColor: "text-white",
          message: `Join Class in ${timeRemaining} • Zoom`,
          isClickable: true,
        };
      case "live":
        return {
          bgColor: "bg-[#2ECC71]",
          textColor: "text-white",
          message: "Class Live Now • Join on Zoom",
          isClickable: true,
        };
      case "none":
        return {
          bgColor: "bg-[#E5E7EB]",
          textColor: "text-[#6B7280]",
          message: "No classes scheduled",
          isClickable: false,
        };
      case "muted":
        return {
          bgColor: "bg-[#9CA3AF]",
          textColor: "text-white",
          message: "Reminders muted",
          isClickable: false,
        };
      default:
        return {
          bgColor: "bg-[#FF7B00]",
          textColor: "text-white",
          message: "No upcoming classes",
          isClickable: false,
        };
    }
  };

  const { bgColor, textColor, message, isClickable } = getStylesAndContent();

  const handleClick = () => {
    if (!isClickable) return;
    
    if (onJoinClick) {
      onJoinClick();
    } else if (zoomUrl) {
      window.open(zoomUrl, "_blank");
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isClickable}
      className={`
        w-full h-[36px] ${bgColor} ${textColor}
        flex items-center justify-center gap-2
        px-4
        transition-all duration-200
        ${isClickable ? "cursor-pointer hover:opacity-90 active:opacity-80" : "cursor-default"}
        ${className}
      `}
      style={{
        fontSize: "13px",
        fontWeight: 500,
        letterSpacing: "0.2px",
      }}
    >
      {/* Zoom Icon */}
      <Video className="w-4 h-4 flex-shrink-0" strokeWidth={2} />

      {/* Message Text */}
      <span className="flex-shrink-0">{message}</span>

      {/* Chevron Right (only for clickable states) */}
      {isClickable && (
        <ChevronRight className="w-4 h-4 flex-shrink-0 ml-auto" strokeWidth={2} />
      )}
    </button>
  );
}

// Optional: Variant with gradient background for upcoming state
interface ZoomReminderBarGradientProps extends ZoomReminderBarProps {
  useGradient?: boolean;
}

export function ZoomReminderBarWithGradient({
  status,
  timeRemaining = "00:30",
  className = "",
  zoomUrl,
  onJoinClick,
  useGradient = false,
}: ZoomReminderBarGradientProps) {
  const getStylesAndContent = () => {
    switch (status) {
      case "upcoming":
        return {
          bgStyle: useGradient
            ? "bg-gradient-to-r from-[#FF8800] to-[#FF6B00]"
            : "bg-[#FF7B00]",
          textColor: "text-white",
          message: `Join Class in ${timeRemaining} • Zoom`,
          isClickable: true,
        };
      case "live":
        return {
          bgStyle: "bg-[#2ECC71]",
          textColor: "text-white",
          message: "Class Live Now • Join on Zoom",
          isClickable: true,
        };
      case "none":
        return {
          bgStyle: "bg-[#E5E7EB]",
          textColor: "text-[#6B7280]",
          message: "No classes scheduled",
          isClickable: false,
        };
      case "muted":
        return {
          bgStyle: "bg-[#9CA3AF]",
          textColor: "text-white",
          message: "Reminders muted",
          isClickable: false,
        };
      default:
        return {
          bgStyle: "bg-[#FF7B00]",
          textColor: "text-white",
          message: "No upcoming classes",
          isClickable: false,
        };
    }
  };

  const { bgStyle, textColor, message, isClickable } = getStylesAndContent();

  const handleClick = () => {
    if (!isClickable) return;
    
    if (onJoinClick) {
      onJoinClick();
    } else if (zoomUrl) {
      window.open(zoomUrl, "_blank");
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={!isClickable}
      className={`
        w-full h-[36px] ${bgStyle} ${textColor}
        flex items-center justify-center gap-2
        px-4
        transition-all duration-200
        ${isClickable ? "cursor-pointer hover:opacity-90 active:opacity-80" : "cursor-default"}
        ${className}
      `}
      style={{
        fontSize: "13px",
        fontWeight: 500,
        letterSpacing: "0.2px",
      }}
    >
      {/* Zoom Icon */}
      <Video className="w-4 h-4 flex-shrink-0" strokeWidth={2} />

      {/* Message Text */}
      <span className="flex-shrink-0">{message}</span>

      {/* Chevron Right (only for clickable states) */}
      {isClickable && (
        <ChevronRight className="w-4 h-4 flex-shrink-0 ml-auto" strokeWidth={2} />
      )}
    </button>
  );
}
