
import { useEffect, useState } from 'react';
import API from '../services/api';
import { Plus, Trash2, RefreshCw, Pencil, X } from 'lucide-react';

const emptyForm = {
    title: '',
    author: '',
    isbn: '',
    category: '',
    publisher: '',
    publication_year: '',
    total_copies: 1,
    available_copies: 1
};

function Books() {
    const [books, setBooks] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const loadBooks = async () => {
        try {
            const response = await API.get('/books');
            setBooks(response.data);
        } catch (error) {
            console.error('Error loading books:', error);
            alert('Unable to load books.');
        }
    };

    useEffect(() => {
        loadBooks();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const resetForm = () => {
        setForm(emptyForm);
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const totalCopies = Number(form.total_copies);

        if (!Number.isInteger(totalCopies) || totalCopies < 1) {
            alert('Total copies must be a positive whole number.');
            return;
        }

        const payload = {
            ...form,
            publication_year: form.publication_year
                ? Number(form.publication_year)
                : null,
            total_copies: totalCopies,
            available_copies: totalCopies
        };

        try {
            if (editingId) {
                const currentBook = books.find(book => book.id === editingId);

                if (currentBook) {
                    const issuedCopies =
                        currentBook.total_copies - currentBook.available_copies;

                    if (totalCopies < issuedCopies) {
                        alert('Total copies cannot be less than currently issued copies.');
                        return;
                    }

                    payload.available_copies = totalCopies - issuedCopies;
                }

                await API.put(`/books/${editingId}`, payload);
                alert('Book updated successfully!');
            } else {
                await API.post('/books', payload);
                alert('Book added successfully!');
            }

            resetForm();
            loadBooks();
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to save book.');
        }
    };

    const editBook = (book) => {
        setEditingId(book.id);

        setForm({
            title: book.title.trim(),
            author: book.author.trim(),
            isbn: book.isbn || '',
            category: book.category || '',
            publisher: book.publisher || '',
            publication_year: book.publication_year || '',
            total_copies: book.total_copies,
            available_copies: book.available_copies
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const deleteBook = async (id) => {
        if (!window.confirm('Are you sure you want to delete this book?')) {
            return;
        }

        try {
            await API.delete(`/books/${id}`);
            alert('Book deleted successfully!');
            loadBooks();

            if (editingId === id) {
                resetForm();
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to delete book.');
        }
    };

    return (
        <div className="page">
            <h1>Books Management</h1>
            <p>Add, edit, view and manage library books.</p>

            <form className="form-card" onSubmit={handleSubmit}>
                <h2>
                    {editingId ? <Pencil size={20} /> : <Plus size={20} />}
                    {editingId ? 'Edit Book' : 'Add New Book'}
                </h2>

                <div className="form-grid">
                    <input
                        name="title"
                        placeholder="Book Title"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="author"
                        placeholder="Author"
                        value={form.author}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="isbn"
                        placeholder="ISBN"
                        value={form.isbn}
                        onChange={handleChange}
                    />

                    <input
                        name="category"
                        placeholder="Category"
                        value={form.category}
                        onChange={handleChange}
                    />

                    <input
                        name="publisher"
                        placeholder="Publisher"
                        value={form.publisher}
                        onChange={handleChange}
                    />

                    <input
                        name="publication_year"
                        type="number"
                        placeholder="Publication Year"
                        value={form.publication_year}
                        onChange={handleChange}
                    />

                    <input
                        name="total_copies"
                        type="number"
                        min="1"
                        placeholder="Total Copies"
                        value={form.total_copies}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button type="submit">
                    {editingId ? 'Update Book' : 'Add Book'}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        <X size={16} /> Cancel Edit
                    </button>
                )}
            </form>

            <div className="table-card">
                <div className="table-heading">
    <h2>All Books ({books.length})</h2>

    <input
        type="text"
        placeholder="Search by title, author, ISBN or category..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />
                    

                    <button type="button" onClick={loadBooks}>
                        <RefreshCw size={16} /> Refresh
                    </button>
                </div>

                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>ISBN</th>
                                <th>Category</th>
                                <th>Total Copies</th>
                                <th>Available</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {books
    .filter(book => {
        const search = searchTerm.toLowerCase();

        return (
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            (book.isbn || '').toLowerCase().includes(search) ||
            (book.category || '').toLowerCase().includes(search)
        );
    })
    .map(book => (
                                <tr key={book.id}>
                                    <td>{book.id}</td>
                                    <td>{book.title}</td>
                                    <td>{book.author}</td>
                                    <td>{book.isbn || '-'}</td>
                                    <td>{book.category || '-'}</td>
                                    <td>{book.total_copies}</td>
                                    <td>{book.available_copies}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => editBook(book)}
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-button"
                                            onClick={() => deleteBook(book.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {books.length === 0 && (
                                <tr>
                                    <td colSpan="8">
                                        No books found. Add your first book above.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Books;
