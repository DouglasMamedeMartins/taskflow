import axios from "axios";

axios.defaults.validateStatus = () => true;

interface TaskResponse {
  id: string;
  title: string;
  completed: boolean;
}

const baseUrl = "http://localhost:3333";

describe("GET /api/tasks", () => {
  test("Deve retornar todas as tarefas", async () => {
    const response = await axios.get<TaskResponse>(`${baseUrl}/api/tasks`);
    const output = response.data;
    expect(response.status).toBe(200);
    expect(output).toBeTruthy();
  });
});

describe("POST /api/tasks", () => {
  test("Deve cadastrar uma nova tarefa", async () => {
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

  test("Deve retornar 400 caso tarefa tenha mais que 80 caracteres", async () => {
    const title = "A".repeat(81);
    const response = await axios.post(`${baseUrl}/api/tasks`, {
      title,
    });
    const output = response.data;

    expect(response.status).toBe(400);
    expect(output.message).toBe("Título deve ter no máximo 80 caracteres.");
  });

  test.each([123, true])(
    "Deve retornar 400 caso uma tarefa seja %s",
    async (invalidTitle: any) => {
      const title = invalidTitle;
      const response = await axios.post(`${baseUrl}/api/tasks`, {
        title,
      });

      const output = response.data;
      expect(response.status).toBe(400);
      expect(output.message).toBe("Título deve ser um texto.");
    },
  );

  test("Deve retornar 400 caso título esteja vazio", async () => {
    const title = "";
    const response = await axios.post(`${baseUrl}/api/tasks`, {
      title,
    });
    const output = response.data;
    expect(response.status).toBe(400);
    expect(output.message).toBe("Título não pode ser vazio.");
  });
});
