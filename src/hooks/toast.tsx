import { createContext, useContext, useEffect, useMemo, useState } from "react";

type ToastType = "success" | "warning" | "info" | "error" | "";

export type Toast = {
    title: string;
    message: string;
    type: ToastType;
};

type ToastContextType = {
    toast : Toast,
    isVisible : boolean
}

const defaultToast: Toast = {
    title: "",
    message: "",
    type: "",
};

const ToastContext = createContext({});

const useToast = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [toast, setToast] = useState<Toast>({
        title: "",
        message: "",
        type: "info",
    });

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (isVisible) {
                setToast(defaultToast);
                // setIsVisible(false);
            }
        }, 3000);

        return () => clearTimeout(timeout);
    }, [isVisible]);

    const showToast = (type: ToastType, title: string, message: string) => {
        setToast((prev) => ({
            ...prev,
            ['type']: type,
            ['title']: title,
            ['message']: message
        }));

        setIsVisible(false);
    };

    const showSuccessToast = (
        message: string,
        type: ToastType = "success",
        title: string = "Success"
    ) => {
        showToast(type, title, message);
    };
    const showErrorToast = (
        message: string,
        type: ToastType = "error",
        title: string = "Error"
    ) => {
        showToast(type, title, message);
    };

    return {
        isVisible,
        toast,
        setToast,
        setIsVisible,
        showToast,
        showErrorToast,
        showSuccessToast,
    };
};

export const useToastContext = () : ToastContextType => {
    const ctx = useContext<ToastContextType>(ToastContext);
    return ctx
}

export default function ToastProvider({children}) {
    const {
        isVisible,
        toast,
        setToast,
        setIsVisible,
        showToast,
        showErrorToast,
        showSuccessToast,
    } = useToast();

    return (
        <ToastContext.Provider
            value={{
                isVisible,
                toast,
                setToast,
                setIsVisible,
                showToast,
                showErrorToast,
                showSuccessToast,
            }}
        >{children}</ToastContext.Provider>
    );
}
