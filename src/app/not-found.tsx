import Link from "next/link";
import styles from "./page.module.css";

export default function NotFound() {
  return (
    <main className={styles.notFound}>
      <div>
        <h1>Página no encontrada</h1>
        <p>La ruta que buscas no existe en Portal Lab.</p>
        <Link className={styles.primaryLink} href="/">
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
