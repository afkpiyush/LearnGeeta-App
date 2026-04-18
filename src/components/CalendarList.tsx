import { Lock, PlusCircle, Check } from "lucide-react";

interface CalendarItemData {
  id: string;
  date: string; // e.g., "AUG 23"
  title: string;
  subtitle: string;
  status: "locked" | "available" | "enrolled";
  onAction?: () => void;
}

function CalendarItem({ item }: { item: CalendarItemData }) {
  const getTrailingIcon = () => {
    switch (item.status) {
      case "locked":
        return <Lock className="w-5 h-5 text-muted-foreground" />;
      case "available":
        return <PlusCircle className="w-5 h-5 text-primary" />;
      case "enrolled":
        return <Check className="w-5 h-5 text-green-600" />;
    }
  };

  const getActionText = () => {
    switch (item.status) {
      case "locked":
        return "Login to unlock";
      case "available":
        return "Enroll";
      case "enrolled":
        return "Enrolled";
    }
  };

  return (
    <button
      onClick={item.onAction}
      className="w-full flex items-center gap-3 p-3 bg-card rounded-2xl border border-border/70 shadow-[0_8px_20px_rgba(245,124,0,0.05)] transition-all duration-200 ease-out hover:-translate-y-px hover:shadow-[0_12px_24px_rgba(245,124,0,0.08)] active:scale-[0.99]"
    >
      {/* Left date box */}
      <div
        className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex flex-col items-center justify-center border border-primary/10"
      >
        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">
          {item.date.split(" ")[0]}
        </span>
        <span className="text-base font-bold text-foreground">
          {item.date.split(" ")[1]}
        </span>
      </div>

      {/* Text area */}
      <div className="flex-1 text-left min-w-0">
        <h4 className="font-semibold text-foreground text-base leading-tight">
          {item.title}
        </h4>
        <p className="text-sm text-[#6B7280] mt-0.5 line-clamp-1">
          {item.subtitle}
        </p>
      </div>

      {/* Trailing icon */}
      <div className="flex-shrink-0">
        <div className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow-sm border border-border/70">
          {getTrailingIcon()}
        </div>
      </div>
    </button>
  );
}

interface CalendarListProps {
  items: CalendarItemData[];
  title?: string;
}

export function CalendarList({ items, title = "Calendar" }: CalendarListProps) {
  return (
    <div>
      {/* Section header */}
      <h3 className="font-semibold text-foreground mb-4 tracking-tight" style={{ fontSize: "18px" }}>
        {title}
      </h3>

      {/* List items with 12px vertical gap */}
      <div className="space-y-3">
        {items.map((item) => (
          <CalendarItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
