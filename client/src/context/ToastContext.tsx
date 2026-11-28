// toast notification system

import React, { createContext, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
export { useToast } from "../hooks/useToast";

type ToastType = "success" | "error" | "info";

interface ToastMessage {
    id: string;
    type: ToastType;
    message: string;
}

export interface ToastContextType {
    showToast: (message: string, type?: ToastType) => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(
    undefined
);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const removeToast = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    const showToast = useCallback(
        (message: string, type: ToastType = "info") => {
            const id = Math.random().toString(36).substring(2, 9);
            setToasts(prev => [...prev, { id, type, message }]);

            setTimeout(() => {
                removeToast(id);
            }, 4000);
        },
        [removeToast]
    );

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto flex items-center justify-between gap-3 p-3.5 rounded border shadow-lg backdrop-blur text-body-sm transition-all animate-in fade-in slide-in-from-bottom-2 duration-200 ${
                            toast.type === "success"
                                ? "bg-dark-surface-container-high border-success/40 text-success"
                                : toast.type === "error"
                                  ? "bg-dark-surface-container-high border-dark-error/40 text-dark-error"
                                  : "bg-dark-surface-container-high border-dark-outline-variant text-dark-on-surface"
                        }`}
                    >
                        <div className="flex items-center gap-2.5">
                            {toast.type === "success" && (
                                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                            )}
                            {toast.type === "error" && (
                                <AlertCircle className="w-4 h-4 text-dark-error shrink-0" />
                            )}
                            {toast.type === "info" && (
                                <Info className="w-4 h-4 text-dark-tertiary shrink-0" />
                            )}
                            <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                                {toast.message}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => removeToast(toast.id)}
                            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface p-1"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
