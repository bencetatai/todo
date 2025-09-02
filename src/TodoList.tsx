import { useTodos } from "./TodosContext";

export default function TodoList() {
  const { todos, isLoading, error, toggle } = useTodos();

  if (isLoading) return <p>Loading…</p>;
  if (error) throw error as Error;
  if (!todos?.length) return <p>No todos yet.</p>;

  return (
    <ul style={{ padding: 0, listStyle: "none" }}>
      {todos.map((t) => (
        <li key={t.id} style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}>
          <input type="checkbox" checked={t.completed} onChange={() => toggle(t)} />
          <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>{t.title}</span>
        </li>
      ))}
    </ul>
  );
}
