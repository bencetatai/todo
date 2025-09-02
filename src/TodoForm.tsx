import { useForm } from "react-hook-form";
import { useTodos } from "./TodosContext";

type FormValues = { title: string };

export default function TodoForm() {
  const { add } = useTodos();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: { title: "" }
  });

  const onSubmit = (data: FormValues) => {
    add(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", gap: 8 }}>
      <input
        {...register("title", {
          required: "Please enter a todo",
          minLength: { value: 2, message: "Too short" },
          validate: (v) => v.trim().length > 0 || "Cannot be only spaces",
        })}
        placeholder="New todo"
        style={{ flex: 1, padding: 6 }}
      />
      <button type="submit">Add</button>
      {errors.title && (
        <span style={{ color: "crimson" }}>{errors.title.message}</span>
      )}
    </form>
  );
}
