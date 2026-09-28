import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import bookmarkJson from "../../../../bookmark.json";

type SortBy = "title" | "created_at" | "url" | "id";
type SortOrder = "asc" | "desc";

type BookmarkFiltersProps = {
  searchQuery: string;
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSearchChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onSortByChange: (event: SelectChangeEvent<SortBy>) => void;
  onSortOrderChange: (event: SelectChangeEvent<SortOrder>) => void;
};

const BookmarkFilters = ({
  searchQuery,
  sortBy,
  sortOrder,
  onSearchChange,
  onSortByChange,
  onSortOrderChange,
}: BookmarkFiltersProps) => (
  <Stack
    direction={{ xs: "column", sm: "row" }}
    spacing={2}
    sx={{ alignItems: { xs: "stretch", sm: "center" } }}
  >
    <TextField
      label={bookmarkJson.bookmark_search_label}
      variant="outlined"
      fullWidth
      value={searchQuery}
      onChange={onSearchChange}
    />

    <FormControl sx={{ minWidth: 180 }}>
      <InputLabel id="sort-by-label">
        {bookmarkJson.bookmark_filter_sort_by}
      </InputLabel>
      <Select
        labelId="sort-by-label"
        label={bookmarkJson.bookmark_filter_sort_by}
        value={sortBy}
        onChange={onSortByChange}
      >
        <MenuItem value="created_at">
          {bookmarkJson.bookmark_filter_date}
        </MenuItem>
        <MenuItem value="title">{bookmarkJson.bookmark_filter_title}</MenuItem>
        <MenuItem value="url">{bookmarkJson.bookmark_filter_url}</MenuItem>
        <MenuItem value="id">{bookmarkJson.bookmark_filter_id}</MenuItem>
      </Select>
    </FormControl>

    <FormControl sx={{ minWidth: 160 }}>
      <InputLabel id="sort-order-label">
        {bookmarkJson.bookmark_filter_order}
      </InputLabel>
      <Select
        labelId="sort-order-label"
        label={bookmarkJson.bookmark_filter_order}
        value={sortOrder}
        onChange={onSortOrderChange}
      >
        <MenuItem value="desc">
          {bookmarkJson.bookmark_filter_descending}
        </MenuItem>
        <MenuItem value="asc">
          {bookmarkJson.bookmark_filter_ascending}
        </MenuItem>
      </Select>
    </FormControl>
  </Stack>
);

export default BookmarkFilters;
