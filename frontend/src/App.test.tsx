import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import App from "./App";

const stylesheetSource = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");

describe("foundation shell", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
    document.getElementById("foundation-test-styles")?.remove();
    const style = document.createElement("style");
    style.id = "foundation-test-styles";
    style.textContent = stylesheetSource.replace('@import "tailwindcss";', "");
    document.head.appendChild(style);
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response(JSON.stringify({ status: "ok" }), { status: 200 }))),
    );
  });

  it("renders the local-first shell without presenting lessons as published", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Um lugar calmo para começar." })).toBeInTheDocument();
    expect(screen.getByText("Nenhuma aula publicada nesta etapa")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Navegação principal" })).toBeInTheDocument();
  });

  it("changes section and persists the selected theme", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Academy Currículo" }));
    fireEvent.click(screen.getByRole("button", { name: "Ativar tema escuro" }));

    expect(screen.getByText("Foundation / Academy")).toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(window.localStorage.getItem("francais-academy.theme")).toBe("dark");
  });

  it("changes the visual tokens when the theme changes", () => {
    render(<App />);

    expect(document.documentElement.dataset.theme).toBe("light");
    const lightStyles = getComputedStyle(document.querySelector(".theme-toggle")!);
    const lightSurface = lightStyles.getPropertyValue("background-color");
    const lightBorder = lightStyles.getPropertyValue("border-top-color");

    expect(lightSurface).toBe("#ffffff");
    expect(lightBorder).toBe("#d3e1df");

    fireEvent.click(screen.getByRole("button", { name: "Ativar tema escuro" }));

    const darkStyles = getComputedStyle(document.querySelector(".theme-toggle")!);
    const darkSurface = darkStyles.getPropertyValue("background-color");
    const darkBorder = darkStyles.getPropertyValue("border-top-color");

    expect(darkSurface).toBe("#142734");
    expect(darkBorder).toBe("#2b4654");
    expect(darkSurface).not.toBe(lightSurface);
    expect(darkBorder).not.toBe(lightBorder);
  });

  it("restores the saved theme after the application is remounted", () => {
    const firstRender = render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Ativar tema escuro" }));
    firstRender.unmount();
    render(<App />);

    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(screen.getByRole("button", { name: "Ativar tema claro" })).toBeInTheDocument();
    expect(getComputedStyle(document.querySelector(".theme-toggle")!).getPropertyValue("background-color")).toBe("#142734");
  });
});
