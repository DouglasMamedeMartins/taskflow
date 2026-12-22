import { Request, Response } from "express";
import { TaskRepository } from "../../../application/repositories/TaskRepository.js";

export class TaskController {
  constructor(private readonly taskRepository: TaskRepository) {}

  getAll = async (request: Request, response: Response): Promise<void> => {
    const tasks = await this.taskRepository.findAll();
    response.status(200).json(tasks);
  };
}
