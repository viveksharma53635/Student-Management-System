import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import StudentForm from "./components/StudentForm.jsx";
import StudentTable from "./components/StudentTable.jsx";
import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "./services/studentService.js";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadStudents = async () => {
    try {
      const response = await getStudents();
      setStudents(response.data.data);
    } catch (err) {
      setError("Unable to load students.");
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSaveStudent = async (student) => {
    try {
      setError("");
      setMessage("");

      if (selectedStudent) {
        await updateStudent(selectedStudent.student_id, student);
        setMessage("Student updated successfully.");
      } else {
        await createStudent(student);
        setMessage("Student added successfully.");
      }

      setSelectedStudent(null);
      loadStudents();
    } catch (err) {
      const apiMessage = err.response?.data?.message;
      setError(apiMessage || "Something went wrong.");
    }
  };

  const handleDeleteStudent = async (studentId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
      return;
    }

    try {
      setError("");
      setMessage("");
      await deleteStudent(studentId);
      setMessage("Student deleted successfully.");
      loadStudents();
    } catch (err) {
      const apiMessage = err.response?.data?.message;
      setError(apiMessage || "Unable to delete student.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="container py-4">
        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <div className="row g-4">
          <div className="col-lg-4">
            <StudentForm
              selectedStudent={selectedStudent}
              onSave={handleSaveStudent}
              onCancel={() => setSelectedStudent(null)}
            />
          </div>

          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title mb-3">Students List</h5>
                <StudentTable
                  students={students}
                  onEdit={setSelectedStudent}
                  onDelete={handleDeleteStudent}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;

