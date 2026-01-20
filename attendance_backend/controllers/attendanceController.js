const {
    markAttendance,
    getAttendanceByDate,
    getAttendanceSummary
} = require('../models/Attendance');

async function handleSubmitAttendance(req, res) {
    try {
        const { date, attendanceData } = req.body;
        
        if (!date || !attendanceData) {
            return res.status(400).json({
                success: false,
                message: 'Date and attendance data are required'
            });
        }
        
        for (let record of attendanceData) {
            await markAttendance(record.studentId, date, record.status);
        }
        
        res.json({ success: true, message: 'Attendance submitted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

async function handleGetAttendanceByDate(req, res) {
    try {
        const { date } = req.params;
        
        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Date is required'
            });
        }
        
        const attendance = await getAttendanceByDate(date);
        res.json({ success: true, data: attendance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

async function handleGetAttendanceSummary(req, res) {
    try {
        const { date } = req.params;
        
        if (!date) {
            return res.status(400).json({
                success: false,
                message: 'Date is required'
            });
        }
        
        const summary = await getAttendanceSummary(date);
        res.json({ success: true, data: summary });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = {
    handleSubmitAttendance,
    handleGetAttendanceByDate,
    handleGetAttendanceSummary
};
