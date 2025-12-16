import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { STATUSES } from "../constants/statuses";

// Color mapping per status
const STATUS_COLORS = {
  [STATUSES.TODO]: "#1976d2",        // blue
  [STATUSES.IN_PROGRESS]: "#f9a825", // amber
  [STATUSES.DONE]: "#2e7d32",        // green
};

export default function TaskCard({ title, status, onNext, onBack }) {
  return (
    <Card
      sx={{
        position: "relative",
        borderRadius: 2.5,
        overflow: "hidden",
        transition: "all 0.2s ease",
        "&:hover": {
          boxShadow: 4,
          transform: "translateY(-2px)",
        },
      }}
    >
      {/* Top color accent */}
      <Box
        sx={{
          height: 4,
          backgroundColor: STATUS_COLORS[status],
        }}
      />

      {/* Action icons */}
      <Box
        sx={{
          position: "absolute",
          top: 6,
          right: 6,
          display: "flex",
          gap: 0.5,
        }}
      >
        {onBack && (
          <IconButton
            size="small"
            onClick={onBack}
            sx={{ color: "#6b7280" }}
          >
            <ArrowBackIcon fontSize="small" />
          </IconButton>
        )}

        {onNext && (
          <IconButton
            size="small"
            onClick={onNext}
            sx={{ color: "#6b7280" }}
          >
            <ArrowForwardIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <CardContent sx={{ pt: 2 }}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: "0.95rem",
            pr: 6,
          }}
        >
          {title}
        </Typography>
      </CardContent>
    </Card>
  );
}
