
const Member = require('../models/memberModel');

// Get all members
const getAllMembers = (req, res) => {
    Member.getAllMembers((err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error retrieving members',
                error: err.message
            });
        }

        res.status(200).json(results);
    });
};

// Get member by ID
const getMemberById = (req, res) => {
    Member.getMemberById(req.params.id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error retrieving member',
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json(results[0]);
    });
};

// Add member
const addMember = (req, res) => {
    const { first_name, phone, email } = req.body;

    if (
        typeof first_name !== 'string' ||
        !first_name.trim() ||
        typeof phone !== 'string' ||
        !/^[0-9+\-\s()]{7,20}$/.test(phone.trim())
    ) {
        return res.status(400).json({
            message: 'Valid first name and phone are required'
        });
    }

    if (
        email &&
        (typeof email !== 'string' ||
         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    ) {
        return res.status(400).json({
            message: 'Please enter a valid email address'
        });
    }

    Member.addMember(req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error adding member',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Member added successfully',
            id: result.insertId
        });
    });
};

// Update member
const updateMember = (req, res) => {
    const { first_name, phone, email } = req.body;

    if (
        typeof first_name !== 'string' ||
        !first_name.trim() ||
        typeof phone !== 'string' ||
        !/^[0-9+\-\s()]{7,20}$/.test(phone.trim())
    ) {
        return res.status(400).json({
            message: 'Valid first name and phone are required'
        });
    }

    if (
        email &&
        (typeof email !== 'string' ||
         !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    ) {
        return res.status(400).json({
            message: 'Please enter a valid email address'
        });
    }

    Member.updateMember(req.params.id, req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error updating member',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member updated successfully'
        });
    });
};

// Delete member
const deleteMember = (req, res) => {
    Member.deleteMember(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error deleting member',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Member not found'
            });
        }

        res.status(200).json({
            message: 'Member deleted successfully'
        });
    });
};

module.exports = {
    getAllMembers,
    getMemberById,
    addMember,
    updateMember,
    deleteMember
};
