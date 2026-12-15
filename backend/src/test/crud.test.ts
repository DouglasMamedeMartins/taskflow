import axios from "axios";
import { Task } from "../domain/entities/Task.js";

axios.defaults.validateStatus = () => true;

const baseUrl = "http://localhost:3333";

describe("GET /api/tasks", () => {
  test("Deve retornar todas as tarefas", async () => {
    const inputCreate = {
      title: "Teste title",
    };
    const responseCreate = await axios.post(
      `${baseUrl}/api/tasks`,
      inputCreate,
    );
    const outputCreate = responseCreate.data;
    const taskId = outputCreate.id;
    const response = await axios.get<Task[]>(`${baseUrl}/api/tasks`);
    const output = response.data;
    expect(response.status).toBe(200);
    expect(output).toBeInstanceOf(Array);
    expect(output.length).toBeGreaterThanOrEqual(1);
    const taskData = output.find((task) => task.id === taskId);
    expect(taskData).toBeTruthy();
    expect(taskData?.id).toBe(taskId);
    expect(taskData?.title).toBe(inputCreate.title);
    expect(taskData?.completed).toBeFalsy();
    await axios.delete(`${baseUrl}/api/tasks/${taskId}`);
  });
});

describe("GET /api/tasks/:id", () => {
  test("Deve retornar 404 caso não encontre uma tarefa", async () => {
    const task = {
      title: "Estudar Node JS",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);

    expect(responsePost.status).toBe(201);
    const responseGetById = await axios.get(`${baseUrl}/api/tasks/9999`);

    const outputGetById = responseGetById.data;

    expect(responseGetById.status).toBe(404);
    expect(outputGetById.message).toBe("Tarefa não encontrada.");
    await axios.delete(`${baseUrl}/api/tasks/${outputGetById.id}`);
  });

  test("Deve retornar 200 caso encontre uma tarefa", async () => {
    const task = {
      title: "Estudar React com Node",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);

    const outputPost = responsePost.data;

    expect(responsePost.status).toBe(201);

    const responseGetById = await axios.get(
      `${baseUrl}/api/tasks/${outputPost.id}`,
    );
    const outputGetById = responseGetById.data;

    expect(responseGetById.status).toBe(200);
    expect(outputGetById.id).toBe(outputPost.id);
    expect(outputGetById.title).toBe(outputPost.title);
    expect(outputGetById.completed).toBe(outputPost.completed);
    await axios.delete(`${baseUrl}/api/tasks/${outputGetById.id}`);
  });
});

