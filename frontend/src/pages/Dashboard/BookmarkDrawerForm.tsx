import { Button, Stack, TextField } from "@mui/material";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import bookmarkJson from "../../../../bookmark.json";
import type { CreateBookmarkType } from "../../../../shared";
import { CommonDrawer } from "../../components";

type BookmarkDrawerFormProps = {
  isEditing: boolean;
  isDrawerOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  register: UseFormRegister<CreateBookmarkType>;
  errors: FieldErrors<CreateBookmarkType>;
};

const BookmarkDrawerForm = ({
  isEditing,
  isDrawerOpen,
  isSubmitting,
  onClose,
  onSubmit,
  register,
  errors,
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
