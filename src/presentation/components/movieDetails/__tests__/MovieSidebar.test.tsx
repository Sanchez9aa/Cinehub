import { render, screen } from "@testing-library/react";
import React from "react";
import { describe, expect, it } from "vitest";
import { MovieSidebar } from "@/presentation/components/movieDetails/MovieSidebar";
import type { MovieSidebarProps } from "@/presentation/components/movieDetails/types";

describe("MovieSidebar", () => {
  const mockProps: MovieSidebarProps = {
    status: "Released",
    releaseDate: "1999-03-31",
    runtime: 136,
    budget: 63000000,
    revenue: 467222824,
    voteCount: 24856,
    genres: [
      { id: 28, name: "Action" },
      { id: 878, name: "Science Fiction" },
    ],
  };

  it("renders all movie details correctly", () => {
    render(<MovieSidebar {...mockProps} />);

    expect(screen.getByText("Movie Details")).toBeInTheDocument();
    expect(screen.getByText("Released")).toBeInTheDocument();
    expect(screen.getByText("March 31, 1999")).toBeInTheDocument();
    expect(screen.getByText("136 minutes")).toBeInTheDocument();
    expect(screen.getByText("$63,000,000")).toBeInTheDocument();
    expect(screen.getByText("$467,222,824")).toBeInTheDocument();
    expect(screen.getByText("24,856")).toBeInTheDocument();
  });

  it("does not show budget when it is 0", () => {
    const propsWithNoBudget = { ...mockProps, budget: 0 };

    render(<MovieSidebar {...propsWithNoBudget} />);

    expect(screen.queryByText("Budget:")).not.toBeInTheDocument();
  });

  it("does not show revenue when it is 0", () => {
    const propsWithNoRevenue = { ...mockProps, revenue: 0 };

    render(<MovieSidebar {...propsWithNoRevenue} />);

    expect(screen.queryByText("Revenue:")).not.toBeInTheDocument();
  });

  it("renders genre badges correctly", () => {
    render(<MovieSidebar {...mockProps} />);

    expect(screen.getByText("Genres")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
    expect(screen.getByText("Science Fiction")).toBeInTheDocument();
  });

  it("applies correct styling to the container", () => {
    render(<MovieSidebar {...mockProps} />);

    const container = screen.getByRole("region");
    expect(container).toHaveClass("bg-white", "rounded-lg", "shadow-md", "p-6");
  });
});
