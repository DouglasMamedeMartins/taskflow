import type { FormEventHandler } from "react";
import type { Task } from "../../types/task";
import TaskItem from "../TaskItem/TaskItem";
import "./TaskList.css";

interface TaskListProps {
  tasks: Task[];
  hasTasks: boolean;
  editingTaskId: string | null;
  editingTitle: string;

  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onStartEdit: (task: Task) => void;
  onSaveEdit: FormEventHandler<HTMLFormElement>;
  onCancelEdit: () => void;
  onEditingTitleChange: (value: string) => void;
}

function TaskList({
  tasks,
  hasTasks,
  editingTaskId,
  editingTitle,
  onToggleTask,
  onDeleteTask: onDeletetask,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onEditingTitleChange,
}: TaskListProps) {
  return (
    <ul className="task-list">
      {!hasTasks ? (
        <li className="empty-state">
          <div className="empty-state__icon">✓</div>
          <h3>Nenhuma tarefa por enquanto</h3>
          <p>Comece adicionando sua primeira tarefa!</p>
        </li>
      ) : tasks.length === 0 ? (
        <li className="empty-state">Nenhuma tarefa encontrada neste filtro.</li>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isEditing={editingTaskId === task.id}
            editingTitle={editingTitle}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeletetask(task.id)}
            onStartEdit={() => onStartEdit(task)}
            onSaveEdit={onSaveEdit}
            onCancelEdit={onCancelEdit}
            onEditingTitleChange={onEditingTitleChange}
          />
        ))
      )}
    </ul>
  );
}

export default TaskList;
