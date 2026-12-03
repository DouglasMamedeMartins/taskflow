import axios from "axios";

interface TaskResponse {
  id: string;
  title: string;
  completed: boolean;
}

const baseUrl = "http://localhost:3333";

describe("GET /api/tasks", () => {
  it("Deve retornar todas as tarefas", async () => {
    const response = await axios.get<TaskResponse>(`${baseUrl}/api/tasks`);
    const output = response.data;
    expect(response.status).toBe(200);
    expect(output).toBeTruthy();
  });
});

describe("POST /api/tasks", () => {
  it("Deve cadastrar uma nova tarefa", async () => {
    const title = "Estudar React";
    const response = await axios.post<TaskResponse>(`${baseUrl}/api/tasks`, {
      title,
    });
    const output = response.data;

    expect(response.status).toBe(201);
    expect(output.id).toEqual(expect.any(String));
    expect(output.title).toBe(title);
    expect(output.completed).toBe(false);

    const responseGet = await axios.get<TaskResponse[]>(`${baseUrl}/api/tasks`);

    const outputGet = responseGet.data;

    const savedTask = outputGet.find((task) => task.id === output.id);
    expect(savedTask).toBeDefined();
    expect(savedTask?.id).toBe(output.id);
    expect(savedTask?.title).toBe(output.title);
    expect(savedTask?.completed).toBe(false);
  });
});
