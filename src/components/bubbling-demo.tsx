"use client";

import { useState } from "react";
import { Portal } from "./portal";
import { PORTAL_TARGETS } from "@/lib/portal-targets";
import styles from "@/app/page.module.css";

export function BubblingDemo() {
  const [parentClicks, setParentClicks] = useState(0);
  const [buttonClicks, setButtonClicks] = useState(0);

  return (
    <div className={styles.bubbleLayout}>
      <button
        type="button"
        className={styles.bubbleParent}
        onClick={() => setParentClicks((count) => count + 1)}
      >
        <span className={styles.bubbleParentTitle}>Padre en el árbol de React</span>
        <span className={styles.bubbleParentText}>
          Tiene un <code>onClick</code>. El botón del portal está dentro de este componente, aunque
          en el DOM se monte en otro contenedor.
        </span>
        <span className={styles.meters}>
          <span className={styles.meter}>
            Clics recibidos por el padre:{" "}
            <output data-testid="parent-clicks">{parentClicks}</output>
          </span>
        </span>

        <Portal container={PORTAL_TARGETS.bubbling}>
          <button
            type="button"
            className={styles.button}
            onClick={() => setButtonClicks((count) => count + 1)}
          >
            Botón dentro del portal
          </button>
        </Portal>
      </button>

      <div id={PORTAL_TARGETS.bubbling} className={styles.bubbleRoot}>
        <span className={styles.bubbleRootLabel}>Destino DOM · #bubble-root</span>
        <div className={styles.meters}>
          <span className={styles.meter}>
            Clics en el botón: <output data-testid="button-clicks">{buttonClicks}</output>
          </span>
        </div>
      </div>
    </div>
  );
}
