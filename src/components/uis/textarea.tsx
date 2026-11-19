import type { TextareaHTMLAttributes } from "react";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  maxLength?: number;
};

export function Textarea({ label, error, maxLength, value, ...props }: TextareaProps) {
  const count = String(value ?? "").length;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {label && <label className="mb-1.5 block text-sm font-medium text-on-background">{label}</label>}
        {maxLength && (
          <span className="text-xs text-muted">{count}/{maxLength}</span>
        )}
      </div>
      <textarea
        {...props}
        value={value}
        maxLength={maxLength}
        className={`min-h-28 w-full resize-none rounded-xl border bg-surface p-4 text-sm text-on-background placeholder:text-muted outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20 ${
          error ? "border-error" : "border-line"
        }`}
      />
      {error && <p className="pt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}