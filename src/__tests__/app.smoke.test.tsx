import { beforeEach, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "@/App";

beforeEach(() => localStorage.clear());

test("renders the builder and the seeded review panel without crashing", () => {
  render(<App />);

  // Review panel heading + a seeded product + the totals section.
  expect(screen.getByText("Your security system")).toBeInTheDocument();
  expect(screen.getAllByText("Wyze Cam v4").length).toBeGreaterThan(0);
  expect(screen.getByText("Total")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Checkout" })).toBeInTheDocument();
});
