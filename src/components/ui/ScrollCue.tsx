import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScrollCueProps {
  label?: string;
  className?: string;
}

export function ScrollCue({ label, className }: ScrollCueProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 text-current/70",
        className
      )}
    >
      {label ? (
        <span className="text-xs font-medium uppercase tracking-[0.2em]">
          {label}
        </span>
      ) : null}
      <ChevronDown
        className="h-5 w-5 animate-bounce"
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </div>
  );
}
