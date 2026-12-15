
import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [students, setStudents] = useState(
    () => JSON.parse(localStorage.getItem("students")) || []
  );

  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function addStudent(student) {
    setStudents([
      ...students,
      { ...student, id: crypto.randomUUID() }
    ]);
  }

  function editStudent(student) {
    setEditingStudent(student);
  }

  function updateStudent(updatedStudent) {
    setStudents(students.map(student =>
      student.id === editingStudent.id
        ? { ...updatedStudent, id: student.id }
        : student
    ));
    setEditingStudent(null);
  }

  function deleteStudent(id) {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter(student => student.id !== id));
    }
  }

  const filteredStudents = students.filter(student =>
    [student.name, student.roll, student.email].some(value =>
      value.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="app">

      <header>
        <h1>Student Management System</h1>
        <p>Register and manage student records</p>
      </header>

      <main>

        <div className="stats">
          <h3>Total Students: {students.length}</h3>
        </div>

        <StudentForm
          addStudent={addStudent}
          editingStudent={editingStudent}
          updateStudent={updateStudent}
          cancelEdit={() => setEditingStudent(null)}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <StudentList
          students={filteredStudents}
          editStudent={editStudent}
          deleteStudent={deleteStudent}
        />

      </main>

      <footer>
        <p>© 2026 Student Management System</p>
      </footer>

    </div>
  );
}

export default App;
