import { zodResolver } from "@hookform/resolvers/zod";
import type { MouseEvent } from "react";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { Resolver } from "react-hook-form";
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
import { useBookmarkFilters } from "./use-bookmark-filters";
import { useBulkBookmarkImportController } from "./use-bulk-bookmark-import-controller";
import { useBulkBookmarkDeleteController } from "./use-bulk-bookmark-delete-controller";
import { useShareBookmarkController } from "./use-share-bookmark-controller";

export const useDashboardController = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingBookmarkId, setEditingBookmarkId] = useState<number | null>(
    null,
  );
  const [tagDraft, setTagDraft] = useState("");
  const [editingTagId, setEditingTagId] = useState<number | null>(null);
  const bulkImport = useBulkBookmarkImportController();
  const share = useShareBookmarkController();
  const filters = useBookmarkFilters();

  const form = useForm<
    CreateBookmarkType,
    unknown,
    CreateBookmarkType
  >({
    resolver: zodResolver(createBookmarkSchema) as Resolver<
      CreateBookmarkType,
      unknown,
      CreateBookmarkType
    >,
    defaultValues: {
      title: "",
      url: "",
      description: "",
      tagIds: [],
      priority: "medium",
    },
  });
  const selectedTagIds =
    useWatch({
      control: form.control,
      name: "tagIds",
    }) ?? [];
  const [createBookmark] = useCreateBookmarkMutation();
  const [updateBookmark] = useUpdateBookmarkMutation();
  const [markBookmarkAsRead] = useMarkBookmarkAsReadMutation();
  const [deleteBookmark] = useDeleteBookmarkMutation();
  const [createTag] = useCreateTagMutation();
  const [updateTag] = useUpdateTagMutation();
  const [deleteTag] = useDeleteTagMutation();
  const {
    currentData,
    isFetching: isLoading,
    isError,
  } = useGetBookmarksQuery(filters.queryParams);
  const bookmarks = currentData?.data ?? [];
  const bulkDelete = useBulkBookmarkDeleteController(
    bookmarks,
    filters.page,
    filters.goToPreviousPage,
  );
  const {
    data: tagData,
    isLoading: isTagsLoading,
    isError: isTagsError,
  } = useGetTagsQuery();
  const tags = tagData?.data ?? [];

  const handleCreate = () => {
    form.reset({
      title: "",
      url: "",
      description: "",
      tagIds: [],
      priority: "medium",
    });
    setEditingBookmarkId(null);
    setIsDrawerOpen(true);
  };

  const handleEdit = (bookmark: Bookmark) => {
    form.reset({
      title: bookmark.title,
      url: bookmark.url,
      description: bookmark.description || "",
      tagIds: bookmark.tags?.map((tag) => tag.id) ?? [],
      priority: bookmark.priority ?? "medium",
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

    if (filters.page > 1 && bookmarks.length === 1) {
      filters.goToPreviousPage();
    }
  };

  const handleSearchInputChange = (
    ...args: Parameters<typeof filters.handleSearchInputChange>
  ) => {
    bulkDelete.clearSelection();
    filters.handleSearchInputChange(...args);
  };

  const handleSortBySelectChange = (
    ...args: Parameters<typeof filters.handleSortBySelectChange>
  ) => {
    bulkDelete.clearSelection();
    filters.handleSortBySelectChange(...args);
  };

  const handleSortOrderSelectChange = (
    ...args: Parameters<typeof filters.handleSortOrderSelectChange>
  ) => {
    bulkDelete.clearSelection();
    filters.handleSortOrderSelectChange(...args);
  };

  const handleTagFilterChange = (
    ...args: Parameters<typeof filters.handleTagFilterChange>
  ) => {
    bulkDelete.clearSelection();
    filters.handleTagFilterChange(...args);
  };

  const handlePaginationChange = (
    ...args: Parameters<typeof filters.handlePaginationChange>
  ) => {
    bulkDelete.clearSelection();
    filters.handlePaginationChange(...args);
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
  const handleTagIdsChange = (event: SelectChangeEvent<number[]>) => {
    const value = event.target.value;
    form.setValue(
      "tagIds",
      typeof value === "string" ? value.split(",").map(Number) : value,
      { shouldDirty: true },
    );
  };

  return {
    bookmarks,
    isLoading,
    isError,
    isDrawerOpen,
    isEditing: editingBookmarkId !== null,
    ...filters,
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handleTagFilterChange,
    handlePaginationChange,
    hasNextPage: bookmarks.length === filters.limit,
    handleCreate,
    handleEdit,
    handleCloseDrawer,
    handleDelete,
    bulkDelete,
    handleTagSubmit,
    handleTagEdit,
    handleTagDelete,
    handleBookmarkVisit,
    handleBookmarkSubmit: handleSubmit,
    register: form.register,
    control: form.control,
    errors: form.formState.errors,
    isSubmitting: form.formState.isSubmitting,
    handleFormSubmit,
    selectedTagIds,
    handleTagIdsChange,
    tags,
    isTagsLoading,
    isTagsError,
    bulkImport,
    share,
    tagDraft,
    editingTagId,
    setTagDraft,
    resetTagForm,
  };
};
