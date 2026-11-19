import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type ListItemProps = {
  title: string;
  subtitle?: string;
  left?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
};

export function ListItem({ title, subtitle, left, right, onClick }: ListItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 text-left transition-all hover:border-primary/40 hover:bg-surface-lowest"
    >
      {left}
      <span className="flex-1 min-w-0">
        <span className="block truncate text-sm font-medium text-on-background">{title}</span>
        {subtitle && <span className="block truncate text-xs text-muted">{subtitle}</span>}
      </span>
      {right}
      <ChevronRight className="h-4 w-4 shrink-0 text-muted" />
    </button>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <div className="space-y-2.5">{children}</div>;
}