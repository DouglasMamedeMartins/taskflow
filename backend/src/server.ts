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

app.get("/api/tasks/:id", (request, response) => {
  const { id } = request.params;

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return response.status(404).json({
      message: "Tarefa não encontrada.",
    });
  }

  return response.status(200).json(task);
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

  const currentTask = tasks[taskIndex];

  const body = request.body;

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return response.status(400).json({
      message: "Corpo da requisição inválido",
    });
  }

  const { title, completed } = body as {
    title?: unknown;
    completed?: unknown;
  };

  if (title === undefined && completed === undefined) {
    return response.status(400).json({
      message: "Envie pelo menos um campo para atualizar.",
    });
  }

  if (title !== undefined && typeof title !== "string") {
    return response.status(400).json({
      message: "Título inválido",
    });
  }

  if (typeof title === "string" && verify.verifyEmptyTitle(title)) {
    return response.status(400).json({
      message: "Título não pode estar vazio",
    });
  }

  if (typeof title === "string" && verify.verifyTitleLength(title)) {
    return response.status(400).json({
      message: "Título deve ter no máximo 80 caracteres",
    });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return response.status(400).json({
      message: "Campo completed precisa ser true ou false",
    });
  }

  const updatedTask = {
    ...currentTask,
    title: title !== undefined ? title.trim() : currentTask.title,
    completed: completed !== undefined ? completed : currentTask.completed,
  };

  tasks[taskIndex] = updatedTask;

  return response.status(200).json(updatedTask);
});

app.delete("/api/tasks/:id", (request, response) => {
  const { id } = request.params;

  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return response.status(404).json({
      message: "Tarefa não encontrada.",
    });
  }

  const deletedTask = tasks[taskIndex];

  tasks.splice(taskIndex, 1);

  return response.status(200).json({
    message: "Tarefa excluída com sucesso.",
    task: deletedTask,
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running  at http://localhost:${PORT}`);
});
