import { useState } from "react";
import { ChevronDown, Check, Search, type LucideIcon } from "lucide-react";

export type RichOption = {
    value: string;
    label: string;
    description?: string;
    icon?: LucideIcon;
    color?: string; // ex: "bg-primary-container text-primary"
};

type RichSelectProps = {
    label?: string;
    placeholder?: string;
    options: RichOption[];
    value: string | null;
    onChange: (value: string) => void;
    error?: string;
};

export function RichSelect({ label, placeholder = "Select...", options, value, onChange, error }: RichSelectProps) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const selected = options.find((o) => o.value === value);
    const filtered = options.filter((o) =>
        o.label.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="relative w-full">
            {label && <label className="mb-1.5 block text-sm font-medium text-on-background">{label}</label>}

            {/* BOUTON */}
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className={`flex h-11 w-full items-center justify-between rounded-xl border bg-surface px-4 text-sm text-on-background outline-none transition-all hover:border-primary/40 focus:border-primary ${error ? "border-error" : "border-line"
                    }`}
            >
                <span className="flex items-center gap-2.5">
                    {selected?.icon && (
                        <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${selected.color ?? "bg-surface-lowest"}`}>
                            <selected.icon className="h-4 w-4" />
                        </span>
                    )}
                    <span className={selected ? "" : "text-muted"}>
                        {selected ? selected.label : placeholder}
                    </span>
                </span>
                <ChevronDown className={`h-4 w-4 text-muted transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {/* DROPDOWN */}
            {open && (
                <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-line bg-surface shadow-2xl">
                    {/* RECHERCHE */}
                    <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
                        <Search className="h-4 w-4 text-muted" />
                        <input
                            autoFocus
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-transparent text-sm text-on-background outline-none placeholder:text-muted"
                        />
                    </div>

                    {/* OPTIONS */}
                    <div className="max-h-60 overflow-y-auto p-1.5">
                        {filtered.map((option) => {
                            const Icon = option.icon;
                            const isSelected = option.value === value;
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => { onChange(option.value); setOpen(false); setSearch(""); }}
                                    className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors hover:bg-surface-lowest ${isSelected ? "bg-primary-container/50" : ""
                                        }`}
                                >
                                    {Icon && (
                                        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${option.color ?? "bg-surface-lowest"}`}>
                                            <Icon className="h-4 w-4" />
                                        </span>
                                    )}
                                    <span className="flex-1">
                                        <span className="block text-sm font-medium text-on-background">{option.label}</span>
                                        {option.description && <span className="block text-xs text-muted">{option.description}</span>}
                                    </span>
                                    {isSelected && <Check className="h-4 w-4 text-primary" />}
                                </button>
                            );
                        })}
                        {filtered.length === 0 && (
                            <p className="px-3 py-4 text-center text-sm text-muted">No result found</p>
                        )}
                    </div>
                </div>
            )}

            {error && <p className="pt-1.5 text-xs text-error">{error}</p>}
        </div>
    );
}