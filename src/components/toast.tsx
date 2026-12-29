"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { PORTAL_TARGETS } from "@/lib/portal-targets";
import { Portal } from "./portal";
import styles from "./overlays.module.css";

export interface ToastInput {
  title: string;
  description?: string;
  tone?: "info" | "success";
  duration?: number;
}

interface ToastItem extends Required<Omit<ToastInput, "description">> {
  id: number;
  description?: string;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }

  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextIdRef = useRef(0);
  const timersRef = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((current) => current.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (input: ToastInput) => {
      const id = ++nextIdRef.current;
      const item: ToastItem = {
        id,
        title: input.title,
        description: input.description,
        tone: input.tone ?? "info",
        duration: input.duration ?? 5000,
      };

      setToasts((current) => [...current.slice(-3), item]);

      const timer = window.setTimeout(() => dismiss(id), item.duration);
      timersRef.current.set(id, timer);
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) {
        window.clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Portal container={PORTAL_TARGETS.toast}>
        <section className={styles.toastViewport} aria-label="Notificaciones">
          {toasts.map((item) => (
            <div
              key={item.id}
              className={`${styles.toast} ${item.tone === "success" ? styles.toastSuccess : ""}`}
            >
              <span className={styles.toastMarker} aria-hidden="true" />
              <output className={styles.toastContent} aria-live="polite">
                <span className={styles.toastTitle}>{item.title}</span>
                {item.description ? (
                  <span className={styles.toastDescription}>{item.description}</span>
                ) : null}
              </output>
              <button
                type="button"
                className={styles.toastClose}
                onClick={() => dismiss(item.id)}
                aria-label={`Cerrar notificación: ${item.title}`}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          ))}
        </section>
      </Portal>
    </ToastContext.Provider>
  );
}
