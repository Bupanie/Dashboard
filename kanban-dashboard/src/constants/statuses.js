// Defines task statuses used across the app
export const STATUSES = {
  TODO: "todo",
  IN_PROGRESS: "inprogress",
  DONE: "done",
};

// Defines the order of movement between lanes
export const STATUS_ORDER = [
  STATUSES.TODO,
  STATUSES.IN_PROGRESS,
  STATUSES.DONE,
];
