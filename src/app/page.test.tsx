import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PublicPages } from "@/components/public-pages";

describe("VaultSpace foundation", () => {
  it("renders the public Explore sections in the approved order", () => {
    render(<PublicPages segments={[]} />);

    expect(screen.getByRole("heading", { name: "Your Space. Your Data. Your Control." })).toBeInTheDocument();
    const featured = screen.getByRole("heading", { name: "Featured public content" });
    const categories = screen.getByRole("heading", { name: "Browse by category" });
    const recent = screen.getByRole("heading", { name: "Recently published" });
    const collections = screen.getByRole("heading", { name: "Public collections" });
    expect(featured.compareDocumentPosition(categories) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(categories.compareDocumentPosition(recent) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(recent.compareDocumentPosition(collections) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("applies query and type passed from the Public Files URL", () => {
    render(<PublicPages segments={["files"]} query="research" type="Document" />);

    expect(screen.getByRole("link", { name: /File Discovery Research\.docx/ })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Quarterly Performance Report\.pdf/ })).not.toBeInTheDocument();
  });
});
