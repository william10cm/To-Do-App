const pool = require("../config/db");

async function getTodos(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, title, completed, user_id, created_at
       FROM todos
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    return res.json({ todos: result.rows });
  } catch (error) {
    console.error("Get todos error:", error);
    return res.status(500).json({ message: "Something went wrong while loading todos." });
  }
}

async function createTodo(req, res) {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ message: "Todo title is required." });
  }

  try {
    const result = await pool.query(
      `INSERT INTO todos (title, user_id)
       VALUES ($1, $2)
       RETURNING id, title, completed, user_id, created_at`,
      [title.trim(), req.user.id]
    );

    return res.status(201).json({
      message: "Todo created.",
      todo: result.rows[0]
    });
  } catch (error) {
    console.error("Create todo error:", error);
    return res.status(500).json({ message: "Something went wrong while creating the todo." });
  }
}

async function updateTodo(req, res) {
  const { id } = req.params;
  const { title, completed } = req.body;

  try {
    const existingTodo = await pool.query(
      "SELECT id, title, completed FROM todos WHERE id = $1 AND user_id = $2",
      [id, req.user.id]
    );

    if (existingTodo.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found." });
    }

    const currentTodo = existingTodo.rows[0];
    const nextTitle = title === undefined ? currentTodo.title : title.trim();
    const nextCompleted = typeof completed === "boolean" ? completed : currentTodo.completed;

    if (nextTitle === "") {
      return res.status(400).json({ message: "Todo title cannot be empty." });
    }

    const result = await pool.query(
      `UPDATE todos
       SET title = $1, completed = $2
       WHERE id = $3 AND user_id = $4
       RETURNING id, title, completed, user_id, created_at`,
      [nextTitle, nextCompleted, id, req.user.id]
    );

    return res.json({
      message: "Todo updated.",
      todo: result.rows[0]
    });
  } catch (error) {
    console.error("Update todo error:", error);
    return res.status(500).json({ message: "Something went wrong while updating the todo." });
  }
}

async function deleteTodo(req, res) {
  const { id } = req.params;

  try {
    const result = await pool.query(
      "DELETE FROM todos WHERE id = $1 AND user_id = $2 RETURNING id",
      [id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Todo not found." });
    }

    return res.json({ message: "Todo deleted." });
  } catch (error) {
    console.error("Delete todo error:", error);
    return res.status(500).json({ message: "Something went wrong while deleting the todo." });
  }
}

module.exports = {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo
};
