import { useEffect, useRef, type ReactNode } from "react";
import {
    CircleAlert,
    Info,
    TriangleAlert,
    type LucideIcon,
} from "lucide-react";
import Button from "@/components/uis/button";
import {
    useConfirmStore,
    type ConfirmOptions,
    type ConfirmType,
} from "@/store/confirm.store";

type TypeStyle = {
    icon: LucideIcon; // used when the options have no icon of their own
    chip: string; // tinted background + color of the icon chip
};

// warning: replace amber with your own token if you have one.
const typeStyles: Record<ConfirmType, TypeStyle> = {
    default: { icon: Info, chip: "bg-primary-container text-primary" },
    warning: { icon: TriangleAlert, chip: "bg-amber-500/15 text-amber-600" },
    danger: { icon: CircleAlert, chip: "bg-error-container/60 text-error" },
};

type ConfirmDialogProps = {
    options: ConfirmOptions;
    onClose: (accepted: boolean) => void;
};

function ConfirmDialog({ options, onClose }: ConfirmDialogProps) {
    const ref = useRef<HTMLDialogElement>(null);
    const {
        title,
        message,
        type = "default",
        icon,
        confirmLabel = "Confirm",
        cancelLabel = "Cancel",
    } = options;
    const style = typeStyles[type];
    const Icon = icon ?? style.icon;
    const isDanger = type === "danger";

    // Native modal: focus trap, inert page behind, top layer, Escape support.
    useEffect(() => {
        ref.current?.showModal();
    }, []);

    return (
        <dialog
            ref={ref}
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            // Escape key
            onCancel={(event) => {
                event.preventDefault();
                onClose(false);
            }}
            // Click on the backdrop: the target is the dialog itself, whereas
            // clicks inside the content hit the inner div (the padding lives there)
            onClick={(event) => {
                if (event.target === ref.current) onClose(false);
            }}
            className="m-auto w-full max-w-sm rounded-2xl border border-line bg-surface p-0 text-on-background shadow-2xl backdrop:bg-black/50"
        >
            <div className="p-6">
                <div className="flex items-start gap-4">
                    <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${style.chip}`}
                    >
                        <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2
                            id="confirm-title"
                            className="text-base font-semibold text-on-background"
                        >
                            {title}
                        </h2>
                        <p
                            id="confirm-message"
                            className="mt-1 break-words text-sm text-muted"
                        >
                            {message}
                        </p>
                    </div>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        styleType="secondary"
                        className="w-full sm:w-auto"
                        onClick={() => onClose(false)}
                    >
                        {cancelLabel}
                    </Button>
                    {/* Danger: no styleType, colored through className (same as
                        your previous red button). Focus lands on Cancel for
                        danger (first focusable), on Confirm otherwise. */}
                    <Button
                        type="button"
                        autoFocus={!isDanger}
                        styleType={isDanger ? undefined : "primary"}
                        className={`w-full sm:w-auto ${
                            isDanger ? "bg-error text-white hover:opacity-90" : ""
                        }`}
                        onClick={() => onClose(true)}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </dialog>
    );
}

export default function ConfirmableProvider({ children }: { children: ReactNode }) {
    const options = useConfirmStore((s) => s.options);
    const close = useConfirmStore((s) => s.close);

    return (
        <>
            {children}
            {options && <ConfirmDialog options={options} onClose={close} />}
        </>
    );
}