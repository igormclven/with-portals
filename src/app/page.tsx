import { BubblingDemo } from "@/components/bubbling-demo";
import { ModalDemo } from "@/components/modal-demo";
import { NestedModalDemo } from "@/components/nested-modal-demo";
import { ToastDemo } from "@/components/toast-demo";
import styles from "./page.module.css";

const portalSnippet = `"use client";

const subscribe = () => () => {};
const getServerSnapshot = () => null;

export function Portal({ children, container }) {
  const getSnapshot = useCallback(() => {
    if (typeof document === "undefined") return null;
    return typeof container === "string"
      ? document.getElementById(container)
      : container;
  }, [container]);

  const target = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return target ? createPortal(children, target) : null;
}`;

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Portal Lab · Next.js 16 · React 19</p>
          <h1>Portales en React, sin límites de DOM</h1>
          <p className={styles.heroLead}>
            Un portal saca un fragmento de interfaz de su contenedor visual sin sacarlo del árbol de
            React. Aquí puedes probar un modal accesible, modales anidados, notificaciones apiladas
            y propagación de eventos.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryLink} href="#demos">
              Probar las demos
            </a>
            <a
              className={styles.secondaryLink}
              href="https://github.com/igormclven/with-portals-ssr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver versión SSR
            </a>
          </div>
        </div>

        <div className={styles.diagram} aria-label="Esquema de un portal de React">
          <p className={styles.diagramTitle}>Árbol React</p>
          <div className={styles.diagramTree}>
            <div className={styles.diagramRow}>
              <span className={styles.diagramNode}>App</span>
              <span className={styles.diagramNode}>Modal</span>
              <span className={`${styles.diagramNode} ${styles.diagramNodeAccent}`}>
                Portal → #modal-root
              </span>
            </div>
          </div>
          <div className={styles.diagramArrow}>createPortal conserva contexto y eventos</div>
          <div className={styles.diagramTarget}>
            <span className={styles.diagramTargetLabel}>Árbol DOM</span>
            <div className={styles.diagramRow}>
              <span className={styles.diagramNode}>body</span>
              <span className={styles.diagramNode}>main</span>
              <span className={`${styles.diagramNode} ${styles.diagramNodeAccent}`}>
                #modal-root
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="demos" className={styles.section} aria-labelledby="demos-title">
        <div className={styles.sectionHeader}>
          <h2 id="demos-title">Cuatro formas de usar un portal</h2>
          <p>
            Todos los destinos se declaran una sola vez en el layout. Los componentes cliente
            deciden qué renderizar dentro de cada uno.
          </p>
        </div>

        <div className={styles.grid}>
          <article className={styles.card}>
            <h3>Modal accesible</h3>
            <p>
              Un <code>&lt;dialog&gt;</code> nativo montado con <code>createPortal</code>. Gestiona
              foco, Escape, backdrop y bloqueo de scroll.
            </p>
            <ModalDemo />
          </article>

          <article className={styles.card}>
            <h3>Modales anidados</h3>
            <p>
              Dos diálogos pueden convivir en la misma pila. El segundo queda encima y Escape cierra
              solo el superior.
            </p>
            <NestedModalDemo />
          </article>

          <article className={styles.card}>
            <h3>Notificaciones apiladas</h3>
            <p>
              Un proveedor cliente envía toasts al destino <code>#toast-root</code>, lejos del flujo
              de la página.
            </p>
            <ToastDemo />
          </article>

          <article className={`${styles.card} ${styles.cardWide}`}>
            <h3>Event bubbling a través del portal</h3>
            <p>
              Los eventos sintéticos de React siguen la jerarquía de componentes, no la del DOM. Haz
              clic en el botón que aparece a la derecha: el contador del padre también sube.
            </p>
            <BubblingDemo />
          </article>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="how-title">
        <div className={styles.sectionHeader}>
          <h2 id="how-title">Cómo funciona en Next.js 16</h2>
          <p>
            El servidor no conoce <code>document</code>, así que el portal se activa después de la
            hidratación con <code>useSyncExternalStore</code>. No hay parpadeo ni diferencias entre
            el HTML inicial y el cliente.
          </p>
        </div>

        <div className={styles.grid}>
          <article className={styles.card}>
            <h3>Un portal seguro para SSR</h3>
            <pre className={styles.codeBlock}>
              <code>{portalSnippet}</code>
            </pre>
            <p className={styles.note}>
              En servidor la instantánea es <code>null</code> y el componente no renderiza nada. En
              el cliente se resuelve el destino y se llama a <code>createPortal</code>.
            </p>
          </article>

          <article className={styles.card}>
            <h3>Qué incluye este ejemplo</h3>
            <ul className={styles.featureList}>
              <li>Raíces de portal declaradas en el layout raíz de App Router.</li>
              <li>Modal con diálogo nativo: foco atrapado, Escape y devolución de foco.</li>
              <li>Pila de modales, toasts con región viva y cierre temporizado.</li>
              <li>Demostración interactiva de propagación de eventos.</li>
              <li>Pruebas unitarias con Vitest, E2E con Playwright y auditoría axe.</li>
            </ul>
            <p className={styles.note}>
              ¿Buscas el caso de un modal con URL propia y HTML renderizado en servidor? Está en{" "}
              <a
                className={styles.textLink}
                href="https://github.com/igormclven/with-portals-ssr"
                target="_blank"
                rel="noopener noreferrer"
              >
                with-portals-ssr
              </a>
              .
            </p>
          </article>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>Portal Lab · ejemplo educativo de portales en React</span>
        <div className={styles.footerLinks}>
          <a
            className={styles.textLink}
            href="https://react.dev/reference/react-dom/createPortal"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentación de createPortal
          </a>
          <a
            className={styles.textLink}
            href="https://github.com/igormclven/with-portals"
            target="_blank"
            rel="noopener noreferrer"
          >
            Repositorio
          </a>
        </div>
      </footer>
    </main>
  );
}
