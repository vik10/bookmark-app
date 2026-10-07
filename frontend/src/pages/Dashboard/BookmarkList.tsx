import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  IconButton,
  Link,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import bookmarkJson from "../../../../bookmark.json";
import type { Bookmark } from "../../api/bookmark-api";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  isLoading: boolean;
  isError: boolean;
  page: number;
  hasNextPage: boolean;
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: number) => Promise<void>;
  onVisit: (
    bookmark: Bookmark,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => void;
  onPageChange: (_event: React.ChangeEvent<unknown>, nextPage: number) => void;
};

const BookmarkList = ({
  bookmarks,
  isLoading,
  isError,
  page,
  hasNextPage,
  onEdit,
  onDelete,
  onVisit,
  onPageChange,
}: BookmarkListProps) => (
  <>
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
              bookmark.created_at || bookmarkJson.bookmark_card_recently_added
            }
            action={
              <Stack direction="row" spacing={1}>
                <Button size="small" onClick={() => onEdit(bookmark)}>
                  {bookmarkJson.bookmark_action_edit}
                </Button>
                <IconButton
                  aria-label={`${bookmarkJson.bookmark_action_delete} ${bookmark.title}`}
                  onClick={() => void onDelete(bookmark.id)}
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
                onClick={(event) => onVisit(bookmark, event)}
                color={bookmark.is_read ? "success.dark" : "primary"}
              >
                {bookmark.url}
              </Link>

              {bookmark.tags?.length > 0 && (
                <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{ flexWrap: "wrap" }}
                >
                  {bookmark.tags.map((tag) => (
                    <Chip
                      key={tag.id}
                      label={tag.name}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Stack>
              )}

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
          onChange={onPageChange}
        />
      </Stack>
    )}
  </>
);

export default BookmarkList;
