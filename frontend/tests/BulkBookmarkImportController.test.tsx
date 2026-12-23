import { act, renderHook, waitFor } from "@testing-library/react";
import * as XLSX from "xlsx";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useBulkBookmarkImportController } from "../src/pages/Dashboard/use-bulk-bookmark-import-controller";

const { createBulkBookmarks } = vi.hoisted(() => ({
  createBulkBookmarks: vi.fn(),
}));

vi.mock("../src/api/bookmark-api", () => ({
  useCreateBulkBookmarksMutation: () => [
    createBulkBookmarks,
    { isLoading: false },
  ],
}));

describe("bulk bookmark import failure", () => {
  beforeEach(() => {
    createBulkBookmarks.mockReset();
  });

  it("shows its existing failure message and no successful imported count", async () => {
    createBulkBookmarks.mockReturnValue({
      unwrap: async () => {
        throw new Error("endpoint unavailable");
      },
    });

    const { result } = renderHook(() => useBulkBookmarkImportController());
    const worksheet = XLSX.utils.aoa_to_sheet([
      ["Title", "URL", "Priority"],
      ["Imported title", "https://example.com", "low"],
    ]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Bookmarks");
    const fileContent = XLSX.write(workbook, {
      type: "array",
      bookType: "xlsx",
    });
    const file = {
      name: "bookmarks.xlsx",
      arrayBuffer: async () => fileContent,
    };
    const event = {
      target: {
        files: [file],
        value: "bookmarks.xlsx",
      },
    };

    await act(async () => {
      await result.current.handleFileChange(
        event as unknown as Parameters<
          typeof result.current.handleFileChange
        >[0],
      );
    });

    expect(result.current.validCount).toBe(1);

    await act(async () => {
      await result.current.handleImport();
    });

    await waitFor(() => {
      expect(result.current.uploadError).toBe("Import failed. Please try again.");
    });
    expect(result.current.importedCount).toBeNull();
    expect(createBulkBookmarks).toHaveBeenCalledWith({
      bookmarks: [
        expect.objectContaining({
          title: "Imported title",
          priority: "medium",
        }),
      ],
    });
  });
});
