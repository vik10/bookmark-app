import { Button, Stack, Typography } from "@mui/material";
import bookmarkJson from "../../../../bookmark.json";

type DashboardHeaderProps = {
  onCreate: () => void;
};

const DashboardHeader = ({ onCreate }: DashboardHeaderProps) => (
  <Stack
    direction="row"
    sx={{ justifyContent: "space-between", alignItems: "center" }}
    spacing={2}
  >
    <Typography variant="h4">
      {bookmarkJson.bookmark_dashboard_title}
    </Typography>
    <Button variant="contained" onClick={onCreate}>
      {bookmarkJson.bookmark_action_create_new}
    </Button>
  </Stack>
);

export default DashboardHeader;
