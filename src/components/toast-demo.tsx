"use client";

import { useToast } from "./toast";
import styles from "@/app/page.module.css";

export function ToastDemo() {
  const { toast } = useToast();

  return (
    <div className={styles.demo}>
      <p>
        Las notificaciones se apilan en <code>#toast-root</code> y se anuncian con una región viva
        para lectores de pantalla.
      </p>
      <div className={styles.buttonRow}>
        <button
          type="button"
          className={styles.button}
          onClick={() =>
            toast({
              title: "Portal renderizado",
              description: "Este aviso vive en #toast-root, fuera del flujo de la página.",
            })
          }
        >
          Lanzar notificación
        </button>
        <button
          type="button"
          className={styles.buttonSecondary}
          onClick={() => {
            toast({ title: "Primer aviso", description: "Se apila al fondo.", tone: "success" });
            toast({ title: "Segundo aviso", description: "Comparte el mismo destino." });
            toast({ title: "Tercer aviso", description: "Se cierra solo a los 5 segundos." });
          }}
        >
          Lanzar tres
        </button>
      </div>
    </div>
  );
}
