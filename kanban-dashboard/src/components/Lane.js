import { Paper, Typography, Stack, Box } from "@mui/material";

/**
 * A single Kanban column (lane)
 */
export default function Lane({ title, children }) {
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2.5,
        height: 520,   
        minWidth: 280,
        borderRadius: 3,
        background: "linear-gradient(180deg, #f5f7fa, #ffffff)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="h6"
        align="center"
        gutterBottom
        sx={{ fontWeight: 700 }}
      >
        {title}
      </Typography>

      {/* Scrollable content area */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: "auto",  
          pr: 0.5,        
        }}
      >
        <Stack spacing={2}>{children}</Stack>
      </Box>
    </Paper>
  );
}
