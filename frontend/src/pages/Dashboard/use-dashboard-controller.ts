import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  createBookmarkSchema,
  type CreateBookmarkType,
} from "../../../../shared";
import {
  useCreateBookmarkMutation,
  useGetBookmarksQuery,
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

  const form = useForm<CreateBookmarkType>({
    resolver: zodResolver(createBookmarkSchema),
  });
  const [createBookmark] = useCreateBookmarkMutation();
  const [updateBookmark] = useUpdateBookmarkMutation();
  const { data, isLoading, isError } = useGetBookmarksQuery({
    search: searchQuery,
    sort: `${sortBy}:${sortOrder}`,
  });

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

  const handleSubmit = async (data: CreateBookmarkType) => {
    if (editingBookmarkId === null) {
      await createBookmark(data).unwrap();
    } else {
      await updateBookmark({ id: editingBookmarkId, data }).unwrap();
    }

    handleCloseDrawer();
  };

  return {
    bookmarks: data?.data ?? [],
    isLoading,
    isError,
    isDrawerOpen,
    isEditing: editingBookmarkId !== null,
    searchQuery,
    sortBy,
    sortOrder,
    setSearchQuery,
    setSortBy,
    setSortOrder,
    handleCreate,
    handleEdit,
    handleCloseDrawer,
    handleBookmarkSubmit: handleSubmit,
    ...form,
  };
};
