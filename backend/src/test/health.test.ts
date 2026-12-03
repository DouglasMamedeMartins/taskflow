import axios from "axios";

const baseUrl = "http://localhost:3333";

it("Deve retornar status 200", async () => {
  const response = await axios.get(`${baseUrl}/api/health`);
  const output = response.data;
  expect(response.status).toBe(200);
  expect(output).toBeTruthy();
  expect(output.status).toBe("ok");
  expect(output.message).toBe("TaskFlow API is running");
});
