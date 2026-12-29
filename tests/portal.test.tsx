import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Portal } from "@/components/portal";

afterEach(() => {
  document.getElementById("portal-test-target")?.remove();
});

describe("Portal", () => {
  it("renders children into an explicit DOM target", () => {
    const target = document.createElement("div");
    target.id = "portal-test-target";
    document.body.append(target);

    render(
      <Portal container={target}>
        <p>Contenido-portal</p>
      </Portal>,
    );

    expect(screen.getByText("Contenido-portal").parentElement).toBe(target);
  });

  it("resolves a target by id", () => {
    const target = document.createElement("div");
    target.id = "portal-test-target";
    document.body.append(target);

    render(
      <Portal container="portal-test-target">
        <span>Por-id</span>
      </Portal>,
    );

    expect(target).toContainElement(screen.getByText("Por-id"));
  });

  it("renders nothing when the target does not exist", () => {
    render(
      <Portal container="no-existe">
        <p>Fantasma</p>
      </Portal>,
    );

    expect(screen.queryByText("Fantasma")).not.toBeInTheDocument();
  });
});
