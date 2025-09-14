import { useCourseStore } from "../store/courseStore";

const CourseDrop = () => {
  const droppedCourses = useCourseStore((state) => state.droppedCourses);

  if (droppedCourses.length === 0) {
    return <p>ยังไม่มีรายวิชาที่ถอน</p>;
  }

  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "12px",
      backgroundColor: "#fff3f3",
      borderRadius: "8px",
      boxShadow: "0 2px 8px rgba(229, 57, 53, 0.15)",
    }}>
      <thead>
        <tr style={{ backgroundColor: "#e53935", color: "white" }}>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>รหัสวิชา</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>ชื่อวิชา (ไทย)</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>หน่วยกิต</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>เกรด</th>
        </tr>
      </thead>
      <tbody>
        {droppedCourses.map((course) => (
          <tr key={course.id} style={{ borderBottom: "1px solid #ddd" }}>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.code}</td>
            <td style={{ padding: "8px" }}>{course.nameTH}</td>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.credit}</td>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.grade}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CourseDrop;
