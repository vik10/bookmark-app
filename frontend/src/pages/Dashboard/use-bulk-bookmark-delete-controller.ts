import { useState } from "react";
import {
  useDeleteBulkReadBookmarksMutation,
  type Bookmark,
} from "../../api/bookmark-api";

export const useBulkBookmarkDeleteController = (
  bookmarks: Bookmark[],
  page: number,
  goToPreviousPage: () => void,
) => {
  const [selectedBookmarkIds, setSelectedBookmarkIds] = useState<number[]>([]);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [error, setError] = useState("");
  const [deleteBookmarks, { isLoading: isDeleting }] =
    useDeleteBulkReadBookmarksMutation();

  const clearSelection = () => setSelectedBookmarkIds([]);

  const toggleSelection = (bookmarkId: number) => {
    setSelectedBookmarkIds((current) =>
      current.includes(bookmarkId)
        ? current.filter((id) => id !== bookmarkId)
        : [...current, bookmarkId],
    );
  };

  const toggleSelectAllRead = () => {
    const readIds = bookmarks
      .filter((bookmark) => bookmark.is_read)
      .map((bookmark) => bookmark.id);
    setSelectedBookmarkIds((current) =>
      readIds.length > 0 && readIds.every((id) => current.includes(id))
        ? []
        : readIds,
    );
  };

  const confirmDelete = async () => {
    if (selectedBookmarkIds.length === 0) return;

    setError("");
    try {
      await deleteBookmarks({ bookmarkIds: selectedBookmarkIds }).unwrap();
      const shouldGoToPreviousPage =
        page > 1 && selectedBookmarkIds.length === bookmarks.length;
      clearSelection();
      setIsConfirmOpen(false);
      if (shouldGoToPreviousPage) goToPreviousPage();
    } catch {
      setError("Bulk delete failed. Refresh the list and try again.");
    }
  };

  return {
    selectedBookmarkIds,
    isConfirmOpen,
    setIsConfirmOpen,
    isDeleting,
    error,
    clearSelection,
    toggleSelection,
    toggleSelectAllRead,
    confirmDelete,
  };
};
