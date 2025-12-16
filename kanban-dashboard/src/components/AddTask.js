import { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

/**
 * Input to add new tasks
 */
export default function AddTask({ onAdd }) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value.trim());
    setValue("");
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      mb={4}
    >
      <TextField
        label="New Task"
        fullWidth
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <Button
        variant="contained"
        size="large"
        sx={{ px: 4 }}
        onClick={handleAdd}
      >
        Add
      </Button>
    </Stack>
  );
}
