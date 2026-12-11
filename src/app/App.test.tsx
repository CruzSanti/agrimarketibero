import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/");
});
describe("navegacion y flujo de compra", () => {
  it("permite abrir resultados y detalle del producto", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Explorar productos" }));
    expect(screen.getByText("Encuentra lo mejor de tu región")).toBeTruthy();
    fireEvent.click(
      screen.getAllByRole("button", { name: "Solicitar compra" })[0],
    );
    expect(screen.getByText("Detalle del producto")).toBeTruthy();
  });
  it("valida el registro sin datos", () => {
    window.history.replaceState({}, "", "/registro");
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Crear cuenta" }));
    expect(screen.getByRole("alert").textContent).toContain("Revisa tu nombre");
  });
});
