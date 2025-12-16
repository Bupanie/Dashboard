import { Container, Typography, Box } from "@mui/material";
import KanbanBoard from "./components/KanbanBoard";

function App() {
  return (
    <Box sx={{ backgroundColor: "#f3f4f6", minHeight: "100vh" }}>
      <Container maxWidth="xl" sx={{ pt: 4 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700 }}
        >
          Kanban Board
        </Typography>

        <KanbanBoard />
      </Container>
    </Box>
  );
}

export default App;
