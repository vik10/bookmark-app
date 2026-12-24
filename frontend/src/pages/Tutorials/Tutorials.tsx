import { Box, Typography } from "@mui/material";

const Tutorials = () => {
  return (
    <Box
      component="main"
      sx={{
        boxSizing: "border-box",
        width: "100%",
        p: { xs: 2, sm: 3 },
      }}
    >
      <Typography
        component="h1"
        variant="h5"
        sx={{ overflowWrap: "anywhere", width: "100%" }}
      >
        Welcome to Zerovity Factory vikasssss
      </Typography>
    </Box>
  );
};

export default Tutorials;
