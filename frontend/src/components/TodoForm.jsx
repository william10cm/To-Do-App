import { useState } from "react";
import "./TodoForm.css";

function TodoForm({ onAddTodo, isSaving }) {
  const [title, setTitle] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "") {
      return;
    }

    await onAddTodo(title);
    setTitle("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="form-label" htmlFor="todo-title">
        New task
      </label>
      <div className="todo-form-row">
        <input
          id="todo-title"
          className="form-input"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Example: Review JavaScript notes"
        />
        <button className="button button-primary" type="submit" disabled={isSaving}>
          {isSaving ? "Adding..." : "Add"}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
