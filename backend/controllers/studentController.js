const studentModel = require("../models/studentModel");

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const validateStudent = (body) => {
  const { first_name, last_name, email, phone, dob, course } = body;

  if (!first_name || !last_name || !email || !phone || !dob || !course) {
    return "All student fields are required.";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  if (phone.length < 10 || phone.length > 15) {
    return "Phone number must be between 10 and 15 characters.";
  }

  return null;
};

const createStudent = async (req, res) => {
  try {
    const validationError = validateStudent(req.body);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const student = await studentModel.createStudent(req.body);

    return res.status(201).json({
      success: true,
      message: "Student created successfully.",
      data: student,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({
        success: false,
        message: "A student with this email already exists.",
      });
    }

    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await studentModel.getAllStudents();
    return res.status(200).json({ success: true, data: students });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await studentModel.getStudentById(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    return res.status(200).json({ success: true, data: student });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const validationError = validateStudent(req.body);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const student = await studentModel.updateStudent(req.params.id, req.body);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully.",
      data: student,
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({
        success: false,
        message: "A student with this email already exists.",
      });
    }

    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await studentModel.deleteStudent(req.params.id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully.",
      data: student,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
