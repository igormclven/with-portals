import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Modal } from "@/components/modal";

function ModalHarness() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir
      </button>
      {open ? (
        <Modal title="Demo" description="Descripción del modal" onClose={() => setOpen(false)}>
          <p>Contenido interno</p>
        </Modal>
      ) : null}
    </>
  );
}

beforeEach(() => {
  const root = document.createElement("div");
  root.id = "modal-root";
  document.body.append(root);
});

afterEach(() => {
  document.getElementById("modal-root")?.remove();
});

describe("Modal", () => {
  it("opens a native dialog in #modal-root and restores focus on close", () => {
    render(<ModalHarness />);
    const trigger = screen.getByRole("button", { name: "Abrir" });

    trigger.focus();
    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog", { name: "Demo" });
    expect(dialog).toHaveAttribute("open");
    expect(dialog).toHaveAttribute("aria-describedby");
    expect(document.getElementById("modal-root")).toContainElement(dialog);
    expect(screen.getByText("Contenido interno")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Cerrar modal" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it("closes on cancel (Escape) and on backdrop click", () => {
    render(<ModalHarness />);
    const trigger = screen.getByRole("button", { name: "Abrir" });

    fireEvent.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Demo" });
    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    const reopened = screen.getByRole("dialog", { name: "Demo" });
    fireEvent.click(reopened);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not close when clicking inside the panel", () => {
    render(<ModalHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));

    fireEvent.click(screen.getByText("Contenido interno"));
    expect(screen.getByRole("dialog", { name: "Demo" })).toBeInTheDocument();
  });
});
