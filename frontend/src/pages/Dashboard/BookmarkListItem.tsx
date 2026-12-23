import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Chip,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import bookmarkJson from "../../../../bookmark.json";
import type { Bookmark } from "../../api/bookmark-api";

type BookmarkListItemProps = {
  bookmark: Bookmark;
  isSelected: boolean;
  isBulkDeleting: boolean;
  onSelectionChange: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onVisit: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  onShare: () => void;
};

const BookmarkListItem = ({
  bookmark,
  isSelected,
  isBulkDeleting,
  onSelectionChange,
  onEdit,
  onDelete,
  onVisit,
  onShare,
}: BookmarkListItemProps) => (
  <Card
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
      title={
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography variant="subtitle1">{bookmark.title}</Typography>
          {!bookmark.is_owner && (
            <Chip
              label={
                bookmark.owner
                  ? bookmarkJson.bookmark_shared_from.replace(
                      "{name}",
                      bookmark.owner.name,
                    )
                  : bookmarkJson.bookmark_shared_with_you
              }
              size="small"
              color="info"
              variant="outlined"
            />
          )}
        </Stack>
      }
      subheader={
        bookmark.created_at || bookmarkJson.bookmark_card_recently_added
      }
      action={
        <Stack direction="row" spacing={1}>
          <Checkbox
            size="small"
            checked={isSelected}
            disabled={!bookmark.is_owner || !bookmark.is_read || isBulkDeleting}
            onChange={onSelectionChange}
            aria-label={`${bookmarkJson.bulk_delete_select} ${bookmark.title}`}
          />
          <Button
            size="small"
            onClick={onEdit}
            disabled={!bookmark.is_owner}
            title={
              bookmark.is_owner
                ? undefined
                : bookmarkJson.bookmark_edit_owner_only
            }
          >
            {bookmarkJson.bookmark_action_edit}
          </Button>
          {bookmark.is_owner && (
            <>
              <IconButton
                aria-label={`${bookmarkJson.share_action} ${bookmark.title}`}
                title={bookmarkJson.share_action}
                onClick={onShare}
              >
                <ShareOutlinedIcon />
              </IconButton>
              <IconButton
                aria-label={`${bookmarkJson.bookmark_action_delete} ${bookmark.title}`}
                onClick={onDelete}
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </>
          )}
        </Stack>
      }
    />
    <CardContent>
      <Stack spacing={1}>
        <Chip
          label={
            bookmark.priority === "high"
              ? "High"
              : bookmark.priority === "low"
                ? "Low"
                : "Medium"
          }
          size="small"
          color={
            bookmark.priority === "high"
              ? "error"
              : bookmark.priority === "low"
                ? "success"
                : "warning"
          }
          aria-label={`Priority: ${
            bookmark.priority === "high"
              ? "High"
              : bookmark.priority === "low"
                ? "Low"
                : "Medium"
          }`}
          sx={{ alignSelf: "flex-start", maxWidth: "100%" }}
        />
        <Link
          href={bookmark.url}
          underline="hover"
          onClick={onVisit}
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
          {bookmark.description || bookmarkJson.bookmark_card_description_empty}
        </Typography>
      </Stack>
    </CardContent>
  </Card>
);

export default BookmarkListItem;
