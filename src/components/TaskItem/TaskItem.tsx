import type { FormEventHandler } from "react";
import type { Task } from "../../types/task";
import "./TaskItem.css";

interface TaskItemProps {
  task: Task;
  isEditing: boolean;
  editingTitle: string;

  onToggle: () => void;
  onDelete: () => void;
  onStartEdit: () => void;
  onSaveEdit: FormEventHandler<HTMLFormElement>;
  onCancelEdit: () => void;
  onEditingTitleChange: (value: string) => void;
}

function TaskItem({
  task,
  isEditing,
  editingTitle,
  onToggle,
  onDelete,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingTitleChange,
}: TaskItemProps) {
  return (
    <li
      key={task.id}
      className={`task-item ${task.completed ? "task-item--completed" : ""}`}
    >
      {isEditing ? (
        <form className="task-edit-form" onSubmit={onSaveEdit}>
          <input
            type="text"
            value={editingTitle}
            onChange={(event) => onEditingTitleChange(event.target.value)}
            maxLength={80}
            aria-label="Novo título da tarefa"
            autoFocus
          />

          <button
            type="submit"
            className="task-save"
            disabled={!editingTitle.trim()}
          >
            Salvar
          </button>

          <button type="button" className="task-cancel" onClick={onCancelEdit}>
            Cancelar
          </button>
        </form>
      ) : (
        <>
          <div className="task-item__content">
            <button
              type="button"
              className="task-check"
              onClick={onToggle}
              aria-label="Alterar conclusão da tarefa"
            >
              {task.completed ? "✓" : ""}
            </button>

            <span className="task-item__title">{task.title}</span>
          </div>

          <div className="task-item__actions">
            <span
              className={`task-status ${task.completed ? "task-status--completed" : ""}`}
            >
              {task.completed ? "Concluída" : "Pendente"}
            </span>

            <button type="button" className="task-edit" onClick={onStartEdit}>
              Editar
            </button>

            <button type="button" className="task-delete" onClick={onDelete}>
              Excluir
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TaskItem;
