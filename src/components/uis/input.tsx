import type { InputHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  icon?: LucideIcon;
};

export function Input({ label, error, icon: Icon, id, ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-on-background">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        )}
        <input
          id={id}
          {...props}
          className={`h-11 w-full rounded-xl border bg-surface px-4 text-sm text-on-background placeholder:text-muted outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50 ${
            Icon ? "pl-10" : ""
          } ${error ? "border-error" : "border-line"}`}
        />
      </div>
      {error && <p className="pt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}