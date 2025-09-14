import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";

export type Course = {
  id: string;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: string; // A, B+, B, ...
};

type CourseStore = {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Omit<Course, "id">) => void;
  dropCourse: (id: string) => void;
  calculateGPA: () => number;
};

const gradeToPoint = (grade: string): number => {
  const map: Record<string, number> = {
    A: 4,
    "B+": 3.5,
    B: 3,
    "C+": 2.5,
    C: 2,
    "D+": 1.5,
    D: 1,
    F: 0,
  };
  return map[grade] ?? 0;
};

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  droppedCourses: [],

  addCourse: (course) => {
    const newCourse = { id: uuidv4(), ...course };
    set((state) => ({
      courses: [...state.courses, newCourse],
    }));
  },

  dropCourse: (id) => {
    const state = get();
    const toDrop = state.courses.find((c) => c.id === id);
    if (!toDrop) return;

    set({
      courses: state.courses.filter((c) => c.id !== id),
      droppedCourses: [...state.droppedCourses, toDrop],
    });
  },

  calculateGPA: () => {
    const courses = get().courses;
    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = courses.reduce(
      (sum, c) => sum + gradeToPoint(c.grade) * c.credit,
      0
    );
    return totalCredits === 0 ? 0 : totalPoints / totalCredits;
  },
}));
