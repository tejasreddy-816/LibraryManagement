
const db = require('../config/db');

// Get all members
const getAllMembers = (callback) => {
    const sql = 'SELECT * FROM members ORDER BY id DESC';
    db.query(sql, callback);
};

// Get member by ID
const getMemberById = (id, callback) => {
    const sql = 'SELECT * FROM members WHERE id = ?';
    db.query(sql, [id], callback);
};

// Add member
const addMember = (member, callback) => {
    const sql = `
        INSERT INTO members
        (first_name, last_name, email, phone, address, membership_date)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
        member.first_name,
        member.last_name || null,
        member.email || null,
        member.phone,
        member.address || null,
        member.membership_date || null
    ];

    db.query(sql, values, callback);
};

// Update member
const updateMember = (id, member, callback) => {
    const sql = `
        UPDATE members
        SET first_name = ?, last_name = ?, email = ?,
            phone = ?, address = ?
        WHERE id = ?
    `;

    const values = [
        member.first_name,
        member.last_name || null,
        member.email || null,
        member.phone,
        member.address || null,
        id
    ];

    db.query(sql, values, callback);
};

// Delete member
const deleteMember = (id, callback) => {
    const sql = 'DELETE FROM members WHERE id = ?';
    db.query(sql, [id], callback);
};

module.exports = {
    getAllMembers,
    getMemberById,
    addMember,
    updateMember,
    deleteMember
};

