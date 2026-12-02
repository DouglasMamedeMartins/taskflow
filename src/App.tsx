import { useState, type FormEvent } from "react";
import "./App.css";
import SummaryCard from "./components/SummaryCard/SummaryCard";
import TaskForm from "./components/TaskForm/TaskForm";
import type { Task, TaskFilter } from "./types/task";
import TaskFilters from "./components/TaskFilters/TaskFilters";
import TaskList from "./components/TaskList/TaskList";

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

          <TaskForm
            taskTitle={taskTitle}
            onTaskTitleChange={setTaskTitle}
            onSubmit={handleSubmit}
          />

          <TaskFilters
            filter={filter}
            totalTasks={totalTasks}
            pendingTasks={pendingTasks}
            completedTasks={completedTasks}
            onFilterChange={setFilter}
          />

          <TaskList
            tasks={filteredTasks}
            hasTasks={tasks.length > 0}
            editingTaskId={editingTaskId}
            editingTitle={editingTaskTitle}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onStartEdit={handleStartEdit}
            onSaveEdit={handleSaveEdit}
            onCancelEdit={handleCancelEdit}
            onEditingTitleChange={setEditingTaskTitle}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
