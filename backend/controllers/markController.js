const markModel = require("../models/markModel");
const studentModel = require("../models/studentModel");

const validateMark = (body) => {
  const { student_id, subject, marks } = body;

  if (!student_id || !subject || marks === undefined || marks === "") {
    return "Student, subject, and marks are required.";
  }

  if (Number(marks) < 0 || Number(marks) > 100) {
    return "Marks must be between 0 and 100.";
  }

  return null;
};

const createMark = async (req, res) => {
  try {
    const validationError = validateMark(req.body);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const student = await studentModel.getStudentById(req.body.student_id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    const mark = await markModel.createMark(req.body);

    return res.status(201).json({
      success: true,
      message: "Mark created successfully.",
      data: mark,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const getAllMarks = async (req, res) => {
  try {
    const marks = await markModel.getAllMarks();
    return res.status(200).json({ success: true, data: marks });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const updateMark = async (req, res) => {
  try {
    const validationError = validateMark(req.body);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const student = await studentModel.getStudentById(req.body.student_id);

    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found." });
    }

    const mark = await markModel.updateMark(req.params.id, req.body);

    if (!mark) {
      return res.status(404).json({ success: false, message: "Mark not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Mark updated successfully.",
      data: mark,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

const deleteMark = async (req, res) => {
  try {
    const mark = await markModel.deleteMark(req.params.id);

    if (!mark) {
      return res.status(404).json({ success: false, message: "Mark not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Mark deleted successfully.",
      data: mark,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createMark,
  getAllMarks,
  updateMark,
  deleteMark,
};
