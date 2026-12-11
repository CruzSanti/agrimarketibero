import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import App from "./App";
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/publicar");
});
afterEach(() => cleanup());
describe("publicación de producto", () => {
  it("muestra los controles de la referencia y valida los datos", () => {
    render(<App />);
    expect(
      screen.getByRole("button", { name: "Tomar o subir foto" }),
    ).toBeTruthy();
    expect(screen.getByLabelText("Unidad")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Publicar producto" }));
    expect(screen.getByRole("alert").textContent).toContain("precio");
  });
  it("publica un producto local y lo muestra en resultados", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Nombre del producto"), {
      target: { value: "Cebolla campesina" },
    });
    fireEvent.change(screen.getByLabelText("Precio (COP)"), {
      target: { value: "4200" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Publicar producto" }));
    expect(screen.getByText("Cebolla campesina")).toBeTruthy();
  });
});
