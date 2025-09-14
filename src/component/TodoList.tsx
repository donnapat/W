import { useTodoStore } from "../store/todoStore";

const TodoList = () => {
  const todos = useTodoStore((state) => state.todos);
  const removeTodo = useTodoStore((state) => state.removeTodo);

  if (todos.length === 0) {
    return <p className="empty-message">ยังไม่มีงานในรายการ</p>;
  }

  return (
    <ul className="todo-list" aria-label="รายการงาน">
      {todos.map((todo) => (
        <li key={todo.id} className="todo-item">
          <span>{todo.text}</span>
          <button
            onClick={() => removeTodo(todo.id)}
            aria-label={`ลบงาน: ${todo.text}`}
            className="delete-button"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
