import type { LucideIcon } from "lucide-react";
import { create } from "zustand";

export type ConfirmType = "danger" | "warning" | "default";

export type ConfirmOptions = {
    title: string;
    message: string;
    type?: ConfirmType; // default: "default"
    icon?: LucideIcon; // optional: falls back to a per-type icon
    confirmLabel?: string; // default: "Confirm"
    cancelLabel?: string; // default: "Cancel"
};

type ConfirmState = {
    options: ConfirmOptions | null; // null = no dialog open
    resolve: ((accepted: boolean) => void) | null;
    confirm: (options: ConfirmOptions) => Promise<boolean>;
    close: (accepted: boolean) => void;
};

export const useConfirmStore = create<ConfirmState>((set, get) => ({
    options: null,
    resolve: null,

    // Opens the dialog and resolves with true (confirmed) or false (cancelled,
    // Escape, click outside).
    confirm: (options) =>
        new Promise<boolean>((resolve) => {
            // A dialog is already open: consider it cancelled, never leave
            // a promise pending forever.
            get().resolve?.(false);
            set({ options, resolve });
        }),

    close: (accepted) => {
        get().resolve?.(accepted);
        set({ options: null, resolve: null });
    },
}));

/** Promise style: `if (await confirm({...})) { ... }` */
export const useConfirm = () => useConfirmStore((s) => s.confirm);

/**
 * Callback style (same shape as your sketch): returns a function that opens
 * the dialog, then runs onProceed on confirm or onCancel otherwise.
 */
export const useConfirmable = (
    options: ConfirmOptions,
    onProceed: () => void | Promise<void>,
    onCancel?: () => void
) => {
    const confirm = useConfirm();

    return async () => {
        const accepted = await confirm(options);
        if (accepted) await onProceed();
        else onCancel?.();
    };
};