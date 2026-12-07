import type { ReactNode } from "react";
import { Info } from "lucide-react";

/** Shown before a tool has enough input. Say what will appear here and what to do next. Styles: .tool-empty in globals.css. */
export default function EmptyState({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <div className="tool-empty">
      {icon ?? <Info aria-hidden="true" />}
      <p>{children}</p>
    </div>
  );
}
