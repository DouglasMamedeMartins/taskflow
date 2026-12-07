import express from "express";
import { randomUUID } from "node:crypto";
import { VerifyTitle } from "./errors/ValidatedTitle.js";

const app = express();
const verify = new VerifyTitle();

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

  if (verify.verifyTypeof(title)) {
    return response.status(400).json({
      message: "Título deve ser um texto.",
    });
  }

  const normalizedTitle = title.trim();

  if (verify.verifyEmptyTitle(normalizedTitle)) {
    return response.status(400).json({
      message: "Título não pode ser vazio.",
    });
  }

  if (verify.verifyTitleLength(normalizedTitle)) {
    return response.status(400).json({
      message: "Título deve ter no máximo 80 caracteres.",
    });
  }

  const newTask: Task = {
    id: randomUUID(),
    title: normalizedTitle,
    completed: false,
  };

  tasks.push(newTask);

  return response.status(201).json(newTask);
});

app.patch("/api/tasks/:id", (request, response) => {
  const { id } = request.params;

  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return response.status(404).json({
      message: "Tarefa não encontrada",
    });
  }
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running  at http://localhost/${PORT}`);
});
