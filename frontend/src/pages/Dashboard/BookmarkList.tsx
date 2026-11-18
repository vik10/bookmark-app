import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import bookmarkJson from "../../../../bookmark.json";
import type { Bookmark } from "../../api/bookmark-api";
import BookmarkListItem from "./BookmarkListItem";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  isLoading: boolean;
  isError: boolean;
  page: number;
  hasNextPage: boolean;
  selectedBookmarkIds: number[];
  isBulkDeleting: boolean;
  isBulkDeleteConfirmOpen: boolean;
  bulkDeleteError: string;
  onShare: (bookmarkId: number) => void;
  onEdit: (bookmark: Bookmark) => void;
  onDelete: (id: number) => Promise<void>;
  onVisit: (
    bookmark: Bookmark,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => void;
  onPageChange: (_event: React.ChangeEvent<unknown>, nextPage: number) => void;
  onToggleSelection: (id: number) => void;
  onSelectAllRead: () => void;
  onOpenBulkDeleteConfirm: () => void;
  onCloseBulkDeleteConfirm: () => void;
  onConfirmBulkDelete: () => void;
};

const BookmarkList = ({
  bookmarks,
  isLoading,
  isError,
  page,
  hasNextPage,
  selectedBookmarkIds,
  isBulkDeleting,
  isBulkDeleteConfirmOpen,
  bulkDeleteError,
  onShare,
  onEdit,
  onDelete,
  onVisit,
  onPageChange,
  onToggleSelection,
  onSelectAllRead,
  onOpenBulkDeleteConfirm,
  onCloseBulkDeleteConfirm,
  onConfirmBulkDelete,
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

    {bookmarks.some((bookmark) => bookmark.is_read) && (
      <Stack
        direction={{ xs: "column", sm: "row" }}
        sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        spacing={1}
      >
        <Button size="small" onClick={onSelectAllRead}>
          {bookmarkJson.bulk_delete_select_read}
        </Button>
        <Typography variant="body2" color="text.secondary">
          {bookmarkJson.bulk_delete_selected.replace(
            "{count}",
            String(selectedBookmarkIds.length),
          )}
        </Typography>
        <Button
          color="error"
          variant="contained"
          startIcon={<DeleteIcon />}
          disabled={selectedBookmarkIds.length === 0 || isBulkDeleting}
          onClick={onOpenBulkDeleteConfirm}
        >
          {bookmarkJson.bulk_delete_action}
        </Button>
      </Stack>
    )}
    {bulkDeleteError && <Alert severity="error">{bulkDeleteError}</Alert>}

    {!isLoading && bookmarks.length === 0 && (
      <Typography variant="body1" color="text.secondary">
        {bookmarkJson.bookmark_no_results}
      </Typography>
    )}

    <Stack spacing={2}>
      {bookmarks.map((bookmark) => (
        <BookmarkListItem
          key={bookmark.id}
          bookmark={bookmark}
          isSelected={selectedBookmarkIds.includes(bookmark.id)}
          isBulkDeleting={isBulkDeleting}
          onSelectionChange={() => onToggleSelection(bookmark.id)}
          onEdit={() => onEdit(bookmark)}
          onDelete={() => void onDelete(bookmark.id)}
          onVisit={(event) => onVisit(bookmark, event)}
          onShare={() => onShare(bookmark.id)}
        />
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
    <Dialog open={isBulkDeleteConfirmOpen} onClose={onCloseBulkDeleteConfirm}>
      <DialogTitle>{bookmarkJson.bulk_delete_confirm_title}</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {bookmarkJson.bulk_delete_confirm_message.replace(
            "{count}",
            String(selectedBookmarkIds.length),
          )}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onCloseBulkDeleteConfirm} disabled={isBulkDeleting}>
          {bookmarkJson.bookmark_action_cancel}
        </Button>
        <Button
          color="error"
          variant="contained"
          onClick={onConfirmBulkDelete}
          disabled={isBulkDeleting}
        >
          {isBulkDeleting
            ? bookmarkJson.bulk_delete_deleting
            : bookmarkJson.bulk_delete_action}
        </Button>
      </DialogActions>
    </Dialog>
  </>
);

export default BookmarkList;
