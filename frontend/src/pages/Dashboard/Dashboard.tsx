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
    handleBookmarkSubmit,
    handleBookmarkVisit,
    handleDelete,
    handleSearchChange,
    handleSortByChange,
    handleSortOrderChange,
    handlePageChange,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useDashboardController();

  return (
    <>
      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
          spacing={2}
        >
          <Typography variant="h4">Dashboard</Typography>
          <Button variant="contained" onClick={handleCreate}>
            Create New Bookmark
          </Button>
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        >
          <TextField
            label="Search bookmarks"
            variant="outlined"
            fullWidth
            value={searchQuery}
            onChange={(event) => handleSearchChange(event.target.value)}
          />

          <FormControl sx={{ minWidth: 180 }}>
            <InputLabel id="sort-by-label">Sort by</InputLabel>
            <Select
              labelId="sort-by-label"
              label="Sort by"
              value={sortBy}
              onChange={(event) =>
                handleSortByChange(
                  event.target.value as "title" | "created_at" | "url" | "id",
                )
              }
            >
              <MenuItem value="created_at">Date</MenuItem>
              <MenuItem value="title">Title</MenuItem>
              <MenuItem value="url">URL</MenuItem>
              <MenuItem value="id">ID</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 160 }}>
            <InputLabel id="sort-order-label">Order</InputLabel>
            <Select
              labelId="sort-order-label"
              label="Order"
              value={sortOrder}
              onChange={(event) =>
                handleSortOrderChange(event.target.value as "asc" | "desc")
              }
            >
              <MenuItem value="desc">Descending</MenuItem>
              <MenuItem value="asc">Ascending</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        {isLoading && <Typography>Loading bookmarks...</Typography>}
        {isError && (
          <Typography color="error">Unable to load bookmarks.</Typography>
        )}
        <p>Total: {bookmarks.length}</p>

        {!isLoading && bookmarks.length === 0 && (
          <Typography variant="body1" color="text.secondary">
            No bookmarks found.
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
                subheader={bookmark.created_at || "Recently added"}
                action={
                  <Stack direction="row" spacing={1}>
                    <Button size="small" onClick={() => handleEdit(bookmark)}>
                      Edit
                    </Button>
                    <IconButton
                      aria-label={`Delete ${bookmark.title}`}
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
                    onClick={(event) => {
                      event.preventDefault();
                      void handleBookmarkVisit(bookmark);
                    }}
                    color={bookmark.is_read ? "success.dark" : "primary"}
                  >
                    {bookmark.url}
                  </Link>

                  <Typography variant="body2" color="text.secondary">
                    {bookmark.description || "No description added."}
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
              onChange={(_event, nextPage) => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                handlePageChange(nextPage);
              }}
            />
          </Stack>
        )}
      </Stack>

      <CommonDrawer
        title={isEditing ? "Edit Bookmark" : "Create New Bookmark"}
        open={isDrawerOpen}
        onClose={handleCloseDrawer}
      >
        <form onSubmit={handleSubmit(handleBookmarkSubmit)} noValidate>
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
                Cancel
              </Button>
              <Button type="submit" variant="contained" disabled={isSubmitting}>
                {isSubmitting ? "Saving..." : "Save Bookmark"}
              </Button>
            </Stack>
          </Stack>
        </form>
      </CommonDrawer>
    </>
  );
};

export default Dashboard;
