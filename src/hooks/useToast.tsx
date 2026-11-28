import { useToastStore } from "@/store/toast.store";

// One selector per value: components using this hook only re-render when
// the value they read changes. showToast / hideToast are stable references,
// so calling showToast never re-renders the component that triggers it.
export const useToast = () => {
    const showToast = useToastStore((s) => s.showToast);
    const hideToast = useToastStore((s) => s.hideToast);
    const isVisible = useToastStore((s) => s.toast !== null);

    return {
        showToast,
        showMessage: showToast, // alias kept for existing call sites
        hideToast,
        isVisible,
    };
};

import type { ReactNode } from "react";
import ToastContainer from "@/components/toast";

// The container reads the store itself and renders nothing when there is
// no toast, so the provider no longer needs to pass or check anything.
export default function ToastProvider({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <ToastContainer />
        </>
    );
}
