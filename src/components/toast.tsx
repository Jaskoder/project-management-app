import { useEffect, useState } from "react";
import {
    CircleAlert,
    CircleCheck,
    Info,
    TriangleAlert,
    X,
    type LucideIcon,
} from "lucide-react";
import {
    useToastStore,
    type Toast,
    type ToastType,
} from "@/store/toast.store";

type TypeStyle = {
    icon: LucideIcon; // used when the toast has no icon of its own
    chip: string; // tinted background + color of the icon chip
};

// The card itself stays neutral (readable in light and dark mode);
// only the icon chip carries the type color.
// success / warn: replace with your own tokens if you have some.
const typeStyles: Record<ToastType, TypeStyle> = {
    info: { icon: Info, chip: "bg-primary-container text-primary" },
    success: { icon: CircleCheck, chip: "bg-emerald-500/15 text-emerald-600" },
    warn: { icon: TriangleAlert, chip: "bg-amber-500/15 text-amber-600" },
    error: { icon: CircleAlert, chip: "bg-error-container/60 text-error" },
};

type ToastItemProps = {
    toast: Toast;
    onDismiss?: () => void;
};

export function ToastItem({ toast, onDismiss }: ToastItemProps) {
    const style = typeStyles[toast.type];
    const Icon = toast.icon ?? style.icon;

    // Enter transition: mounts hidden, then fades/slides in on the next frame
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const frame = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <div
            // errors interrupt screen readers, the rest are announced politely
            role={toast.type === "error" ? "alert" : "status"}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-xl transition-all duration-200 motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                }`}
        >
            <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.chip}`}
            >
                <Icon className="h-5 w-5" aria-hidden />
            </span>

            <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-on-background">
                    {toast.title}
                </p>
                {toast.message && (
                    <p className="mt-0.5 break-words text-sm text-muted">
                        {toast.message}
                    </p>
                )}
            </div>

            {onDismiss && (
                <button
                    type="button"
                    aria-label="Dismiss notification"
                    onClick={onDismiss}
                    className="-m-1 shrink-0 rounded-lg p-1 text-muted transition-colors hover:bg-surface-high hover:text-on-background"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}

// Mount once near the root of the app. Fixed to the viewport, top center.
// pointer-events-none on the wrapper so it never blocks clicks on the page.
export default function ToastContainer() {
    const toast = useToastStore((s) => s.toast);
    const hideToast = useToastStore((s) => s.hideToast);

    if (!toast) return null;

    return (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex justify-center px-4">
            {/* key: a new toast remounts the item and replays the animation */}
            <ToastItem key={toast.id} toast={toast} onDismiss={hideToast} />
        </div>
    );
}