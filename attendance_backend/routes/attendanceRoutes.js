const express = require('express');
const router = express.Router();
const {
    handleSubmitAttendance,
    handleGetAttendanceByDate,
    handleGetAttendanceSummary
} = require('../controllers/attendanceController');

router.post('/submit', handleSubmitAttendance);
router.get('/date/:date', handleGetAttendanceByDate);
router.get('/summary/:date', handleGetAttendanceSummary);

module.exports = router;
