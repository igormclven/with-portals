"use client";

import { useState } from "react";
import { Modal } from "./modal";
import styles from "@/app/page.module.css";

export function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.demo}>
      <button type="button" className={styles.button} onClick={() => setOpen(true)}>
        Abrir modal
      </button>

      {open ? (
        <Modal
          title="Modal con portal"
          description="El diálogo vive en #modal-root, fuera de esta tarjeta."
          onClose={() => setOpen(false)}
          footer={
            <button type="button" className={styles.buttonSecondary} onClick={() => setOpen(false)}>
              Cerrar
            </button>
          }
        >
          <ul className={styles.modalBodyList}>
            <li>Se renderiza con createPortal en un nodo del final del body.</li>
            <li>El foco queda atrapado dentro del diálogo nativo y vuelve al botón al cerrar.</li>
            <li>Escape, el botón de cierre y el clic en el fondo cierran el modal.</li>
          </ul>
        </Modal>
      ) : null}
    </div>
  );
}
