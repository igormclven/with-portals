"use client";

import { type ReactNode, useCallback, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const subscribe = () => () => {};
const getServerSnapshot = () => null;

interface PortalProps {
  children: ReactNode;
  container: string | HTMLElement | null;
}

/**
 * Renderiza hijos en otro nodo del DOM solo después de la hidratación.
 * En servidor devuelve null, por lo que nunca accede a `document`.
 */
export function Portal({ children, container }: PortalProps) {
  const getSnapshot = useCallback(() => {
    if (typeof document === "undefined") {
      return null;
    }

    return typeof container === "string" ? document.getElementById(container) : container;
  }, [container]);

  const target = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!target) {
    return null;
  }

  return createPortal(children, target);
}
