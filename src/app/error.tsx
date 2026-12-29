"use client";

import styles from "./page.module.css";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.notFound}>
      <div>
        <h1>Algo no ha ido bien</h1>
        <p>La demo ha encontrado un error inesperado.</p>
        <button type="button" className={styles.primaryLink} onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
