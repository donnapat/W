// src/components/TodoItem.tsx
import { useTodoStore } from "../store/todoStore";
import type { Todo } from "../store/todoStore"; // ✅ import type

type Props = {
  todo: Todo;
};

const TodoItem = ({ todo }: Props) => {
  const removeTodo = useTodoStore((state) => state.removeTodo);

  return (
    <li>
      {todo.text}
      <button onClick={() => removeTodo(todo.id)}>ลบ</button>
    </li>
  );
};

export default TodoItem;
