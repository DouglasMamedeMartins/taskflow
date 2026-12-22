import { DomainError } from "../../../domain/errors/DomainError.js";
import { TaskTitle } from "../../../domain/value-objects/TaskTitle.js";

test("Deve criar um título válido", async () => {
  const title = new TaskTitle("Estudar SQL");

  expect(title.getValue()).toBe("Estudar SQL");
});

test("Deve retirar os espaços em branco", async () => {
  const title = new TaskTitle("     Estudar SQL     ");
  expect(title.getValue()).toBe("Estudar SQL");
});

test.each(["", "   ", "a".repeat(81)])(
  "não deve permitir título vazio",
  (invalidTitle) => {
    expect(() => new TaskTitle(invalidTitle)).toThrow(DomainError);
  },
);

test("deve aceitar título com exatamente 80 caracteres", () => {
  const validTitle = "a".repeat(80);

  const title = new TaskTitle(validTitle);

  expect(title.getValue()).toBe(validTitle);
});
