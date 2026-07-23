import { Student } from "../models/Student";

type DATA = {
    id: number;
    age?: number;
    student?: Student;
  }

type validChoices = "student" | "check" | "courseCheck"
export function validate(choice: validChoices, data:DATA, studentMap?: Map<number, Student>) {
  switch(choice) {
    case "student":
      return validateStudent(data.id, data.age!, studentMap!);
    case "check":
      return checkStudent(data.id, studentMap!);
    case "courseCheck":
      return checkCourse(data.student!);
  }
}

function validateStudent(id: number, age: number, studentMap:Map<number, Student>): {status:boolean, message: string} {
  if(studentMap.has(id)) return {status: false, message: "Student already exists"};
  if(age < 16 || age > 100) return {status: false, message:"Student age invalid"};
  return {status: true, message: ""};
}

function checkStudent(
	id: number,
	studentMap: Map<number, Student>,
): { status: boolean; message: string } {
	if (studentMap.has(id))
		return { status: false, message: "Student already exists" };
	return { status: true, message: "" };
} 

function checkCourse(
	student: Student,
): { status: boolean, message: string } {
  if(student.coursesEnrolled.length >= 5) return {status: false, message: "Student enrolled max courses"};

  return {message: "", status: true};
}