import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { describe, expect, it, vi } from "vitest";
import { SearchBar } from "../SearchBar";

describe("SearchBar", () => {
  describe("Accessibility", () => {
    it("should have proper ARIA labels", () => {
      render(<SearchBar onSearch={vi.fn()} />);

      const input = screen.getByRole("searchbox");
      expect(input).toHaveAttribute("aria-label", "Search for movies");
    });

    it("should have visible label for screen readers", () => {
      render(<SearchBar onSearch={vi.fn()} />);

      const label = screen.getByText("Search for movies");
      expect(label).toBeInTheDocument();
    });

    it("should be keyboard accessible", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByRole("searchbox");
      await user.tab();
      expect(input).toHaveFocus();
    });

    it("should have proper focus styles", () => {
      render(<SearchBar onSearch={vi.fn()} />);

      const input = screen.getByRole("searchbox");
      expect(input).toHaveClass("focus:outline-none", "focus:ring-2");
    });
  });

  describe("User Interaction", () => {
    it("should call onSearch when user types", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByRole("searchbox");
      await user.type(input, "Inception");

      expect(onSearch).toHaveBeenCalledWith("Inception");
    });

    it("should display the current search value", async () => {
      const user = userEvent.setup();
      render(<SearchBar onSearch={vi.fn()} />);

      const input = screen.getByRole("searchbox");
      await user.type(input, "Matrix");

      expect(input).toHaveValue("Matrix");
    });

    it("should clear search when clear button is clicked", async () => {
      const user = userEvent.setup();
      const onSearch = vi.fn();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByRole("searchbox");
      await user.type(input, "Avatar");

      const clearButton = screen.getByRole("button", { name: /clear search/i });
      await user.click(clearButton);

      expect(input).toHaveValue("");
      expect(onSearch).toHaveBeenCalledWith("");
    });

    it("should only show clear button when there is text", async () => {
      const user = userEvent.setup();
      render(<SearchBar onSearch={vi.fn()} />);

      expect(
        screen.queryByRole("button", { name: /clear search/i }),
      ).not.toBeInTheDocument();

      const input = screen.getByRole("searchbox");
      await user.type(input, "T");

      expect(
        screen.getByRole("button", { name: /clear search/i }),
      ).toBeInTheDocument();
    });
  });

  describe("Placeholder", () => {
    it("should show default placeholder", () => {
      render(<SearchBar onSearch={vi.fn()} />);

      const input = screen.getByRole("searchbox");
      expect(input).toHaveAttribute("placeholder", "Search movies by title...");
    });

    it("should show custom placeholder when provided", () => {
      render(
        <SearchBar onSearch={vi.fn()} placeholder="Find your favorite movie" />,
      );

      const input = screen.getByRole("searchbox");
      expect(input).toHaveAttribute("placeholder", "Find your favorite movie");
    });
  });
});
