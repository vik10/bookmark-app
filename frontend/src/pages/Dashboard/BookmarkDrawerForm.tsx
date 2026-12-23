import {
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { Controller } from "react-hook-form";
import type {
  Control,
  FieldErrors,
  UseFormRegister,
} from "react-hook-form";
import bookmarkJson from "../../../../bookmark.json";
import type { CreateBookmarkType } from "../../../../shared";
import { CommonDrawer } from "../../components";
import type { Tag } from "../../api/tag-api";

type BookmarkDrawerFormProps = {
  isEditing: boolean;
  isDrawerOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  register: UseFormRegister<CreateBookmarkType>;
  control: Control<CreateBookmarkType>;
  errors: FieldErrors<CreateBookmarkType>;
  tags: Tag[];
  selectedTagIds: number[];
  onTagIdsChange: (event: SelectChangeEvent<number[]>) => void;
};

const BookmarkDrawerForm = ({
  isEditing,
  isDrawerOpen,
  isSubmitting,
  onClose,
  onSubmit,
  register,
  control,
  errors,
  tags,
  selectedTagIds,
  onTagIdsChange,
}: BookmarkDrawerFormProps) => (
  <CommonDrawer
    title={
      isEditing
        ? bookmarkJson.bookmark_drawer_edit_title
        : bookmarkJson.bookmark_drawer_create_title
    }
    open={isDrawerOpen}
    onClose={onClose}
  >
    <form onSubmit={onSubmit} noValidate>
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

        <FormControl fullWidth error={!!errors.priority}>
          <InputLabel id="bookmark-priority-label">Priority</InputLabel>
          <Controller
            name="priority"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                value={field.value ?? "medium"}
                labelId="bookmark-priority-label"
                label="Priority"
              >
                <MenuItem value="high">🔴 High</MenuItem>
                <MenuItem value="medium">🟡 Medium</MenuItem>
                <MenuItem value="low">🟢 Low</MenuItem>
              </Select>
            )}
          />
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="bookmark-tags-label">Tags</InputLabel>
          <Select<number[]>
            labelId="bookmark-tags-label"
            label="Tags"
            multiple
            value={selectedTagIds}
            onChange={onTagIdsChange}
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

        <Stack direction="row" spacing={2} sx={{ justifyContent: "flex-end" }}>
          <Button variant="outlined" onClick={onClose}>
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
);

export default BookmarkDrawerForm;
