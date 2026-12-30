
const Issue = require('../models/issueModel');
const db = require('../config/db');

// Get all issue records and automatically update overdue books
const getAllIssues = (req, res) => {
    db.query(
        `UPDATE book_issues
         SET status = 'Overdue'
         WHERE status = 'Issued'
         AND due_date < CURDATE()`,
        (updateError) => {
            if (updateError) {
                return res.status(500).json({
                    message: 'Error updating overdue records',
                    error: updateError.message
                });
            }

            Issue.getAllIssues((err, results) => {
                if (err) {
                    return res.status(500).json({
                        message: 'Error retrieving issue records',
                        error: err.message
                    });
                }

                res.status(200).json(results);
            });
        }
    );
};

// Get issue by ID
const getIssueById = (req, res) => {
    Issue.getIssueById(req.params.id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error retrieving issue record',
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Issue record not found'
            });
        }

        res.status(200).json(results[0]);
    });
};

// Issue a book
const issueBook = (req, res) => {
    const { book_id, member_id, issue_date, due_date } = req.body;

    if (
        !Number.isInteger(Number(book_id)) ||
        Number(book_id) < 1 ||
        !Number.isInteger(Number(member_id)) ||
        Number(member_id) < 1 ||
        !issue_date ||
        !due_date
    ) {
        return res.status(400).json({
            message: 'Valid book, member, issue date and due date are required'
        });
    }

    if (due_date < issue_date) {
        return res.status(400).json({
            message: 'Due date cannot be earlier than issue date'
        });
    }

    db.getConnection((connectionError, connection) => {
        if (connectionError) {
            return res.status(500).json({
                message: 'Database connection failed'
            });
        }

        connection.beginTransaction(err => {
            if (err) {
                connection.release();
                return res.status(500).json({
                    message: 'Could not start transaction'
                });
            }

            connection.query(
                'SELECT available_copies FROM books WHERE id = ? FOR UPDATE',
                [book_id],
                (bookError, books) => {
                    if (bookError || books.length === 0) {
                        return connection.rollback(() => {
                            connection.release();
                            res.status(bookError ? 500 : 404).json({
                                message: bookError
                                    ? 'Error checking book'
                                    : 'Book not found'
                            });
                        });
                    }

                    if (books[0].available_copies < 1) {
                        return connection.rollback(() => {
                            connection.release();
                            res.status(400).json({
                                message: 'No copies of this book are available'
                            });
                        });
                    }

                    connection.query(
                        'SELECT id FROM members WHERE id = ?',
                        [member_id],
                        (memberError, members) => {
                            if (memberError || members.length === 0) {
                                return connection.rollback(() => {
                                    connection.release();
                                    res.status(memberError ? 500 : 404).json({
                                        message: memberError
                                            ? 'Error checking member'
                                            : 'Member not found'
                                    });
                                });
                            }

                            connection.query(
                                `INSERT INTO book_issues
                                (book_id, member_id, issue_date, due_date, status)
                                VALUES (?, ?, ?, ?, 'Issued')`,
                                [book_id, member_id, issue_date, due_date],
                                (issueError, result) => {
                                    if (issueError) {
                                        return connection.rollback(() => {
                                            connection.release();
                                            res.status(500).json({
                                                message: 'Error issuing book'
                                            });
                                        });
                                    }

                                    connection.query(
                                        `UPDATE books
                                         SET available_copies = available_copies - 1
                                         WHERE id = ?`,
                                        [book_id],
                                        updateError => {
                                            if (updateError) {
                                                return connection.rollback(() => {
                                                    connection.release();
                                                    res.status(500).json({
                                                        message: 'Error updating book copies'
                                                    });
                                                });
                                            }

                                            connection.commit(commitError => {
                                                if (commitError) {
                                                    return connection.rollback(() => {
                                                        connection.release();
                                                        res.status(500).json({
                                                            message: 'Transaction failed'
                                                        });
                                                    });
                                                }

                                                connection.release();

                                                res.status(201).json({
                                                    message: 'Book issued successfully',
                                                    issue_id: result.insertId
                                                });
                                            });
                                        }
                                    );
                                }
                            );
                        }
                    );
                }
            );
        });
    });
};

