import { Task } from "../../domain/entities/Task.js";

export interface TaskRepository {
  findAll(): Promise<Task[]>;

  findById(id: string): Promise<Task | undefined>;

  save(task: Task): Promise<Task>;

  update(task: Task): Promise<Task | undefined>;

  delete(id: string): Promise<boolean>;
}
