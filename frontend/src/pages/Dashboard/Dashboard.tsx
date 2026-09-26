import {
  Button,
  Card,
  CardContent,
  CardHeader,
  IconButton,
  FormControl,
  InputLabel,
  Link,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import bookmarkJson from "../../../../bookmark.json";
import { CommonDrawer } from "../../components";
import { useDashboardController } from "./use-dashboard-controller";

const Dashboard = () => {
  const {
    bookmarks,

    isLoading,
    isError,
    isDrawerOpen,
    isEditing,
    searchQuery,
    sortBy,
    sortOrder,
    page,
    hasNextPage,
    handleCreate,
    handleEdit,
    handleCloseDrawer,
    handleBookmarkVisit,
    handleDelete,
    handleSearchInputChange,
    handleSortBySelectChange,
    handleSortOrderSelectChange,
    handlePaginationChange,
    register,
    errors,
    isSubmitting,
    handleFormSubmit,
  } = useDashboardController();

  return (
    <>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
          spacing={2}
        >
          <Typography variant="h4">
            {bookmarkJson.bookmark_dashboard_title}
          </Typography>
          <Button variant="contained" onClick={handleCreate}>
            {bookmarkJson.bookmark_action_create_new}
          </Button>
        </Stack>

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
            onChange={handleSearchInputChange}
          />

          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel id="sort-by-label">
              {bookmarkJson.bookmark_filter_sort_by}
            </InputLabel>
            <Select
              labelId="sort-by-label"
              label={bookmarkJson.bookmark_filter_sort_by}
              value={sortBy}
              onChange={handleSortBySelectChange}
            >
              <MenuItem value="created_at">
                {bookmarkJson.bookmark_filter_date}
              </MenuItem>
              <MenuItem value="title">
                {bookmarkJson.bookmark_filter_title}
              </MenuItem>
              <MenuItem value="url">
                {bookmarkJson.bookmark_filter_url}
              </MenuItem>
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
              onChange={handleSortOrderSelectChange}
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

        {isLoading && <Typography>{bookmarkJson.bookmark_loading}</Typography>}
        {isError && (
          <Typography color="error">
            {bookmarkJson.bookmark_unable_to_load}
          </Typography>
        )}
        <p>
          {bookmarkJson.bookmark_count_total} {bookmarks.length}
        </p>

        {!isLoading && bookmarks.length === 0 && (
          <Typography variant="body1" color="text.secondary">
            {bookmarkJson.bookmark_no_results}
          </Typography>
        )}

        <Stack spacing={2}>
          {bookmarks.map((bookmark) => (
            <Card
              key={bookmark.id}
              variant="outlined"
              sx={
                bookmark.is_read
                  ? {
                      borderColor: "success.light",
                      backgroundColor: "rgba(46, 125, 50, 0.06)",
                    }
                  : undefined
              }
            >
              <CardHeader
                title={bookmark.title}
                subheader={
                  bookmark.created_at ||
                  bookmarkJson.bookmark_card_recently_added
                }
                action={
                  <Stack direction="row" spacing={1}>
                    <Button size="small" onClick={() => handleEdit(bookmark)}>
                      {bookmarkJson.bookmark_action_edit}
                    </Button>
                    <IconButton
                      aria-label={`${bookmarkJson.bookmark_action_delete} ${bookmark.title}`}
                      onClick={() => handleDelete(bookmark.id)}
                      color="error"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Stack>
                }
              />
              <CardContent>
                <Stack spacing={1}>
                  <Link
                    href={bookmark.url}
                    underline="hover"
                    onClick={(event) =>
                      void handleBookmarkVisit(bookmark, event)
                    }
                    color={bookmark.is_read ? "success.dark" : "primary"}
                  >
                    {bookmark.url}
                  </Link>

                  <Typography variant="body2" color="text.secondary">
                    {bookmark.description ||
                      bookmarkJson.bookmark_card_description_empty}
                  </Typography>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {(page > 1 || hasNextPage) && (
          <Stack sx={{ alignItems: "center" }}>
            <Pagination
              page={page}
              count={page + (hasNextPage ? 1 : 0)}
              onChange={handlePaginationChange}
            />
          </Stack>
        )}
      </Stack>

      <CommonDrawer
        title={
          isEditing
            ? bookmarkJson.bookmark_drawer_edit_title
            : bookmarkJson.bookmark_drawer_create_title
        }
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
      >
        <form onSubmit={handleFormSubmit} noValidate>
          <Stack spacing={2}>
            <TextField
              label="Title"
              fullWidth
              {...register("title")}
              error={!!errors.title}
              helperText={errors.title?.message}
            />

            <TextField
              label="URL"
              fullWidth
              {...register("url")}
              error={!!errors.url}
              helperText={errors.url?.message}
            />

            <TextField
              label="Description"
              fullWidth
              multiline
              minRows={4}
              {...register("description")}
              error={!!errors.description}
              helperText={errors.description?.message}
            />

            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: "flex-end" }}
            >
              <Button variant="outlined" onClick={handleCloseDrawer}>
                {bookmarkJson.bookmark_action_cancel}
              </Button>
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                {isSubmitting
                  ? bookmarkJson.bookmark_action_saving
                  : bookmarkJson.bookmark_action_save}
              </Button>
            </Stack>
          </Stack>
        </form>
      </CommonDrawer>
    </>
  );
};

export default Dashboard;
