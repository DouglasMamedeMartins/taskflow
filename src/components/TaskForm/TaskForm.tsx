import type { FormEventHandler } from "react";
import "./TaskForm.css";

interface TaskFormProps {
  taskTitle: string;
  onTaskTitleChange: (value: string) => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

function TaskForm({ taskTitle, onTaskTitleChange, onSubmit }: TaskFormProps) {
  return (
    <form id="task-form" className="task-form" onSubmit={onSubmit}>
      <label htmlFor="task-title" className="sr-only">
        Nome da tarefa
      </label>

      <input
        id="task-title"
        type="text"
        placeholder="Ex.: Estudar TypeScript..."
        value={taskTitle}
        onChange={(event) => onTaskTitleChange(event.target.value)}
        maxLength={80}
      />

      <button type="submit" disabled={!taskTitle.trim()}>
        Adicionar tarefa
      </button>
    </form>
  );
}

export default TaskForm;
