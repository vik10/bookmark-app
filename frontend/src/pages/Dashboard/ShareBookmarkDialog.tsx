import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import bookmarkJson from "../../../../bookmark.json";

type ShareBookmarkDialogProps = {
  open: boolean;
  email: string;
  emailError: string;
  requestError: string;
  successMessage: string;
  isLoading: boolean;
  onEmailChange: (email: string) => void;
  onSubmit: () => void;
  onClose: () => void;
};

const ShareBookmarkDialog = ({
  open,
  email,
  emailError,
  requestError,
  successMessage,
  isLoading,
  onEmailChange,
  onSubmit,
  onClose,
}: ShareBookmarkDialogProps) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    <DialogTitle>{bookmarkJson.share_dialog_title}</DialogTitle>
    <DialogContent>
      <Stack spacing={2} sx={{ pt: 1 }}>
        <TextField
          autoFocus
          fullWidth
          type="email"
          label={bookmarkJson.share_email_label}
          value={email}
          onChange={(event) => onEmailChange(event.target.value)}
          error={Boolean(emailError)}
          helperText={emailError || bookmarkJson.share_email_helper}
          disabled={isLoading || Boolean(successMessage)}
          onKeyDown={(event) => {
            if (event.key === "Enter") onSubmit();
          }}
        />
        {requestError && <Alert severity="error">{requestError}</Alert>}
        {successMessage && <Alert severity="success">{successMessage}</Alert>}
      </Stack>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button onClick={onClose} disabled={isLoading}>
        {bookmarkJson.bookmark_action_cancel}
      </Button>
      {!successMessage && (
        <Button variant="contained" onClick={onSubmit} disabled={isLoading}>
          {isLoading
            ? bookmarkJson.share_submitting
            : bookmarkJson.share_submit}
        </Button>
      )}
    </DialogActions>
  </Dialog>
);

export default ShareBookmarkDialog;
