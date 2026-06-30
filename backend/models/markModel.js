const pool = require("../config/db");

// Mark queries are kept in their own model so the code stays easy to follow.

const createMark = async (mark) => {
  const query = `
    INSERT INTO marks (student_id, subject, marks)
    VALUES ($1, $2, $3)
    RETURNING *;
  `;

  const values = [mark.student_id, mark.subject, mark.marks];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const getAllMarks = async () => {
  const query = `
    SELECT marks.*, students.first_name, students.last_name
    FROM marks
    JOIN students ON marks.student_id = students.student_id
    ORDER BY marks.mark_id DESC;
  `;

  const result = await pool.query(query);
  return result.rows;
};

const getMarkById = async (markId) => {
  const query = "SELECT * FROM marks WHERE mark_id = $1;";
  const result = await pool.query(query, [markId]);
  return result.rows[0];
};

const updateMark = async (markId, mark) => {
  const query = `
    UPDATE marks
    SET student_id = $1,
        subject = $2,
        marks = $3
    WHERE mark_id = $4
    RETURNING *;
  `;

  const values = [mark.student_id, mark.subject, mark.marks, markId];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const deleteMark = async (markId) => {
  const query = "DELETE FROM marks WHERE mark_id = $1 RETURNING *;";
  const result = await pool.query(query, [markId]);
  return result.rows[0];
};

module.exports = {
  createMark,
  getAllMarks,
  getMarkById,
  updateMark,
  deleteMark,
};