// Return a book
const returnBook = (req, res) => {
    Issue.getIssueById(req.params.id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error finding issue record'
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Issue record not found'
            });
        }

        const issue = results[0];

        if (issue.status === 'Returned') {
            return res.status(400).json({
                message: 'Book has already been returned'
            });
        }

        db.getConnection((connectionError, connection) => {
            if (connectionError) {
                return res.status(500).json({
                    message: 'Database connection failed'
                });
            }

            connection.beginTransaction(transactionError => {
                if (transactionError) {
                    connection.release();
                    return res.status(500).json({
                        message: 'Could not start transaction'
                    });
                }

                connection.query(
                    `UPDATE book_issues
                     SET return_date = CURDATE(), status = 'Returned'
                     WHERE id = ? AND status IN ('Issued', 'Overdue')`,
                    [req.params.id],
                    (updateError, result) => {
                        if (updateError || result.affectedRows === 0) {
                            return connection.rollback(() => {
                                connection.release();
                                res.status(400).json({
                                    message: 'Could not return this book'
                                });
                            });
                        }

                        connection.query(
                            `UPDATE books
                             SET available_copies = available_copies + 1
                             WHERE id = ?`,
                            [issue.book_id],
                            bookUpdateError => {
                                if (bookUpdateError) {
                                    return connection.rollback(() => {
                                        connection.release();
                                        res.status(500).json({
                                            message: 'Could not update available copies'
                                        });
                                    });
                                }

                                connection.commit(commitError => {
                                    if (commitError) {
                                        return connection.rollback(() => {
                                            connection.release();
                                            res.status(500).json({
                                                message: 'Return transaction failed'
                                            });
                                        });
                                    }

                                    connection.release();

                                    res.status(200).json({
                                        message: 'Book returned successfully'
                                    });
                                });
                            }
                        );
                    }
                );
            });
        });
    });
};

// Delete issue record and restore available copy if book was not returned
const deleteIssue = (req, res) => {
    db.getConnection((connectionError, connection) => {
        if (connectionError) {
            return res.status(500).json({
                message: 'Database connection failed'
            });
        }

        connection.beginTransaction(err => {
            if (err) {
                connection.release();
                return res.status(500).json({
                    message: 'Could not start transaction'
                });
            }

            connection.query(
                'SELECT book_id, status FROM book_issues WHERE id = ? FOR UPDATE',
                [req.params.id],
                (selectError, issues) => {
                    if (selectError || issues.length === 0) {
                        return connection.rollback(() => {
                            connection.release();
                            res.status(selectError ? 500 : 404).json({
                                message: selectError
                                    ? 'Error finding issue record'
                                    : 'Issue record not found'
                            });
                        });
                    }

                    const issue = issues[0];

                    const deleteRecord = () => {
                        connection.query(
                            'DELETE FROM book_issues WHERE id = ?',
                            [req.params.id],
                            (deleteError, result) => {
                                if (deleteError || result.affectedRows === 0) {
                                    return connection.rollback(() => {
                                        connection.release();
                                        res.status(500).json({
                                            message: 'Error deleting issue record'
                                        });
                                    });
                                }

                                connection.commit(commitError => {
                                    if (commitError) {
                                        return connection.rollback(() => {
                                            connection.release();
                                            res.status(500).json({
                                                message: 'Delete transaction failed'
                                            });
                                        });
                                    }

                                    connection.release();

                                    res.status(200).json({
                                        message: 'Issue record deleted successfully'
                                    });
                                });
                            }
                        );
                    };

                    if (issue.status === 'Returned') {
                        return deleteRecord();
                    }

                    connection.query(
                        `UPDATE books
                         SET available_copies = available_copies + 1
                         WHERE id = ?`,
                        [issue.book_id],
                        updateError => {
                            if (updateError) {
                                return connection.rollback(() => {
                                    connection.release();
                                    res.status(500).json({
                                        message: 'Error restoring available copies'
                                    });
                                });
                            }

                            deleteRecord();
                        }
                    );
                }
            );
        });
    });
};

// Export controller functions
module.exports = {
    getAllIssues,
    getIssueById,
    issueBook,
    returnBook,
    deleteIssue
};
