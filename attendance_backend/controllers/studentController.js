const {
    getAllStudents,
    addStudent,
    removeStudent,
    getHighestStudentId
} = require('../models/Student');

async function handleGetAllStudents(req, res) {
    try {
        const students = await getAllStudents();
        res.json({ success: true, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

async function handleGetNextStudentId(req, res) {
    try {
        const highestId = await getHighestStudentId();
        const nextId = highestId + 1;
        res.json({ success: true, nextId: nextId });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

async function handleAddStudent(req, res) {
    try {
        const { firstName, lastName } = req.body;
        
        if (!firstName || !lastName) {
            return res.status(400).json({
                success: false,
                message: 'First name and last name are required'
            });
        }
        
        const studentId = await addStudent(firstName, lastName);
        res.json({
            success: true,
            message: 'Student added successfully',
            studentId: studentId
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

async function handleRemoveStudent(req, res) {
    try {
        const { id } = req.params;
        
        if (!id) {
            return res.status(400).json({
                success: false,
                message: 'Student ID is required'
            });
        }
        
        await removeStudent(id);
        res.json({ success: true, message: 'Student removed successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = {
    handleGetAllStudents,
    handleGetNextStudentId,
    handleAddStudent,
    handleRemoveStudent
};
