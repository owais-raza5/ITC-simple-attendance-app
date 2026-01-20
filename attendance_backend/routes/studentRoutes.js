const express = require("express");
const router = express.Router();
const {
    handleGetAllStudents,
    handleGetNextStudentId,
    handleAddStudent,
    handleRemoveStudent
} = require("../controllers/studentController");

router.get("/", handleGetAllStudents);
router.get("/next-id", handleGetNextStudentId);
router.post("/add", handleAddStudent);
router.delete("/remove/:id", handleRemoveStudent);

module.exports = router;
