const pool = require("../config/db");

// This model file only talks to PostgreSQL.
// Controllers call these functions instead of writing SQL directly.

const createStudent = async (student) => {
  const query = `
    INSERT INTO students (first_name, last_name, email, phone, dob, course)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;

  const values = [
    student.first_name,
    student.last_name,
    student.email,
    student.phone,
    student.dob,
    student.course,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

const getAllStudents = async () => {
  const query = "SELECT * FROM students ORDER BY student_id DESC;";
  const result = await pool.query(query);
  return result.rows;
};

const getStudentById = async (studentId) => {
  const query = "SELECT * FROM students WHERE student_id = $1;";
  const result = await pool.query(query, [studentId]);
  return result.rows[0];
};

const updateStudent = async (studentId, student) => {
  const query = `
    UPDATE students
    SET first_name = $1,
        last_name = $2,
        email = $3,
        phone = $4,
        dob = $5,
        course = $6
    WHERE student_id = $7
    RETURNING *;
  `;

  const values = [
    student.first_name,
    student.last_name,
    student.email,
    student.phone,
    student.dob,
    student.course,
    studentId,
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
};

const deleteStudent = async (studentId) => {
  const query = "DELETE FROM students WHERE student_id = $1 RETURNING *;";
  const result = await pool.query(query, [studentId]);
  return result.rows[0];
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
