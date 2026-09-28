import { zodResolver } from "@hookform/resolvers/zod";
import type { ChangeEvent, MouseEvent } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { SelectChangeEvent } from "@mui/material/Select";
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
import {
  useCreateTagMutation,
  useDeleteTagMutation,
  useGetTagsQuery,
  useUpdateTagMutation,
  type Tag,
} from "../../api/tag-api";

export const useDashboardController = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingBookmarkId, setEditingBookmarkId] = useState<number | null>(
    null,
  );
  const [tagDraft, setTagDraft] = useState("");
  const [editingTagId, setEditingTagId] = useState<number | null>(null);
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
  const [createTag] = useCreateTagMutation();
  const [updateTag] = useUpdateTagMutation();
  const [deleteTag] = useDeleteTagMutation();
  const { data, isLoading, isError } = useGetBookmarksQuery({
    search: searchQuery,
    sort: `${sortBy}:${sortOrder}`,
    page,
    limit,
  });
  const bookmarks = data?.data ?? [];
  const {
    data: tagData,
    isLoading: isTagsLoading,
    isError: isTagsError,
  } = useGetTagsQuery();
  const tags = tagData?.data ?? [];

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

  const resetTagForm = () => {
    setTagDraft("");
    setEditingTagId(null);
  };

  const handleTagSubmit = async () => {
    const name = tagDraft.trim();

    if (!name) {
      return;
    }

    if (editingTagId === null) {
      await createTag({ name }).unwrap();
    } else {
      await updateTag({ id: editingTagId, name }).unwrap();
    }

    resetTagForm();
  };

  const handleTagEdit = (tag: Tag) => {
    setTagDraft(tag.name);
    setEditingTagId(tag.id);
  };

  const handleTagDelete = async (tagId: number) => {
    await deleteTag(tagId).unwrap();

    if (editingTagId === tagId) {
      resetTagForm();
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handleSearchInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    handleSearchChange(event.target.value);
  };

  const handleSortByChange = (value: typeof sortBy) => {
    setSortBy(value);
    setPage(1);
  };

  const handleSortBySelectChange = (
    event: SelectChangeEvent<typeof sortBy>,
  ) => {
    handleSortByChange(event.target.value as typeof sortBy);
  };

  const handleSortOrderChange = (value: typeof sortOrder) => {
    setSortOrder(value);
    setPage(1);
  };

  const handleSortOrderSelectChange = (
    event: SelectChangeEvent<typeof sortOrder>,
  ) => {
    handleSortOrderChange(event.target.value as typeof sortOrder);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
  };

  const handlePaginationChange = (
    _event: ChangeEvent<unknown>,
    nextPage: number,
  ) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    handlePageChange(nextPage);
  };

  const handleBookmarkVisit = async (
    bookmark: Bookmark,
    event: MouseEvent<HTMLAnchorElement>,
  ) => {
    event.preventDefault();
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

  const handleFormSubmit = form.handleSubmit(handleSubmit);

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
    handleTagSubmit,
    handleTagEdit,
    handleTagDelete,
    handleSearchChange,
    handleSortByChange,
    handleSortOrderChange,
    handlePageChange,
    handleBookmarkVisit,
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handlePaginationChange,
    handleBookmarkSubmit: handleSubmit,
    register: form.register,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    handleFormSubmit,
    tags,
    isTagsLoading,
    isTagsError,
    tagDraft,
    editingTagId,
    setTagDraft,
    resetTagForm,
  };
};
