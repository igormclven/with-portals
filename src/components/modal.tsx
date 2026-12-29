"use client";

// El backdrop de <dialog> se detecta con un clic cuyo target es el propio diálogo.
// Oxlint no reconoce ese comportamiento nativo del elemento.
// oxlint-disable jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions

import { type ReactNode, useEffect, useId, useRef } from "react";
import { PORTAL_TARGETS } from "@/lib/portal-targets";
import { Portal } from "./portal";
import styles from "./overlays.module.css";

interface ModalProps {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "md" | "lg";
  onClose: () => void;
}

export function Modal({ title, description, children, footer, size = "md", onClose }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    const activeElement = document.activeElement;
    returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      const previous = returnFocusRef.current;
      if (previous?.isConnected) {
        previous.focus();
      }
    };
  }, []);

  return (
    <Portal container={PORTAL_TARGETS.modal}>
      <dialog
        ref={dialogRef}
        className={`${styles.dialog} ${size === "lg" ? styles.dialogLarge : ""}`}
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div className={styles.panel}>
          <header className={styles.header}>
            <div>
              <h2 id={titleId} className={styles.title}>
                {title}
              </h2>
              {description ? (
                <p id={descriptionId} className={styles.description}>
                  {description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6L6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </header>

          <div className={styles.body}>{children}</div>

          {footer ? <footer className={styles.footer}>{footer}</footer> : null}
        </div>
      </dialog>
    </Portal>
  );
}
