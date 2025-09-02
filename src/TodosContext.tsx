import { createContext, useContext, ReactNode } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchTodos, addTodo, toggleTodo } from "./api";
import { Todo } from "./types";

type TodosCtx = {
  todos: Todo[] | undefined;
  isLoading: boolean;
  error: unknown;
  add: (title: string) => void;
  toggle: (todo: Todo) => void;
};

const Ctx = createContext<TodosCtx | null>(null);

export function TodosProvider({ children }: { children: ReactNode }) {
  const qc = useQueryClient();

  const { data, isLoading, error } = useQuery({ queryKey: ["todos"], queryFn: fetchTodos });

  const addMut = useMutation({
    mutationFn: addTodo,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  const toggleMut = useMutation({
    mutationFn: toggleTodo,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todos"] }),
  });

  return (
    <Ctx.Provider
      value={{
        todos: data,
        isLoading,
        error,
        add: (title) => addMut.mutate(title),
        toggle: (todo) => toggleMut.mutate(todo),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useTodos() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useTodos must be inside TodosProvider");
  return ctx;
}
