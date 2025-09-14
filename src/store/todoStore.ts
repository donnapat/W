import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

type Todo = {
  id: string;
  text: string;
};

type TodoStore = {
  todos: Todo[];
  addTodo: (text: string) => void;
  removeTodo: (id: string) => void;
};

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (text) =>
    set((state) => ({
      todos: [...state.todos, { id: uuidv4(), text }],
    })),
  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),
}));

export type { Todo }; // ✅ เพิ่มบรรทัดนี้
