import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ToastProvider, useToast } from "@/components/toast";

function Trigger() {
  const { toast } = useToast();

  return (
    <>
      <button type="button" onClick={() => toast({ title: "Aviso uno", description: "Detalle" })}>
        Lanzar uno
      </button>
      <button
        type="button"
        onClick={() => {
          toast({ title: "Aviso A" });
          toast({ title: "Aviso B" });
          toast({ title: "Aviso C" });
        }}
      >
        Lanzar tres
      </button>
    </>
  );
}

beforeEach(() => {
  vi.useFakeTimers();
  const root = document.createElement("div");
  root.id = "toast-root";
  document.body.append(root);
});

afterEach(() => {
  vi.useRealTimers();
  document.getElementById("toast-root")?.remove();
});

describe("ToastProvider", () => {
  it("renders toasts through the portal and auto-dismisses them", () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Lanzar uno" }));
    expect(screen.getByRole("status")).toHaveTextContent("Aviso uno");
    expect(document.getElementById("toast-root")).toContainElement(screen.getByRole("status"));

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("stacks toasts and allows manual dismissal", () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Lanzar tres" }));
    expect(screen.getAllByRole("status")).toHaveLength(3);

    fireEvent.click(screen.getByRole("button", { name: "Cerrar notificación: Aviso B" }));
    expect(screen.getAllByRole("status")).toHaveLength(2);
    expect(screen.queryByText("Aviso B")).not.toBeInTheDocument();
  });

  it("throws when useToast is used outside the provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Trigger />)).toThrow("useToast debe usarse dentro de ToastProvider");
    consoleError.mockRestore();
  });
});
