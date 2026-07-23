import { Student } from "../models/Student";
import { validate } from "../validation/validate";

export class StudentService {
  private students = new Map<number, Student>;
  
  createStudent(
    id:number,
    name: string,
    age: number,
  ): void {
    const result = validate("student", {id, age}, this.students);
    if(!result.status) {
      console.log(result.message);
      return;
    }

    const student = new Student(id, name, age);
    this.students.set(id, student);
    console.log("Student created successfully");
  }

  enrollStudent(
    id: number, 
    course: string,
  ): void {
    let result = validate("check", {id}, this.students);
    if(!result.status) {
      console.log(result.message);
      return;
    }
    const student = this.students.get(id);
    result = validate("courseCheck", {id, student});
    if(!result.status) {
      console.log(result.message);
      return;
    }

    student?.coursesEnrolled.push(course);
    console.log("Course enrolled successfully");
  }

  
}