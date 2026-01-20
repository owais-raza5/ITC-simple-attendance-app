const db = require('../config/db');

async function getAllStudents() {
    const [rows] = await db.query(
        'SELECT * FROM students WHERE is_active = 1 ORDER BY id ASC'
    );
    return rows;
}

async function getStudentById(id) {
    const [rows] = await db.query(
        'SELECT * FROM students WHERE id = ?',
        [id]
    );
    return rows[0];
}

async function addStudent(firstName, lastName) {
    const [result] = await db.query(
        'INSERT INTO students (first_name, last_name) VALUES (?, ?)',
        [firstName, lastName]
    );
    return result.insertId;
}

async function removeStudent(id) {
    const [result] = await db.query(
        'UPDATE students SET is_active = 0 WHERE id = ?',
        [id]
    );
    return result.affectedRows;
}

async function getHighestStudentId() {
    const [rows] = await db.query(
        'SELECT id FROM students ORDER BY id DESC LIMIT 1'
    );
    
    if (rows.length === 0) {
        return 2512000;
    }
    
    return rows[0].id;
}

module.exports = {
    getAllStudents,
    getStudentById,
    addStudent,
    removeStudent,
    getHighestStudentId
};
