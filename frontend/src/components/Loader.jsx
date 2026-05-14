import { Box, CircularProgress } from "@mui/material";

const Loader = () => (
  <Box className="flex justify-center items-center py-10">
    <CircularProgress color="primary" />
  </Box>
);

export default Loader;
