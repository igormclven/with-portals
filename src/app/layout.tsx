import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ToastProvider } from "@/components/toast";
import { PORTAL_TARGETS } from "@/lib/portal-targets";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portal Lab · Portales en React con Next.js",
  description:
    "Showcase de portales de React en Next.js 16: modal accesible, modales anidados, toasts y event bubbling.",
  icons: "/icon.svg",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>
        <ToastProvider>{children}</ToastProvider>
        <div id={PORTAL_TARGETS.modal} />
        <div id={PORTAL_TARGETS.toast} />
      </body>
    </html>
  );
}
