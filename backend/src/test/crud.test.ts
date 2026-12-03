import axios from "axios";

const baseUrl = "http://localhost:3333";

describe("GET /api/tasks", () => {
  it("Deve retornar todas as tarefas", async () => {
    const response = await axios.get(`${baseUrl}/api/tasks`);
    const output = response.data;
    expect(response.status).toBe(200);
    expect(output).toEqual([]);
  });
});
