import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  createBookmarkSchema,
  type CreateBookmarkType,
} from "../../../../shared";
import {
  useCreateBookmarkMutation,
  useDeleteBookmarkMutation,
  useGetBookmarksQuery,
  useMarkBookmarkAsReadMutation,
  useUpdateBookmarkMutation,
  type Bookmark,
} from "../../api/bookmark-api";

export const useDashboardController = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingBookmarkId, setEditingBookmarkId] = useState<number | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "created_at" | "url" | "id">(
    "created_at",
  );
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const limit = 10;

  const form = useForm<CreateBookmarkType>({
    resolver: zodResolver(createBookmarkSchema),
  });
  const [createBookmark] = useCreateBookmarkMutation();
  const [updateBookmark] = useUpdateBookmarkMutation();
  const [markBookmarkAsRead] = useMarkBookmarkAsReadMutation();
  const [deleteBookmark] = useDeleteBookmarkMutation();
  const { data, isLoading, isError } = useGetBookmarksQuery({
    search: searchQuery,
    sort: `${sortBy}:${sortOrder}`,
    page,
    limit,
  });
  const bookmarks = data?.data ?? [];

  const handleCreate = () => {
    form.reset({ title: "", url: "", description: "" });
    setEditingBookmarkId(null);
    setIsDrawerOpen(true);
  };

  const handleEdit = (bookmark: Bookmark) => {
    form.reset({
      title: bookmark.title,
      url: bookmark.url,
      description: bookmark.description || "",
    });
    setEditingBookmarkId(bookmark.id);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setEditingBookmarkId(null);
    form.reset();
  };

  const handleDelete = async (bookmarkId: number) => {
    await deleteBookmark(bookmarkId).unwrap();

    if (page > 1 && bookmarks.length === 1) {
      setPage((currentPage) => currentPage - 1);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handleSortByChange = (value: typeof sortBy) => {
    setSortBy(value);
    setPage(1);
  };

  const handleSortOrderChange = (value: typeof sortOrder) => {
    setSortOrder(value);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
  };

  const handleBookmarkVisit = async (bookmark: Bookmark) => {
    window.open(bookmark.url, "_blank", "noopener,noreferrer");
    await markBookmarkAsRead(bookmark.id).unwrap();
  };

  const handleSubmit = async (data: CreateBookmarkType) => {
    if (editingBookmarkId === null) {
      await createBookmark(data).unwrap();
    } else {
      await updateBookmark({ id: editingBookmarkId, data }).unwrap();
    }

    handleCloseDrawer();
  };

  return {
    bookmarks,
    isLoading,
    isError,
    isDrawerOpen,
    isEditing: editingBookmarkId !== null,
    searchQuery,
    sortBy,
    sortOrder,
    page,
    limit,
    hasNextPage: bookmarks.length === limit,
    handleCreate,
    handleEdit,
    handleCloseDrawer,
    handleDelete,
    handleSearchChange,
    handleSortByChange,
    handleSortOrderChange,
    handlePageChange,
    handleBookmarkVisit,
    handleBookmarkSubmit: handleSubmit,
    ...form,
  };
};