describe("POST /api/tasks", () => {
  test("Deve cadastrar uma nova tarefa", async () => {
    const title = "Estudar React";
    const response = await axios.post<Task>(`${baseUrl}/api/tasks`, {
      title,
    });
    const output = response.data;
    expect(response.status).toBe(201);
    expect(output.id).toEqual(expect.any(String));
    expect(output.title).toBe(title);
    expect(output.completed).toBe(false);

    const responseGet = await axios.get<Task[]>(`${baseUrl}/api/tasks`);

    const outputGet = responseGet.data;

    const savedTask = outputGet.find((task) => task.id === output.id);
    expect(savedTask).toBeDefined();
    expect(savedTask?.id).toBe(output.id);
    expect(savedTask?.title).toBe(output.title);
    expect(savedTask?.completed).toBe(false);
    await axios.delete(`${baseUrl}/api/tasks/${output.id}`);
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
    async (invalidTitle) => {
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

describe("PATCH /tasks/:id", () => {
  test("Deve retornar 404 caso tarefa não seja encontrada", async () => {
    const idTitle = 99999;

    const response = await axios.patch(`${baseUrl}/api/tasks/${idTitle}`);
    const output = response.data;

    expect(response.status).toBe(404);
    expect(output.message).toBe("Tarefa não encontrada");
  });

  test.each([null, [], undefined])(
    "Deve retornar 400 caso body seja %s",
    async (invalidBody: any) => {
      const body = invalidBody;

      const task = {
        title: "Estudar React",
      };

      const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
      const outputPost = responsePost.data;
      expect(responsePost.status).toBe(201);

      const responsePatch = await axios.patch(
        `${baseUrl}/api/tasks/${outputPost.id}`,
        body,
      );

      const outputPatch = responsePatch.data;
      expect(responsePatch.status).toBe(400);
      expect(outputPatch.message).toBe("Corpo da requisição inválido");
    },
  );

  test("Deve retornar 400 caso title e completed seja undefined", async () => {
    const task = {
      title: "Estudar Node",
    };

    const newTask = {
      title: undefined,
      completed: undefined,
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
    const outputPost = responsePost.data;
    expect(responsePost.status).toBe(201);

    const responsePatch = await axios.patch(
      `${baseUrl}/api/tasks/${outputPost.id}`,
      newTask,
    );
    const outputPatch = responsePatch.data;
    expect(responsePatch.status).toBe(400);
    expect(outputPatch.message).toBe(
      "Envie pelo menos um campo para atualizar.",
    );
  });

  test("Deve retornar 400 caso título esteja vazio", async () => {
    const task = {
      title: "React",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
    const outputPost = responsePost.data;

    expect(responsePost.status).toBe(201);

    const newTask = {
      title: "",
    };

    const responsePatch = await axios.patch(
      `${baseUrl}/api/tasks/${outputPost.id}`,
      newTask,
    );

    const outputPatch = responsePatch.data;

    expect(responsePatch.status).toBe(400);
    expect(outputPatch.message).toBe("Título não pode estar vazio");
  });

  test.each([123, [], {}, true, false])(
    "Deve retornar 400 caso título seja %s",
    async (invalidTitle) => {
      const task = {
        title: "Estudar React",
      };

      const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
      const outputPost = responsePost.data;

      const newTask = {
        title: invalidTitle,
      };

      const responsePatch = await axios.patch(
        `${baseUrl}/api/tasks/${outputPost.id}`,
        newTask,
      );
      const outputPatch = responsePatch.data;

      expect(responsePatch.status).toBe(400);
      expect(outputPatch.message).toBe("Título inválido");
    },
  );

  test("Deve retornar 400 caso título tenha mais de 80 caracteres", async () => {
    const task = {
      title: "Estudar React",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
    const outputPost = responsePost.data;

    expect(responsePost.status).toBe(201);

    const newTask = {
      title: "A".repeat(81),
    };

    const responsePatch = await axios.patch(
      `${baseUrl}/api/tasks/${outputPost.id}`,
      newTask,
    );

    const outputPatch = responsePatch.data;

    expect(responsePatch.status).toBe(400);
    expect(outputPatch.message).toBe("Título deve ter no máximo 80 caracteres");
  });

  test.each(["", "123", 123, [], {}])(
    "Deve retornar 400 caso completed não seja %s",
    async (invalidCompleted: any) => {
      const task = {
        title: "Estudar node",
      };

      const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
      const outputPost = responsePost.data;

      expect(responsePost.status).toBe(201);

      const newTask = {
        completed: invalidCompleted,
      };

      const responsePatch = await axios.patch(
        `${baseUrl}/api/tasks/${outputPost.id}`,
        newTask,
      );
      const outputPatch = responsePatch.data;

      expect(responsePatch.status).toBe(400);
      expect(outputPatch.message).toBe(
        "Campo completed precisa ser true ou false",
      );
    },
  );

  test("Deve retornar 200 caso seja informado o titulo", async () => {
    const task = {
      title: "Estudar React",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
    const outputPost = responsePost.data;

    expect(responsePost.status).toBe(201);

    const newTask = {
      title: "Estudar Node JS",
    };

    const responsePatch = await axios.patch(
      `${baseUrl}/api/tasks/${outputPost.id}`,
      newTask,
    );

    const outputPatch = responsePatch.data;

    expect(responsePatch.status).toBe(200);
    expect(outputPatch.title).toBe(newTask.title);
    expect(outputPatch.completed).toBe(false);
    await axios.delete(`${baseUrl}/api/tasks/${outputPost.id}`);
  });

  test("Deve retornar 200 caso atualize o completed", async () => {
    const task = {
      title: "Estudar Flutter",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);
    const outputPost = responsePost.data;

    expect(responsePost.status).toBe(201);

    const newTask = {
      completed: true,
    };

    const responsePatch = await axios.patch(
      `${baseUrl}/api/tasks/${outputPost.id}`,
      newTask,
    );
    const outputPatch = responsePatch.data;
    expect(responsePatch.status).toBe(200);
    expect(outputPatch.title).toBe(task.title);
    expect(outputPatch.completed).toBe(newTask.completed);
    await axios.delete(`${baseUrl}/api/tasks/${outputPost.id}`);
  });
});

describe("DELETE /api/tasks/:id", () => {
  test("Deve retornar 200 caso encontre uma tarefa", async () => {
    const task = {
      title: "Estudar react",
    };

    const responsePost = await axios.post(`${baseUrl}/api/tasks`, task);

    const outputPost = responsePost.data;
    expect(responsePost.status).toBe(201);

    const taskIdDeleted = outputPost.id;

    const responseDelete = await axios.delete(
      `${baseUrl}/api/tasks/${taskIdDeleted}`,
    );

    const outputDelete = responseDelete.data;

    expect(responseDelete.status).toBe(200);
    expect(outputDelete.message).toBe("Tarefa excluída com sucesso.");

    const responseGetById = await axios.get(
      `${baseUrl}/api/tasks/${outputPost.id}`,
    );
    const outputGetById = responseGetById.data;

    expect(responseGetById.status).toBe(404);
    expect(outputGetById.message).toBe("Tarefa não encontrada.");
  });
  test("Deve retornar 404 caso não encontre uma tarefa", async () => {
    const responseDelete = await axios.delete(`${baseUrl}/api/tasks/99999`);

    const outputDelete = responseDelete.data;

    expect(responseDelete.status).toBe(404);
    expect(outputDelete.message).toBe("Tarefa não encontrada.");
  });
});
