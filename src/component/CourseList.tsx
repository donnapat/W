import { useCourseStore } from "../store/courseStore";
import DropButton from "./DropButton";

const CourseList = () => {
  const courses = useCourseStore((state) => state.courses);
  const dropCourse = useCourseStore((state) => state.dropCourse);

  if (courses.length === 0) {
    return <p>ยังไม่มีรายวิชาที่ลงทะเบียน</p>;
  }

  return (
    <table style={{
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "12px"
    }}>
      <thead>
        <tr style={{ backgroundColor: "#7f43ff", color: "white" }}>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>รหัสวิชา</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>ชื่อวิชา (ไทย)</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>หน่วยกิต</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>เกรด</th>
          <th style={{ padding: "8px", border: "1px solid #ddd" }}>จัดการ</th>
        </tr>
      </thead>
      <tbody>
        {courses.map((course) => (
          <tr key={course.id} style={{ borderBottom: "1px solid #ddd" }}>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.code}</td>
            <td style={{ padding: "8px" }}>{course.nameTH}</td>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.credit}</td>
            <td style={{ padding: "8px", textAlign: "center" }}>{course.grade}</td>
            <td style={{ padding: "8px", textAlign: "center" }}>
              <DropButton onClick={() => dropCourse(course.id)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default CourseList;
