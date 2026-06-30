const express = require("express");
const studentController = require("../controllers/studentController");
const markController = require("../controllers/markController");

const router = express.Router();

// Student endpoints
router.post("/students", studentController.createStudent);
router.get("/students", studentController.getAllStudents);
router.get("/students/:id", studentController.getStudentById);
router.put("/students/:id", studentController.updateStudent);
router.delete("/students/:id", studentController.deleteStudent);

// Marks endpoints
router.post("/marks", markController.createMark);
router.get("/marks", markController.getAllMarks);
router.put("/marks/:id", markController.updateMark);
router.delete("/marks/:id", markController.deleteMark);

module.exports = router;
