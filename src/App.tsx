import { useState } from "react";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";
import CourseForm from "./component/CourseForm";
import CourseList from "./component/CourseList";
import CourseDrop from "./component/CourseDrop";
import GPAResult from "./component/GPAResult";
import "./App.css";

const App = () => {
  const [mode, setMode] = useState<"todo" | "course">("todo");

  return (
    <div className="container">
      <div className="header-buttons">
        <button
          onClick={() => setMode("todo")}
          className={`btn-toggle ${mode === "todo" ? "active" : ""}`}
        >
          📋 ไปที่ Todo List
        </button>
        <button
          onClick={() => setMode("course")}
          className={`btn-toggle ${mode === "course" ? "active" : ""}`}
        >
          🎓 ไปที่ถอนรายวิชา
        </button>
      </div>

      {mode === "todo" && (
        <>
          <h1 className="title">📋 ระบบ Todo List (Zustand)</h1>
          <TodoInput />
          <TodoList />
        </>
      )}

      {mode === "course" && (
        <div className="section">
          <h1 className="title">🎓 ระบบถอนรายวิชา (Zustand)</h1>

          <CourseForm />

          <h2 className="section-title">📚 รายวิชาที่ลงทะเบียน</h2>
          <CourseList />

          <h2 className="section-title danger">🗑️ รายวิชาที่ถอนแล้ว</h2>
          <CourseDrop />

          <GPAResult />
        </div>
      )}
    </div>
  );
};

export default App;
