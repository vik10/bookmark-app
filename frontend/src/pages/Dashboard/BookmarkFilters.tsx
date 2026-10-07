import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Chip,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import bookmarkJson from "../../../../bookmark.json";

type SortBy = "title" | "created_at" | "url" | "id";
type SortOrder = "asc" | "desc";

type BookmarkFiltersProps = {
  tags: { id: number; name: string }[];
  searchQuery: string;
  sortBy: SortBy;
  sortOrder: SortOrder;
  selectedTagFilterIds: number[];
  onSearchChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  onSortByChange: (event: SelectChangeEvent<SortBy>) => void;
  onSortOrderChange: (event: SelectChangeEvent<SortOrder>) => void;
  onTagFilterChange: (event: SelectChangeEvent<number[]>) => void;
};

const BookmarkFilters = ({
  tags,
  searchQuery,
  sortBy,
  sortOrder,
  selectedTagFilterIds,
  onSearchChange,
  onSortByChange,
  onSortOrderChange,
  onTagFilterChange,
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

    <FormControl sx={{ minWidth: 200 }}>
      <InputLabel id="filter-tags-label">Filter by tags</InputLabel>
      <Select<number[]>
        labelId="filter-tags-label"
        label="Filter by tags"
        multiple
        value={selectedTagFilterIds}
        onChange={onTagFilterChange}
        renderValue={(selected) => (
          <Stack
            direction="row"
            spacing={0.5}
            useFlexGap
            sx={{ flexWrap: "wrap" }}
          >
            {selected.map((tagId) => {
              const tag = tags.find((item) => item.id === tagId);
              return tag ? (
                <Chip key={tag.id} label={tag.name} size="small" />
              ) : null;
            })}
          </Stack>
        )}
      >
        {tags.map((tag) => (
          <MenuItem key={tag.id} value={tag.id}>
            {tag.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  </Stack>
);

export default BookmarkFilters;
