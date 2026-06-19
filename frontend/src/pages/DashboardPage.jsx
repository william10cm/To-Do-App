import { useEffect, useMemo, useState } from "react";
import TodoForm from "../components/TodoForm.jsx";
import TodoList from "../components/TodoList.jsx";
import { createTodo, deleteTodo, getTodos, updateTodo } from "../services/api";
import "./DashboardPage.css";

function DashboardPage({ token, user }) {
  const [todos, setTodos] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let shouldUpdatePage = true;

    async function loadTodos() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getTodos(token);

        if (shouldUpdatePage) {
          setTodos(data.todos);
        }
      } catch (requestError) {
        if (shouldUpdatePage) {
          setError(requestError.message);
        }
      } finally {
        if (shouldUpdatePage) {
          setIsLoading(false);
        }
      }
    }

    loadTodos();

    return () => {
      shouldUpdatePage = false;
    };
  }, [token]);

  const stats = useMemo(() => {
    const completedCount = todos.filter((todo) => todo.completed).length;

    return {
      completed: completedCount,
      remaining: todos.length - completedCount
    };
  }, [todos]);

  async function handleAddTodo(title) {
    setIsSaving(true);
    setError("");

    try {
      const data = await createTodo(title, token);
      setTodos((currentTodos) => [data.todo, ...currentTodos]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleTodo(todo) {
    setError("");

    try {
      const data = await updateTodo(todo.id, { completed: !todo.completed }, token);
      replaceTodo(data.todo);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleUpdateTodo(todo, nextTitle) {
    setError("");

    try {
      const data = await updateTodo(todo.id, { title: nextTitle }, token);
      replaceTodo(data.todo);
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function handleDeleteTodo(todoId) {
    setError("");

    try {
      await deleteTodo(todoId, token);
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== todoId));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function replaceTodo(updatedTodo) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
  }

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>{user?.name ? `${user.name}'s Tasks` : "Your Tasks"}</h1>
          <p className="dashboard-subtitle">Add tasks, edit titles, and track what is finished.</p>
        </div>

        <div className="dashboard-stats" aria-label="Todo statistics">
          <div className="stat-box">
            <span className="stat-number">{stats.remaining}</span>
            <span className="stat-label">Remaining</span>
          </div>
          <div className="stat-box">
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
      </div>

      <div className="dashboard-panel">
        <TodoForm onAddTodo={handleAddTodo} isSaving={isSaving} />

        {error && <p className="message message-error">{error}</p>}
        {isLoading ? (
          <p className="loading-text">Loading tasks...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggleTodo={handleToggleTodo}
            onUpdateTodo={handleUpdateTodo}
            onDeleteTodo={handleDeleteTodo}
          />
        )}
      </div>
    </section>
  );
}

export default DashboardPage;
