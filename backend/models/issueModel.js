
const db = require('../config/db');

// Get all issued books
const getAllIssues = (callback) => {
    const sql = `
        SELECT
            bi.id,
            bi.book_id,
            bi.member_id,
            bi.issue_date,
            bi.due_date,
            bi.return_date,
            bi.status,
            b.title AS book_title,
            m.first_name,
            m.last_name
        FROM book_issues bi
        JOIN books b ON bi.book_id = b.id
        JOIN members m ON bi.member_id = m.id
        ORDER BY bi.id DESC
    `;

    db.query(sql, callback);
};

// Get issue by ID
const getIssueById = (id, callback) => {
    const sql = `
        SELECT * FROM book_issues
        WHERE id = ?
    `;

    db.query(sql, [id], callback);
};

// Issue a book
const issueBook = (issue, callback) => {
    const sql = `
        INSERT INTO book_issues
        (book_id, member_id, issue_date, due_date, status)
        VALUES (?, ?, ?, ?, 'Issued')
    `;

    const values = [
        issue.book_id,
        issue.member_id,
        issue.issue_date,
        issue.due_date
    ];

    db.query(sql, values, callback);
};

// Return a book
const returnBook = (id, callback) => {
    const sql = `
        UPDATE book_issues
        SET return_date = CURDATE(),
            status = 'Returned'
        WHERE id = ? AND status = 'Issued'
    `;

    db.query(sql, [id], callback);
};

// Delete issue record
const deleteIssue = (id, callback) => {
    const sql = `
        DELETE FROM book_issues
        WHERE id = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllIssues,
    getIssueById,
    issueBook,
    returnBook,
    deleteIssue
};
