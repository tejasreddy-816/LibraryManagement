
const express = require('express');
const router = express.Router();

const {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// GET all books
router.get('/', getAllBooks);

// GET book by ID
router.get('/:id', getBookById);

// ADD a new book
router.post('/', addBook);

// UPDATE a book
router.put('/:id', updateBook);

// DELETE a book
router.delete('/:id', deleteBook);

module.exports = router;
