import { Request, Response } from "express";
import { TaskRepository } from "../../../application/repositories/TaskRepository.js";

export class TaskController {
  constructor(private readonly taskRepository: TaskRepository) {}

  getAll = async (request: Request, response: Response): Promise<void> => {
    const tasks = await this.taskRepository.findAll();
    response.status(200).json(tasks);
  };

  getById = async (
    request: Request<{ id: string }>,
    response: Response,
  ): Promise<void> => {
    const { id } = request.params;
    const task = await this.taskRepository.findById(id);
    if (!task) {
      response.status(404).json({
        message: "Tarefa não encontrada.",
      });
      return;
    }
    response.status(200).json(task);
  };
}
