import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PublicPages } from "@/components/public-pages";

describe("VaultSpace foundation", () => {
  it("renders the public Explore page", () => {
    render(<PublicPages segments={[]} />);

    expect(
      screen.getByRole("heading", { name: "Find useful files, guides and resources" }),
    ).toBeInTheDocument();
  });
});
