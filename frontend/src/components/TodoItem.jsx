import { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(todo.title);

  async function handleSave(event) {
    event.preventDefault();

    if (draftTitle.trim() === "") {
      return;
    }

    await onUpdateTodo(todo, draftTitle);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraftTitle(todo.title);
    setIsEditing(false);
  }

  return (
    <li className={todo.completed ? "todo-item todo-item-completed" : "todo-item"}>
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggleTodo(todo)}
        aria-label={`Mark ${todo.title} as ${todo.completed ? "not complete" : "complete"}`}
      />

      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSave}>
          <input
            className="form-input todo-edit-input"
            type="text"
            value={draftTitle}
            onChange={(event) => setDraftTitle(event.target.value)}
            aria-label="Edit task title"
          />
          <div className="todo-actions">
            <button className="button button-primary" type="submit">
              Save
            </button>
            <button className="button button-secondary" type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <span className="todo-title">{todo.title}</span>
          <div className="todo-actions">
            <button className="button button-secondary" type="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button className="button button-danger" type="button" onClick={() => onDeleteTodo(todo.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
