import { Grid, Box } from "@mui/material";
import Lane from "./Lane";
import TaskCard from "./TaskCard";
import AddTask from "./AddTask";
import { STATUSES, STATUS_ORDER } from "../constants/statuses";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function KanbanBoard() {
  const [tasks, setTasks] = useLocalStorage("kanban-tasks", []);

  const addTask = (title) => {
    setTasks((prev) => [
      { id: Date.now(), title, status: STATUSES.TODO },
      ...prev, 
    ]);
  };

  const moveTask = (id, direction) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;

      const currentIndex = STATUS_ORDER.indexOf(task.status);
      const nextIndex = currentIndex + direction;

      if (nextIndex < 0 || nextIndex >= STATUS_ORDER.length) {
        return prev;
      }

      const updatedTask = {
        ...task,
        status: STATUS_ORDER[nextIndex],
      };

      // Remove old task and add updated one to the top
      return [
        updatedTask,
        ...prev.filter((t) => t.id !== id),
      ];
    });
  };

  return (
    <>
      <AddTask onAdd={addTask} />

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 1 }}>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <Lane title="To Do">
              {tasks
                .filter((t) => t.status === STATUSES.TODO)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    status={task.status}
                    onNext={() => moveTask(task.id, 1)}
                  />
                ))}
            </Lane>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Lane title="In Progress">
              {tasks
                .filter((t) => t.status === STATUSES.IN_PROGRESS)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    status={task.status}
                    onBack={() => moveTask(task.id, -1)}
                    onNext={() => moveTask(task.id, 1)}
                  />
                ))}
            </Lane>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Lane title="Done">
              {tasks
                .filter((t) => t.status === STATUSES.DONE)
                .map((task) => (
                  <TaskCard
                    key={task.id}
                    title={task.title}
                    status={task.status}
                    onBack={() => moveTask(task.id, -1)}
                  />
                ))}
            </Lane>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}
