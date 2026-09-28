import { Button, Chip, Stack, TextField, Typography } from "@mui/material";
import type { Tag } from "../../api/tag-api";

type TagPanelProps = {
  tags: Tag[];
  isTagsLoading: boolean;
  isTagsError: boolean;
  tagDraft: string;
  editingTagId: number | null;
  setTagDraft: (value: string) => void;
  resetTagForm: () => void;
  handleTagSubmit: () => Promise<void>;
  handleTagEdit: (tag: Tag) => void;
  handleTagDelete: (tagId: number) => Promise<void>;
};

const TagPanel = ({
  tags,
  isTagsLoading,
  isTagsError,
  tagDraft,
  editingTagId,
  setTagDraft,
  resetTagForm,
  handleTagSubmit,
  handleTagEdit,
  handleTagDelete,
}: TagPanelProps) => {
  return (
    <Stack
      spacing={2}
      sx={{
        p: 2,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
      }}
    >
      <Typography variant="h5">Tags</Typography>

      {isTagsError && (
        <Typography color="error">Unable to load tags.</Typography>
      )}

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <TextField
          label="Tag name"
          variant="outlined"
          fullWidth
          value={tagDraft}
          onChange={(event) => setTagDraft(event.target.value)}
        />

        <Button
          variant="contained"
          onClick={() => void handleTagSubmit()}
          disabled={!tagDraft.trim()}
        >
          {editingTagId === null ? "Add Tag" : "Update Tag"}
        </Button>

        {editingTagId !== null && (
          <Button variant="outlined" onClick={resetTagForm}>
            Cancel
          </Button>
        )}
      </Stack>

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
        {isTagsLoading && (
          <Typography variant="body2">Loading tags...</Typography>
        )}

        {!isTagsLoading && tags.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No tags yet.
          </Typography>
        )}

        {tags.map((tag) => (
          <Chip
            key={tag.id}
            label={tag.name}
            color={editingTagId === tag.id ? "primary" : "default"}
            variant={editingTagId === tag.id ? "filled" : "outlined"}
            onClick={() => handleTagEdit(tag)}
            onDelete={() => void handleTagDelete(tag.id)}
          />
        ))}
      </Stack>
    </Stack>
  );
};

export default TagPanel;
