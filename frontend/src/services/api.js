const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}, token) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "The request failed.");
  }

  return data;
}

export function registerUser(formData) {
  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify(formData)
  });
}

export function loginUser(formData) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify(formData)
  });
}

export function getTodos(token) {
  return request("/todos", {}, token);
}

export function createTodo(title, token) {
  return request(
    "/todos",
    {
      method: "POST",
      body: JSON.stringify({ title })
    },
    token
  );
}

export function updateTodo(id, updates, token) {
  return request(
    `/todos/${id}`,
    {
      method: "PUT",
      body: JSON.stringify(updates)
    },
    token
  );
}

export function deleteTodo(id, token) {
  return request(
    `/todos/${id}`,
    {
      method: "DELETE"
    },
    token
  );
}
