// src/component/CourseForm.tsx
import { useState } from "react";
import { useCourseStore } from "../store/courseStore";

const CourseForm = () => {
  const addCourse = useCourseStore((state) => state.addCourse);

  const [code, setCode] = useState("");
  const [nameTH, setNameTH] = useState("");
  const [nameEN, setNameEN] = useState("");
  const [teacher, setTeacher] = useState("");
  const [credit, setCredit] = useState(3);
  const [grade, setGrade] = useState("A");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCourse({ code, nameTH, nameEN, teacher, credit, grade });

    // clear form
    setCode("");
    setNameTH("");
    setNameEN("");
    setTeacher("");
    setCredit(3);
    setGrade("A");
  };

  return (
    <form onSubmit={handleSubmit} className="course-form">
      <input placeholder="รหัสวิชา" value={code} onChange={(e) => setCode(e.target.value)} required />
      <input placeholder="ชื่อวิชา (ไทย)" value={nameTH} onChange={(e) => setNameTH(e.target.value)} required />
      <input placeholder="ชื่อวิชา (อังกฤษ)" value={nameEN} onChange={(e) => setNameEN(e.target.value)} required />
      <input placeholder="อาจารย์ผู้สอน" value={teacher} onChange={(e) => setTeacher(e.target.value)} required />
      <input
        type="number"
        placeholder="หน่วยกิต"
        value={credit}
        onChange={(e) => setCredit(+e.target.value)}
        min={1}
        max={10}
        required
      />
      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
      </select>
      <button type="submit">เพิ่มวิชา</button>
    </form>
  );
};

export default CourseForm;
