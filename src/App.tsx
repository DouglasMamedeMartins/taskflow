import { useState, type FormEvent } from "react";
import "./App.css";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

type TaskFilter = "all" | "pending" | "completed";

type SummaryCardProps = {
  title: string;
  value: number;
  description: string;
  variant: "purple" | "green" | "orange";
};

function SummaryCard({ title, value, description, variant }: SummaryCardProps) {
  return (
    <article className={`summary-card summary-card--${variant}`}>
      <span className="summary-card__title">{title}</span>
      <strong className="summary-card__value">{value}</strong>

      <span className="summary-card__description">{description}</span>
    </article>
  );
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const [taskTitle, setTaskTitle] = useState("");

  const [filter, setFilter] = useState<TaskFilter>("all");

  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  const [editingTaskTitle, setEditingTaskTitle] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = taskTitle.trim();

    if (!title) {
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);

    setTaskTitle("");
  }

  function handleToggleTask(taskId: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleDeleteTask(taskId: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }

    if (filter === "completed") {
      return task.completed;
    }

    return true;
  });

  function handleStartEdit(task: Task) {
    setEditingTaskId(task.id);
    setEditingTaskTitle(task.title);
  }

  function handleCancelEdit() {
    setEditingTaskId(null);
    setEditingTaskTitle("");
  }

  function handleSaveEdit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = editingTaskTitle.trim();

    if (!title || !editingTaskId) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === editingTaskId ? { ...task, title } : task,
      ),
    );

    handleCancelEdit();
  }

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-shell">
      <header className="topbar">
        <a href="#" className="brand">
          <span className="brand__icon">T</span>
          <span>TaskFlow</span>
        </a>

        <span className="workspace-label">Meu espaço</span>
      </header>

      <main className="dashboard">
        <section className="page-heading">
          <div>
            <span className="eyebrow"> ORGANIZAÇÃO PESSOAL</span>
            <h1>Minhas tarefas</h1>
            <p>Organize seu dia, uma tarefa de cada vez.</p>
          </div>
        </section>

        <section className="summary-grid">
          <SummaryCard
            title="Total de tarefas"
            value={totalTasks}
            description="Tarefas cadastradas"
            variant="purple"
          />

          <SummaryCard
            title="pendentes"
            value={pendingTasks}
            description="Aguardando conclusão"
            variant="orange"
          />

          <SummaryCard
            title="Concluídas"
            value={completedTasks}
            description="tarefas finalizadas"
            variant="green"
          />
        </section>

        <section className="tasks-panel">
          <div className="panel-heading">
            <div>
              <h2>Minha lista</h2>
              <p>Gerencie suas tarefas.</p>
            </div>

            <span className="task-count">{totalTasks} tarefas</span>
          </div>

          <form id="task-form" className="task-form" onSubmit={handleSubmit}>
            <label htmlFor="task-title" className="sr-only">
              Nome da tarefa
            </label>

            <input
              id="task-title"
              type="text"
              placeholder="Ex.: Estudar TypeScript..."
              value={taskTitle}
              onChange={(event) => setTaskTitle(event.target.value)}
              maxLength={80}
            />

            <button type="submit" disabled={!taskTitle.trim()}>
              Adicionar tarefa
            </button>
          </form>

          <div
            className="task-filters"
            role="group"
            aria-label="Filtrar tarefas"
          >
            <button
              type="button"
              className={
                filter === "all"
                  ? "task-filter task-filter--active"
                  : "task-filter"
              }
              onClick={() => setFilter("all")}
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
              onClick={() => setFilter("pending")}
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
              onClick={() => setFilter("completed")}
            >
              Concluídas ({completedTasks})
            </button>
          </div>

          <ul className="task-list">
            {tasks.length === 0 ? (
              <li className="empty-state">
                <div className="empty-state__icon">✓</div>
                <h3>Nenhuma tarefa por enquanto</h3>
                <p>Comece adicionando sua primeira tarefa!</p>
              </li>
            ) : filteredTasks.length === 0 ? (
              <li className="empty-state">
                Nenhuma tarefa encontrada neste filtro.
              </li>
            ) : (
              filteredTasks.map((task) => (
                <li
                  key={task.id}
                  className={`task-item ${task.completed ? "task-item--completed" : ""}`}
                >
                  {editingTaskId === task.id ? (
                    <form className="task-edit-form" onSubmit={handleSaveEdit}>
                      <input
                        type="text"
                        value={editingTaskTitle}
                        onChange={(event) =>
                          setEditingTaskTitle(event.target.value)
                        }
                        maxLength={80}
                        aria-label="Novo título da tarefa"
                        autoFocus
                      />

                      <button
                        type="submit"
                        className="task-save"
                        disabled={!editingTaskTitle.trim()}
                      >
                        Salvar
                      </button>

                      <button
                        type="button"
                        className="task-cancel"
                        onClick={handleCancelEdit}
                      >
                        Cancelar
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="task-item__content">
                        <button
                          type="button"
                          className="task-check"
                          onClick={() => handleToggleTask(task.id)}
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

                        <button
                          type="button"
                          className="task-edit"
                          onClick={() => handleStartEdit(task)}
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          className="task-delete"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))
            )}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
