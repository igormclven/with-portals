import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BubblingDemo } from "@/components/bubbling-demo";

describe("BubblingDemo", () => {
  it("bubbles a click from the portal back to its React parent", () => {
    render(<BubblingDemo />);

    const portalButton = screen.getByRole("button", { name: "Botón dentro del portal" });
    expect(document.getElementById("bubble-root")).toContainElement(portalButton);
    expect(screen.getByTestId("parent-clicks")).toHaveTextContent("0");
    expect(screen.getByTestId("button-clicks")).toHaveTextContent("0");

    fireEvent.click(portalButton);

    expect(screen.getByTestId("parent-clicks")).toHaveTextContent("1");
    expect(screen.getByTestId("button-clicks")).toHaveTextContent("1");
  });
});
