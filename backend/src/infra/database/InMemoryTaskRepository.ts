import type { TaskRepository } from "../../application/repositories/TaskRepository.js";
import type { Task } from "../../domain/entities/Task.js";

export class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = [];

  async findAll(): Promise<Task[]> {
    return this.tasks.map((task) => ({ ...task }));
  }

  async findById(id: string): Promise<Task | undefined> {
    const task = this.tasks.find((task) => task.id === id);

    return task ? { ...task } : undefined;
  }

  async save(task: Task): Promise<Task> {
    this.tasks.push(task);

    return task;
  }
  async update(task: Task): Promise<Task | undefined> {
    const taskIndex = this.tasks.findIndex((newTask) => newTask.id === task.id);
    if (taskIndex === -1) {
      return undefined;
    }

    this.tasks[taskIndex] = task;

    return task;
  }
  async delete(id: string): Promise<boolean> {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);
    if (taskIndex === -1) {
      return false;
    }
    this.tasks.splice(taskIndex, 1);
    return true;
  }
}
