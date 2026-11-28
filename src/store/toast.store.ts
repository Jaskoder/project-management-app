import type { LucideIcon } from "lucide-react";
import { create } from "zustand";

export type ToastType = "success" | "warn" | "error" | "info";

export type Toast = {
    title: string;
    message: string;
    type: ToastType;
    icon?: LucideIcon; // optional: the container falls back to a per-type icon
};

// id changes on every showToast, so the container remounts the toast and
// replays its enter animation even if the same message is shown twice.
export type ActiveToast = Toast & { id: number };

type ToastStore = {
    toast: ActiveToast | null; // null = nothing to show
    showToast: (
        type: ToastType,
        title: string,
        message: string,
        icon?: LucideIcon,
        duration?: number // ms, 0 = stays until dismissed
    ) => void;
    hideToast: () => void;
};

let timer: ReturnType<typeof setTimeout> | undefined;
let nextId = 0;

export const useToastStore = create<ToastStore>((set) => ({
    toast: null,

    showToast: (type, title, message, icon, duration = 5000) => {
        clearTimeout(timer);

        // A new object every time: zustand only notifies when the state
        // reference changes (Object.assign(prev, ...) kept the same one).
        set({ toast: { id: ++nextId, type, title, message, icon } });

        if (duration > 0) {
            timer = setTimeout(() => set({ toast: null }), duration);
        }
    },

    hideToast: () => {
        clearTimeout(timer);
        set({ toast: null });
    },
}));