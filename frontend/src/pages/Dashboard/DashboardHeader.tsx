import { Button, Stack, Typography } from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import bookmarkJson from "../../../../bookmark.json";

type DashboardHeaderProps = {
  onCreate: () => void;
  onImport: () => void;
};

const DashboardHeader = ({ onCreate, onImport }: DashboardHeaderProps) => (
  <Stack
    direction={{ xs: "column", sm: "row" }}
    sx={{
      justifyContent: "space-between",
      alignItems: { xs: "stretch", sm: "center" },
    }}
    spacing={2}
  >
    <Typography variant="h4">
      {bookmarkJson.bookmark_dashboard_title}
    </Typography>
    <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
      <Button
        variant="outlined"
        startIcon={<CloudUploadOutlinedIcon />}
        onClick={onImport}
      >
        {bookmarkJson.bulk_import_action}
      </Button>
      <Button variant="contained" onClick={onCreate}>
        {bookmarkJson.bookmark_action_create_new}
      </Button>
    </Stack>
  </Stack>
);

export default DashboardHeader;
