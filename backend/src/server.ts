import express from "express";

const app = express();

const PORT = 3333;

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

app.use(express.json());

const tasks: Task[] = [];

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "TaskFlow API is running",
  });
});

app.get("/api/tasks", (req, res) => {
  return res.status(200).json(tasks);
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running  at http://localhost/${PORT}`);
});
