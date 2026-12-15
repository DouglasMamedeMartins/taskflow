import { randomUUID } from "crypto";
import type { TaskRepository } from "../application/repositories/TaskRepository.js";
import type { Task } from "../domain/entities/Task.js";

export class CreateTask {
  constructor(private taskRepository: TaskRepository) {}

  async execute(input: CreateTask.Input): Promise<CreateTask.Output> {
    const newTask = {
      id: randomUUID(),
      title: input.title,
      completed: false,
    };
    const savedTask = await this.taskRepository.save(newTask);
    return savedTask;
  }
}

export namespace CreateTask {
  export type Input = {
    title: string;
  };

  export type Output = Task;
}
