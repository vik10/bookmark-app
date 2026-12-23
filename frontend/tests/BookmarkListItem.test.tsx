import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import BookmarkListItem from "../src/pages/Dashboard/BookmarkListItem";
import type { Bookmark } from "../src/api/bookmark-api";

const baseBookmark = (priority: Bookmark["priority"], title: string): Bookmark => ({
  id: 1,
  title,
  url: "https://example.com",
  description: "",
  is_owner: true,
  is_read: false,
  priority,
  tags: [],
});

describe("BookmarkListItem priority badge", () => {
  it("renders visible text and accessible names for all priority levels", () => {
    const { rerender } = render(
      <BookmarkListItem
        bookmark={baseBookmark("high", "High bookmark")}
        isSelected={false}
        isBulkDeleting={false}
        onSelectionChange={() => undefined}
        onEdit={() => undefined}
        onDelete={() => undefined}
        onVisit={() => undefined}
        onShare={() => undefined}
      />,
    );

    expect(screen.getByText("High")).toBeVisible();
    expect(screen.getByLabelText("Priority: High")).toBeVisible();

    rerender(
      <BookmarkListItem
        bookmark={baseBookmark("medium", "Medium bookmark")}
        isSelected={false}
        isBulkDeleting={false}
        onSelectionChange={() => undefined}
        onEdit={() => undefined}
        onDelete={() => undefined}
        onVisit={() => undefined}
        onShare={() => undefined}
      />,
    );
    expect(screen.getByText("Medium")).toBeVisible();
    expect(screen.getByLabelText("Priority: Medium")).toBeVisible();

    rerender(
      <BookmarkListItem
        bookmark={baseBookmark("low", "Low bookmark")}
        isSelected={false}
        isBulkDeleting={false}
        onSelectionChange={() => undefined}
        onEdit={() => undefined}
        onDelete={() => undefined}
        onVisit={() => undefined}
        onShare={() => undefined}
      />,
    );
    expect(screen.getByText("Low")).toBeVisible();
    expect(screen.getByLabelText("Priority: Low")).toBeVisible();
  });
});
