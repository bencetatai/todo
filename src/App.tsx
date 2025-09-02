import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

export default function App() {
  return (
    <div style={{ maxWidth: 400, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Todos</h1>
      <TodoForm />
      <TodoList />
    </div>
  );
}
