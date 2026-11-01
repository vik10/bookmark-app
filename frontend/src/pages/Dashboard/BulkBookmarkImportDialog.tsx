import CloseIcon from "@mui/icons-material/Close";
import UploadFileOutlinedIcon from "@mui/icons-material/UploadFileOutlined";
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type { ChangeEvent } from "react";
import bookmarkJson from "../../../../bookmark.json";
import type { BulkBookmarkPreviewRow } from "./bulk-bookmark-import.types";

type BulkBookmarkImportDialogProps = {
  open: boolean;
  fileName: string;
  rows: BulkBookmarkPreviewRow[];
  validCount: number;
  invalidCount: number;
  fileError: string;
  uploadError: string;
  importedCount: number | null;
  isUploading: boolean;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onImport: () => void;
  onClose: () => void;
};

const BulkBookmarkImportDialog = ({
  open,
  fileName,
  rows,
  validCount,
  invalidCount,
  fileError,
  uploadError,
  importedCount,
  isUploading,
  onFileChange,
  onImport,
  onClose,
}: BulkBookmarkImportDialogProps) => {
  const previewRows = rows.slice(0, 20);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{bookmarkJson.bulk_import_title}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {bookmarkJson.bulk_import_columns_help}
          </Typography>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Button
              component="label"
              variant="outlined"
              startIcon={<UploadFileOutlinedIcon />}
              disabled={isUploading}
            >
              {bookmarkJson.bulk_import_choose_file}
              <input
                hidden
                type="file"
                accept=".xlsx,.xls"
                onChange={onFileChange}
              />
            </Button>
            {fileName && (
              <Typography variant="body2" noWrap>
                {fileName}
              </Typography>
            )}
          </Stack>

          {fileError && <Alert severity="error">{fileError}</Alert>}
          {uploadError && <Alert severity="error">{uploadError}</Alert>}
          {importedCount !== null && (
            <Alert severity="success">
              {bookmarkJson.bulk_import_success.replace(
                "{count}",
                String(importedCount),
              )}
            </Alert>
          )}
          {rows.length > 0 && (
            <>
              <Alert severity={invalidCount > 0 ? "warning" : "success"}>
                {bookmarkJson.bulk_import_summary
                  .replace("{valid}", String(validCount))
                  .replace("{invalid}", String(invalidCount))}
              </Alert>
              <TableContainer sx={{ maxHeight: 340 }}>
                <Table
                  stickyHeader
                  size="small"
                  aria-label="Bulk import preview"
                >
                  <TableHead>
                    <TableRow>
                      <TableCell>{bookmarkJson.bulk_import_row}</TableCell>
                      <TableCell>
                        {bookmarkJson.bulk_import_title_column}
                      </TableCell>
                      <TableCell>
                        {bookmarkJson.bulk_import_url_column}
                      </TableCell>
                      <TableCell>{bookmarkJson.bulk_import_status}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {previewRows.map((row) => (
                      <PreviewRow key={row.rowNumber} row={row} />
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
              {rows.length > previewRows.length && (
                <Typography variant="caption" color="text.secondary">
                  {bookmarkJson.bulk_import_preview_limit.replace(
                    "{count}",
                    String(previewRows.length),
                  )}
                </Typography>
              )}
            </>
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          startIcon={<CloseIcon />}
          onClick={onClose}
          disabled={isUploading}
        >
          {bookmarkJson.bookmark_action_cancel}
        </Button>
        <Button
          variant="contained"
          onClick={onImport}
          disabled={
            isUploading ||
            validCount === 0 ||
            invalidCount > 0 ||
            importedCount !== null
          }
        >
          {isUploading
            ? bookmarkJson.bulk_import_submitting
            : bookmarkJson.bulk_import_submit}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const PreviewRow = ({ row }: { row: BulkBookmarkPreviewRow }) => (
  <TableRow hover>
    <TableCell>{row.rowNumber}</TableCell>
    <TableCell>{row.bookmark?.title ?? "-"}</TableCell>
    <TableCell sx={{ maxWidth: 250, overflowWrap: "anywhere" }}>
      {row.bookmark?.url ?? "-"}
    </TableCell>
    <TableCell>
      {row.errors.length > 0 ? (
        <Typography variant="caption" color="error">
          {row.errors.join("; ")}
        </Typography>
      ) : (
        <Typography variant="caption" color="success.main">
          {bookmarkJson.bulk_import_valid}
        </Typography>
      )}
    </TableCell>
  </TableRow>
);

export default BulkBookmarkImportDialog;
