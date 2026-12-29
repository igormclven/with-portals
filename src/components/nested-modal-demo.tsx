"use client";

import { useState } from "react";
import { Modal } from "./modal";
import styles from "@/app/page.module.css";

export function NestedModalDemo() {
  const [firstOpen, setFirstOpen] = useState(false);
  const [secondOpen, setSecondOpen] = useState(false);

  return (
    <div className={styles.demo}>
      <button type="button" className={styles.button} onClick={() => setFirstOpen(true)}>
        Abrir primer modal
      </button>

      {firstOpen ? (
        <Modal
          title="Primer modal"
          description="La pila de diálogos respeta el orden de apertura."
          onClose={() => {
            setSecondOpen(false);
            setFirstOpen(false);
          }}
          footer={
            <button
              type="button"
              className={styles.buttonSecondary}
              onClick={() => setFirstOpen(false)}
            >
              Cerrar primero
            </button>
          }
        >
          <p>
            Desde aquí puedes abrir un segundo modal. El navegador coloca el nuevo diálogo en la
            capa superior y mantiene el primero inerte.
          </p>
          <div className={styles.buttonRow} style={{ marginTop: "1rem" }}>
            <button type="button" className={styles.button} onClick={() => setSecondOpen(true)}>
              Abrir segundo modal
            </button>
          </div>
        </Modal>
      ) : null}

      {secondOpen ? (
        <Modal
          title="Segundo modal"
          description="Escape cierra solo este diálogo y devuelve el foco al primer modal."
          onClose={() => setSecondOpen(false)}
          footer={
            <button
              type="button"
              className={styles.buttonSecondary}
              onClick={() => setSecondOpen(false)}
            >
              Cerrar segundo
            </button>
          }
        >
          <p>
            Los dos modales comparten el mismo destino <code>#modal-root</code>. El orden en el DOM
            y la API nativa de <code>&lt;dialog&gt;</code> gestionan la pila.
          </p>
        </Modal>
      ) : null}
    </div>
  );
}
