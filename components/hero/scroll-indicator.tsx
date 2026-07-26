import { ChevronDown } from "lucide-react";

export function ScrollIndicator() {
  return (
    <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center text-slate-400">
      <span className="mb-2 text-sm tracking-widest uppercase">
        Scroll
      </span>

      <ChevronDown className="h-5 w-5" />
    </div>
  );
}