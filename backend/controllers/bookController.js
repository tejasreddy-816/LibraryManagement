
const Book = require('../models/bookModel');

// Get all books
const getAllBooks = (req, res) => {
    Book.getAllBooks((err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error retrieving books',
                error: err.message
            });
        }

        res.status(200).json(results);
    });
};

// Get book by ID
const getBookById = (req, res) => {
    Book.getBookById(req.params.id, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Error retrieving book',
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(results[0]);
    });
};

// Add book
const addBook = (req, res) => {
    const {
        title,
        author,
        total_copies
    } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof author !== 'string' || !author.trim()
    ) {
        return res.status(400).json({
            message: 'Title and author are required'
        });
    }

    const copies = Number(total_copies);

    if (!Number.isInteger(copies) || copies < 1) {
        return res.status(400).json({
            message: 'Total copies must be a positive integer'
        });
    }

    Book.addBook(req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error adding book',
                error: err.message
            });
        }

        res.status(201).json({
            message: 'Book added successfully',
            id: result.insertId
        });
    });
};

// Update book
const updateBook = (req, res) => {
    const {
        title,
        author,
        total_copies,
        available_copies
    } = req.body;

    if (
        typeof title !== 'string' || !title.trim() ||
        typeof author !== 'string' || !author.trim()
    ) {
        return res.status(400).json({
            message: 'Title and author are required'
        });
    }

    const total = Number(total_copies);
    const available = Number(available_copies);

    if (
        !Number.isInteger(total) ||
        !Number.isInteger(available) ||
        total < 1 ||
        available < 0 ||
        available > total
    ) {
        return res.status(400).json({
            message: 'Invalid book copy counts'
        });
    }

    Book.updateBook(req.params.id, req.body, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error updating book',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book updated successfully'
        });
    });
};

// Delete book
const deleteBook = (req, res) => {
    Book.deleteBook(req.params.id, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: 'Error deleting book',
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });
    });
};

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
};
