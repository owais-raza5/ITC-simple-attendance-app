const db = require('../config/db');

async function markAttendance(studentId, date, status) {
    const [result] = await db.query(
        `INSERT INTO attendance (student_id, date, status) 
         VALUES (?, ?, ?) 
         ON DUPLICATE KEY UPDATE status = ?`,
        [studentId, date, status, status]
    );
    return result;
}

async function getAttendanceByDate(date) {
    const [rows] = await db.query(
        `SELECT a.student_id, a.date, a.status, 
                s.id, s.first_name, s.last_name
         FROM attendance a 
         JOIN students s ON a.student_id = s.id 
         WHERE a.date = ? AND s.is_active = 1`,
        [date]
    );
    return rows;
}

async function getAttendanceSummary(date) {
    const [rows] = await db.query(
        `SELECT status, COUNT(*) as count
         FROM attendance
         WHERE date = ?
         GROUP BY status`,
        [date]
    );
    return rows;
}

module.exports = {
    markAttendance,
    getAttendanceByDate,
    getAttendanceSummary
};
