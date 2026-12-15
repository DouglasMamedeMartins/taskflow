import type { TaskRepository } from "../../../application/repositories/TaskRepository.js";
import type { Task } from "../../../domain/entities/Task.js";
import { DomainError } from "../../../domain/errors/DomainError.js";
import { CreateTask } from "../../../usecases/CreateTask.js";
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
  expect(result.completed).toBe(false);

  expect(repository.save).toHaveBeenCalledWith(result);
});

test.each(["", "   ", "A".repeat(81)])(
  "Deve rejeitar a chamada caso título seja inválido",
  async (invalidTitle) => {
    const repository: TaskRepository = {
      findAll: vi.fn(),
      findById: vi.fn(),
      save: vi.fn(async (task: Task) => task),
      update: vi.fn(),
      delete: vi.fn(),
    };

    const createTask = new CreateTask(repository);
    const input = {
      title: invalidTitle,
    };
    await expect(createTask.execute(input)).rejects.toThrow(DomainError);
    expect(repository.save).not.toHaveBeenCalled();
  },
);
