import { DomainError } from "../errors/DomainError.js";

export class TaskTitle {
  private readonly value: string;

  constructor(title: string) {
    const normalizedTitle = title.trim();

    if (!normalizedTitle) {
      throw new DomainError("Título não pode estar vazio.");
    }

    if (normalizedTitle.length > 80) {
      throw new DomainError("Título deve ter no máximo 80 caracteres.");
    }

    this.value = normalizedTitle;
  }

  getValue(): string {
    return this.value;
  }
}
