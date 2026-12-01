import type { TaskFilter } from "../../types/task";
import "./TaskFilters.css";

interface TaskFiltersProps {
  filter: TaskFilter;
  totalTasks: number;
  pendingTasks: number;
  completedTasks: number;
  onFilterChange: (filter: TaskFilter) => void;
}

function TaskFilters({
  filter,
  totalTasks,
  pendingTasks,
  completedTasks,
  onFilterChange,
}: TaskFiltersProps) {
  return (
    <div className="task-filters" role="group" aria-label="Filtrar tarefas">
      <button
        type="button"
        className={
          filter === "all" ? "task-filter task-filter--active" : "task-filter"
        }
        onClick={() => onFilterChange("all")}
      >
        Todas ({totalTasks})
      </button>

      <button
        type="button"
        className={
          filter === "pending"
            ? "task-filter task-filter--active"
            : "task-filter"
        }
        onClick={() => onFilterChange("pending")}
      >
        Pendentes ({pendingTasks})
      </button>

      <button
        type="button"
        className={
          filter === "completed"
            ? "task-filter task-filter--active"
            : "task-filter"
        }
        onClick={() => onFilterChange("completed")}
      >
        Concluídas ({completedTasks})
      </button>
    </div>
  );
}

export default TaskFilters;
