
const express = require('express');
const router = express.Router();

const {
    getAllIssues,
    getIssueById,
    issueBook,
    returnBook,
    deleteIssue
} = require('../controllers/issueController');

// GET all issue records
router.get('/', getAllIssues);

// GET issue by ID
router.get('/:id', getIssueById);

// ISSUE a book
router.post('/', issueBook);

// RETURN a book
router.put('/:id/return', returnBook);

// DELETE issue record
router.delete('/:id', deleteIssue);

module.exports = router;

