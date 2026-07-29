import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: 'Allen' },
    { id: 2, name: 'Brek' },
    { id: 3, name: 'Forst' },
  ];
  getStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student) throw new NotFoundException('Student Not Found!');

    return student;
  }

  createStudent(data: { id: number; name: string }) {
    const newStudent = { ...data };
    this.students.push(newStudent);
    return newStudent;
  }

  updateStudent(id: number, data: { id: number; name: string }) {
    const indexforElementToUpdate = this.students.findIndex((s) => s.id === id);
    if (indexforElementToUpdate === -1)
      throw new NotFoundException('Id not found!');

    const updatedData = { ...data };

    this.students[indexforElementToUpdate] = updatedData;

    return updatedData;
  }

  patchStudent(id: number, data: Partial<{ id: number; name: string }>) {
    const student = this.getStudentById(id);
    Object.assign(student, data); 
    return student;
  }

  deleteStudent(id: number) {
    const indexforElementoDelete = this.students.findIndex((s) => s.id === id);

    if (indexforElementoDelete === -1)
      throw new NotFoundException('Student not found!');
    const [deleted] = this.students.splice(indexforElementoDelete, 1);
    return {message:"Student Deleted Succesfully", deleted};
  }
}
