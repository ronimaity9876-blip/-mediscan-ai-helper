import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "normal" | "low" | "high";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const statusConfig = {
    normal: {
      label: "Normal ✓",
      labelHindi: "सामान्य",
      bgClass: "bg-success-soft",
      textClass: "text-success",
      borderClass: "border-success/30",
    },
    low: {
      label: "Low ↓",
      labelHindi: "कम",
      bgClass: "bg-warning-soft",
      textClass: "text-warning",
      borderClass: "border-warning/30",
    },
    high: {
      label: "High ↑",
      labelHindi: "ज़्यादा",
      bgClass: "bg-danger-soft",
      textClass: "text-danger",
      borderClass: "border-danger/30",
    },
  };

  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold border",
        config.bgClass,
        config.textClass,
        config.borderClass,
        className
      )}
    >
      {config.label}
    </span>
  );
}
