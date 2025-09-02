import { Todo } from "./types";

const BASE = "https://jsonplaceholder.typicode.com/todos";

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(BASE + "?_limit=5");
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}

export async function addTodo(title: string): Promise<Todo> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, completed: false }),
  });
  if (!res.ok) throw new Error("Failed to add todo");
  return res.json();
}

export async function toggleTodo(todo: Todo): Promise<Todo> {
  const res = await fetch(`${BASE}/${todo.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed: !todo.completed }),
  });
  if (!res.ok) throw new Error("Failed to update todo");
  return res.json();
}
