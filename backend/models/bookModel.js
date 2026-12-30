
const db = require('../config/db');

// Get all books
const getAllBooks = (callback) => {
    const sql = 'SELECT * FROM books ORDER BY id DESC';
    db.query(sql, callback);
};

// Get book by ID
const getBookById = (id, callback) => {
    const sql = 'SELECT * FROM books WHERE id = ?';
    db.query(sql, [id], callback);
};

// Add new book
const addBook = (book, callback) => {
    const sql = `
        INSERT INTO books
        (title, author, isbn, category, publisher,
         publication_year, total_copies, available_copies)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        book.title,
        book.author,
        book.isbn || null,
        book.category || null,
        book.publisher || null,
        book.publication_year || null,
        book.total_copies,
        book.total_copies
    ];

    db.query(sql, values, callback);
};

// Update book
const updateBook = (id, book, callback) => {
    const sql = `
        UPDATE books
        SET title = ?, author = ?, isbn = ?, category = ?,
            publisher = ?, publication_year = ?,
            total_copies = ?, available_copies = ?
        WHERE id = ?
    `;

    const values = [
        book.title,
        book.author,
        book.isbn || null,
        book.category || null,
        book.publisher || null,
        book.publication_year || null,
        book.total_copies,
        book.available_copies,
        id
    ];

    db.query(sql, values, callback);
};

// Delete book
const deleteBook = (id, callback) => {
    const sql = 'DELETE FROM books WHERE id = ?';
    db.query(sql, [id], callback);
};

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
};
