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

const ALERT_CLASSES: Record<NotificationType, string> = {
    success: "alert-success",
    error: "alert-error",
    warning: "alert-warning",
    info: "alert-info",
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
                    className="toast toast-bottom toast-end z-[100]"
                >
                    <div
                        className={`alert ${ALERT_CLASSES[notification.type]}`}
                    >
                        <span>{notification.message}</span>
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
