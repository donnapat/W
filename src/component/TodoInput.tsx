import { useState } from "react";
import { useTodoStore } from "../store/todoStore";

const TodoInput = () => {
  const [input, setInput] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleAdd = () => {
    if (input.trim() === "") return;
    addTodo(input.trim());
    setInput("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="todo-input-wrapper">
      <input
        type="text"
        placeholder="เพิ่มงาน..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyPress}
        aria-label="เพิ่มงานในรายการ"
      />
      <button onClick={handleAdd} aria-label="เพิ่มงาน">เพิ่ม</button>
    </div>
  );
};

export default TodoInput;
