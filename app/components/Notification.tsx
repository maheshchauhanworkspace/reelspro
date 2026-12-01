"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

type NotificationType = "success" | "error" | "warning" | "info";

interface NotificationState {
    message: string;
    type: NotificationType;
    id: number;
}

interface NotificationContextType {
    showNotification: (message: string, type: NotificationType) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(
    undefined
);

const TYPE_STYLES: Record<NotificationType, string> = {
    success: "bg-emerald-600 text-white",
    error: "bg-red-600 text-white",
    warning: "bg-amber-500 text-black",
    info: "bg-sky-600 text-white",
};

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notification, setNotification] = useState<NotificationState | null>(
        null
    );
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showNotification = useCallback(
        (message: string, type: NotificationType) => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }

            const id = Date.now();
            setNotification({ message, type, id });

            timerRef.current = setTimeout(() => {
                setNotification((current) =>
                    current?.id === id ? null : current
                );
            }, 3000);
        },
        []
    );

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification }}>
            {children}
            {notification && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed bottom-4 right-4 z-50"
                >
                    <div
                        className={`rounded-lg px-4 py-3 text-sm font-medium shadow-lg ${TYPE_STYLES[notification.type]}`}
                    >
                        {notification.message}
                    </div>
                </div>
            )}
        </NotificationContext.Provider>
    );
}

export function useNotification() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error(
            "useNotification must be used within a NotificationProvider"
        );
    }
    return context;
}
