import express from "express";
import { VerifyTitle } from "./domain/errors/ValidatedTitle.js";
import { Task } from "./domain/entities/Task.js";
import { InMemoryTaskRepository } from "./infra/database/InMemoryTaskRepository.js";
import { CreateTask } from "./usecases/CreateTask.js";
import { DomainError } from "./domain/errors/DomainError.js";
import { TaskTitle } from "./domain/value-objects/TaskTitle.js";
import { TaskController } from "./infra/http/controllers/TaskController.js";

const app = express();
const verify = new VerifyTitle();

const PORT = 3333;

app.use(express.json());

const taskRepository = new InMemoryTaskRepository();
const createTask = new CreateTask(taskRepository);
const taskController = new TaskController(taskRepository);

app.get("/api/health", (request, response) => {
  response.status(200).json({
    status: "ok",
    message: "TaskFlow API is running",
  });
});

app.get("/api/tasks", taskController.getAll);

app.get("/api/tasks/:id", async (request, response) => {
  const { id } = request.params;

  const task = await taskRepository.findById(id);

  if (!task) {
    return response.status(404).json({
      message: "Tarefa não encontrada.",
    });
  }

  return response.status(200).json(task);
});

app.post("/api/tasks", async (request, response) => {
  const title = request.body?.title;

  if (verify.verifyTypeof(title)) {
    return response.status(400).json({
      message: "Título deve ser um texto.",
    });
  }

  try {
    const newTask = await createTask.execute({ title });
    return response.status(201).json(newTask).end();
  } catch (error) {
    if (error instanceof DomainError) {
      return response.status(400).json({
        message: error.message,
      });
    }

    console.error("Erro inesperado ao criar tarefa:", error);
    return response.status(500).json({
      message: "Erro interno do servidor",
    });
  }
});

app.patch("/api/tasks/:id", async (request, response) => {
  const { id } = request.params;

  const currentTask = await taskRepository.findById(id);

  if (!currentTask) {
    return response.status(404).json({
      message: "Tarefa não encontrada",
    });
  }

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

  if (completed !== undefined && typeof completed !== "boolean") {
    return response.status(400).json({
      message: "Campo completed precisa ser true ou false",
    });
  }

  let normalizedTitle = currentTask.title;

  if (typeof title === "string") {
    try {
      normalizedTitle = new TaskTitle(title).getValue();
    } catch (error) {
      if (error instanceof DomainError) {
        return response.status(400).json({
          message: error.message,
        });
      }
      throw error;
    }
  }

  const updatedTask: Task = {
    ...currentTask,
    title: normalizedTitle,
    completed: completed !== undefined ? completed : currentTask.completed,
  };

  const savedTask = await taskRepository.update(updatedTask);

  if (!savedTask) {
    return response.status(404).json({
      message: "Tarefa não encontrada",
    });
  }

  return response.status(200).json(savedTask);
});

app.delete("/api/tasks/:id", async (request, response) => {
  const { id } = request.params;

  const task = await taskRepository.findById(id);

  if (!task) {
    return response.status(404).json({
      message: "Tarefa não encontrada.",
    });
  }

  const deleted = await taskRepository.delete(id);

  if (!deleted) {
    return response.status(404).json({
      message: "Tarefa não encontrada.",
    });
  }

  return response.status(200).json({
    message: "Tarefa excluída com sucesso.",
    task,
  });
});

app.listen(PORT, () => {
  console.log(`TaskFlow API running  at http://localhost:${PORT}`);
});
