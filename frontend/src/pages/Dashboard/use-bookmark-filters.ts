import type { ChangeEvent } from "react";
import { useState } from "react";
import type { SelectChangeEvent } from "@mui/material/Select";

type SortBy = "title" | "created_at" | "url" | "id";
type SortOrder = "asc" | "desc";

export const useBookmarkFilters = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("created_at");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [selectedTagFilterIds, setSelectedTagFilterIds] = useState<number[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const limit = 10;

  const handleSearchInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const handleSortBySelectChange = (event: SelectChangeEvent<SortBy>) => {
    setSortBy(event.target.value as SortBy);
    setPage(1);
  };

  const handleSortOrderSelectChange = (event: SelectChangeEvent<SortOrder>) => {
    setSortOrder(event.target.value as SortOrder);
    setPage(1);
  };

  const handleTagFilterChange = (event: SelectChangeEvent<number[]>) => {
    const value = event.target.value;
    setSelectedTagFilterIds(
      typeof value === "string" ? value.split(",").map(Number) : value,
    );
    setPage(1);
  };

  const handlePaginationChange = (
    _event: ChangeEvent<unknown>,
    nextPage: number,
  ) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setPage(nextPage);
  };

  const goToPreviousPage = () => {
    setPage((currentPage) => Math.max(1, currentPage - 1));
  };

  return {
    searchQuery,
    sortBy,
    sortOrder,
    selectedTagFilterIds,
    page,
    limit,
    queryParams: {
      search: searchQuery,
      sort: `${sortBy}:${sortOrder}`,
      page,
      limit,
      ...(selectedTagFilterIds.length > 0
        ? { tags: selectedTagFilterIds.join(",") }
        : {}),
    },
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handleTagFilterChange,
    handlePaginationChange,
    goToPreviousPage,
  };
};
