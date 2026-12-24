import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router";
import { describe, expect, it, vi } from "vitest";
import ProtectedLayout from "../../core/router/ProtectedLayout";
import Tutorials from "./Tutorials";

vi.mock("../../hooks/use-auth", () => ({
  useAuth: () => ({
    isAuthenticated: true,
    isLoading: false,
  }),
}));

vi.mock("../../components", () => ({
  Header: () => <header>App Header</header>,
}));

describe("Tutorials route", () => {
  it("renders exactly one welcome message below the shared header", () => {
    render(
      <MemoryRouter initialEntries={["/tutorials"]}>
        <Routes>
          <Route element={<ProtectedLayout />}>
            <Route path="/tutorials" element={<Tutorials />} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    const messages = screen.getAllByText(
      "Welcome to Zerovity Factory vikasssss",
    );
    const header = screen.getByRole("banner");
    const main = screen.getByRole("main");

    expect(messages).toHaveLength(1);
    expect(header.compareDocumentPosition(main)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(document.body.textContent).not.toContain("App Header;");
  });

  it("uses a visible full-width responsive layout at desktop and mobile widths", () => {
    for (const viewportWidth of [1440, 390]) {
      window.innerWidth = viewportWidth;
      window.dispatchEvent(new Event("resize"));

      const view = render(<Tutorials />);
      const messages = screen.getAllByText(
        "Welcome to Zerovity Factory vikasssss",
      );
      const heading = screen.getByRole("heading", {
        name: "Welcome to Zerovity Factory vikasssss",
      });
      const main = screen.getByRole("main");

      expect(messages).toHaveLength(1);
      expect(main).toHaveStyle({ width: "100%" });
      expect(heading).toBeVisible();

      view.unmount();
    }
  });
});
