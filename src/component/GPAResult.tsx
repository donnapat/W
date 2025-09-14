import React from "react";
import { useCourseStore } from "../store/courseStore"; // ปรับ path ตามจริง

const gradePoints: Record<string, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

const GPAResult: React.FC = () => {
  const courses = useCourseStore((state) => state.courses);

  const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
  const totalPoints = courses.reduce(
    (sum, c) => sum + c.credit * (gradePoints[c.grade] ?? 0),
    0
  );

  const gpa = totalCredits === 0 ? "0.00" : (totalPoints / totalCredits).toFixed(2);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2 style={{ color: "#6a1b9a" }}>
        🎓 GPA รวม: <span style={{ fontWeight: "bold" }}>{gpa}</span>
      </h2>
    </div>
  );
};

export default GPAResult;
