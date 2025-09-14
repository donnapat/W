import { useState } from "react";
import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";
import CourseForm from "./component/CourseForm";
import CourseList from "./component/CourseList";
import CourseDrop from "./component/CourseDrop";
import GPAResult from "./component/GPAResult";

const App = () => {
  const [mode, setMode] = useState<"todo" | "course">("todo");

  return (
    <div className="p-5 max-w-4xl mx-auto font-kanit bg-[#F0F4F8] min-h-screen">
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={() => setMode("todo")}
          className={`flex-grow min-w-[150px] py-3 rounded-lg font-semibold shadow-md transition-colors duration-300
            ${
              mode === "todo"
                ? "bg-[#A3CEF1] text-[#1E2A38] shadow-[#41729F]"
                : "bg-[#D7E9F7] text-[#41729F]"
            }
          `}
        >
          📋 ไปที่ Todo List
        </button>
        <button
          onClick={() => setMode("course")}
          className={`flex-grow min-w-[150px] py-3 rounded-lg font-semibold shadow-md transition-colors duration-300
            ${
              mode === "course"
                ? "bg-[#A3CEF1] text-[#1E2A38] shadow-[#41729F]"
                : "bg-[#D7E9F7] text-[#41729F]"
            }
          `}
        >
          🎓 ไปที่ถอนรายวิชา
        </button>
      </div>

      {mode === "todo" && (
        <>
          <h1 className="text-center text-[#274472] text-3xl font-extrabold mb-5">
            📋 ระบบ Todo List (Zustand)
          </h1>
          <TodoInput />
          <TodoList />
        </>
      )}

      {mode === "course" && (
        <div className="bg-[#D7E9F7] p-6 rounded-2xl shadow-lg">
          <h1 className="text-center text-[#274472] text-3xl font-extrabold mb-8">
            🎓 ระบบถอนรายวิชา (Zustand)
          </h1>

          <CourseForm />

          <h2 className="text-[#41729F] mt-8 mb-3 text-xl font-semibold">📚 รายวิชาที่ลงทะเบียน</h2>
          <CourseList />

          <h2 className="text-[#FF6F61] mt-8 mb-3 text-xl font-semibold">🗑️ รายวิชาที่ถอนแล้ว</h2>
          <CourseDrop />

          <GPAResult />
        </div>
      )}
    </div>
  );
};

export default App;
