# Portal Lab · with-portals

Ejemplo modernizado de [`with-portals`](https://github.com/igormclven/with-portals) para **Next.js 16 App Router**, **React 19** y **TypeScript 7**. Mantiene el objetivo del ejemplo original —mostrar `createPortal`— y lo convierte en un pequeño laboratorio interactivo con modal accesible, modales anidados, notificaciones apiladas y propagación de eventos.

## Stack

- Node.js `26.14.0` y npm `12.2.3`
- Next.js `16.5.3` con App Router y Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` en modo estricto
- CSS Modules con tokens propios y modo claro/oscuro automático
- Vitest, Testing Library, Oxlint, Oxfmt, Playwright y `@axe-core/playwright`

## Funcionalidades

- **Portal seguro para SSR:** el componente `Portal` usa `useSyncExternalStore` para devolver `null` en servidor y resolver el nodo destino en cliente. No hay errores de hidratación ni acceso a `document` durante el render del servidor.
- **Modal accesible:** `<dialog>` nativo montado con `createPortal` en `#modal-root`; atrapa el foco, cierra con Escape, botón o backdrop, bloquea el scroll y devuelve el foco al disparador.
- **Modales anidados:** dos diálogos en la misma pila respetan el orden de apertura; Escape cierra solo el superior.
- **Notificaciones apiladas:** un proveedor cliente envía toasts a `#toast-root` con región viva, cierre manual y autocierre a los 5 segundos.
- **Event bubbling:** un botón montado en `#bubble-root` demuestra que los eventos sintéticos de React siguen el árbol de componentes y llegan al padre aunque en el DOM estén separados.
- **Diseño responsive:** tema claro/oscuro con `prefers-color-scheme`, sin fuentes ni imágenes externas, y respeto a `prefers-reduced-motion`.
- **Accesibilidad:** etiquetas en español, foco visible, roles nativos y auditoría automática con axe.

## Empezar

```bash
nvm use
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para servir el build de producción:

```bash
npm run build
npm run start
```

## Scripts

| Script                 | Descripción                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Servidor de desarrollo con Turbopack.                            |
| `npm run build`        | Build de producción.                                             |
| `npm run start`        | Sirve el build de producción.                                    |
| `npm run typecheck`    | Genera tipos de rutas y ejecuta TypeScript sin emitir archivos.  |
| `npm run lint`         | Oxlint con reglas de TypeScript, React, Next.js y accesibilidad. |
| `npm run format`       | Aplica Oxfmt.                                                    |
| `npm run format:check` | Comprueba el formato sin escribir.                               |
| `npm test`             | Pruebas unitarias y de componentes con Vitest.                   |
| `npm run test:watch`   | Vitest en modo observador.                                       |
| `npm run test:e2e`     | Playwright contra un build de producción en Chromium.            |
| `npm run audit`        | Auditoría de dependencias con nivel moderado.                    |
| `npm run check`        | Formato, lint, tipos, pruebas y build.                           |

## Estructura

```text
src/
  app/
    layout.tsx             # Metadatos, ToastProvider y raíces #modal-root / #toast-root
    page.tsx               # Showcase y explicación de portales
    globals.css            # Tokens de color, tema claro/oscuro y scroll lock
    page.module.css        # Estilos de la página y las demos
    not-found.tsx          # 404 personalizada
    error.tsx              # Error boundary cliente
    icon.svg               # Icono de la aplicación
  components/
    portal.tsx             # Portal hidratación-segura con createPortal
    modal.tsx              # Modal accesible con <dialog> nativo
    toast.tsx              # ToastProvider, hook useToast y viewport con portal
    modal-demo.tsx         # Demo de modal
    nested-modal-demo.tsx  # Demo de modales anidados
    toast-demo.tsx         # Demo de notificaciones
    bubbling-demo.tsx      # Demo de propagación de eventos
    overlays.module.css    # Estilos de diálogos y toasts
  lib/
    portal-targets.ts      # IDs de los destinos de portal
tests/                     # Pruebas unitarias y de componentes
e2e/                       # Pruebas de navegador y accesibilidad
```

## Cómo funciona el portal

Las raíces `#modal-root` y `#toast-root` se declaran una sola vez en `app/layout.tsx`, fuera del flujo principal. `Portal` recibe un ID o un elemento DOM y resuelve el destino en cliente:

```tsx
"use client";

const subscribe = () => () => {};
const getServerSnapshot = () => null;

export function Portal({ children, container }) {
  const getSnapshot = useCallback(() => {
    if (typeof document === "undefined") return null;
    return typeof container === "string" ? document.getElementById(container) : container;
  }, [container]);

  const target = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return target ? createPortal(children, target) : null;
}
```

En servidor la instantánea es `null`, así que el HTML inicial no contiene el portal y la hidratación coincide. En el cliente, React resuelve el destino y mueve los hijos al contenedor correspondiente sin sacarlos del árbol de React.

## Pruebas

```bash
npm run check
npm run test:e2e
```

- **Vitest + Testing Library:** render de `Portal` por ID y por elemento, destino inexistente, apertura y cierre de `Modal`, Escape, backdrop, devolución de foco, toasts apilados, autocierre con temporizadores y bubbling de eventos.
- **Playwright:** carga sin errores de consola, flujo completo del modal con foco y scroll lock, modales anidados, toasts, bubbling, responsive a 375 px y auditoría axe sin violaciones graves o críticas.

## Migración realizada

| Antes (2022)                                             | Ahora                                                     |
| -------------------------------------------------------- | --------------------------------------------------------- |
| Pages Router (`pages/_document.js`, `pages/index.js`)    | App Router (`src/app/layout.tsx`, `src/app/page.tsx`)     |
| React 17 y JavaScript sin tipos                          | React 19 y TypeScript 7 estricto                          |
| `next: "latest"` sin lockfile                            | `next@16.5.3` fijado con `package-lock.json`              |
| `ClientOnlyPortal` con `useState` + `useEffect`          | `Portal` con `useSyncExternalStore`                       |
| Modal con `<div>` y estilos `styled-jsx`                 | `<dialog>` nativo, CSS Modules y gestión completa de foco |
| Sin toasts, sin anidamiento ni demos de eventos          | Toasts, modales anidados y laboratorio de event bubbling  |
| Sin lint, formato, pruebas ni accesibilidad automatizada | Oxlint, Oxfmt, Vitest, Testing Library, Playwright y axe  |

## Límites

Es una demo educativa sin backend, autenticación ni persistencia. Los toasts viven en memoria y se reinician al recargar. El cierre automático está pensado para ilustrar regiones vivas; en un producto real convendría ofrecer más tiempo o desactivarlo según el contexto.

Para el caso de un modal con URL propia y contenido renderizado en servidor, consulta el repo hermano [`with-portals-ssr`](https://github.com/igormclven/with-portals-ssr).

Basado en el ejemplo oficial [`examples/with-portals`](https://github.com/vercel/next.js/tree/canary/examples/with-portals) de Next.js.
