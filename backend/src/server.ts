import express from "express";
import { randomUUID } from "node:crypto";

const app = express();

const PORT = 3333;

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

app.use(express.json());

const tasks: Task[] = [];

app.get("/api/health", (request, response) => {
  response.status(200).json({
    status: "ok",
    message: "TaskFlow API is running",
  });
});

app.get("/api/tasks", (request, response) => {
  return response.status(200).json(tasks);
});

app.post("/api/tasks", (request, response) => {
  const title = request.body?.title;

  if (typeof title !== "string") {
    return response.status(400).json({
      message: "o título deve ser um texto.",
    });
  }

  const normalizedTitle = title.trim();

  if (!normalizedTitle) {
    return response.status(400).json({
      message: "Título não pode ser vazio.",
    });
  }

  if (normalizedTitle.length > 80) {
    return response.status(400).json({
      message: "Título deve ter no máximo 80 caracteres.",
    });
  }

  const newTask: Task = {
    id: randomUUID(),
    title,
    completed: false,
  };

  tasks.push(newTask);

  return response.status(201).json(newTask);
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running  at http://localhost/${PORT}`);
});
