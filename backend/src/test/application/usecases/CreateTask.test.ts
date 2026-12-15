import type { TaskRepository } from "../../../application/repositories/TaskRepository.js";
import type { Task } from "../../../domain/entities/Task.js";
import { CreateTask } from "../../../usecases/CreateTask.js";
describe("CreateTask", () => {
  test("deve criar uma nova tarefa", async () => {
    const repository: TaskRepository = {
      findAll: vi.fn(),
      findById: vi.fn(),
      save: vi.fn(async (task: Task) => task),
      update: vi.fn(),
      delete: vi.fn(),
    };

    const createTask = new CreateTask(repository);

    const input = {
      title: "Estudar SQL",
    };

    const result = await createTask.execute(input);
    expect(result.id).toEqual(expect.any(String));
    expect(result.title).toBe(input.title);
    expect(result.completed).toBeFalsy();

    expect(repository.save).toHaveBeenCalledOnce();
  });
});
