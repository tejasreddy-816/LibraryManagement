
import { useEffect, useState } from 'react';
import API from '../services/api';
import { RefreshCw, RotateCcw, Search } from 'lucide-react';

// Get today's date using local time
function getLocalDate() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

function Issues() {
    const [issues, setIssues] = useState([]);
    const [books, setBooks] = useState([]);
    const [members, setMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    const [form, setForm] = useState({
        book_id: '',
        member_id: '',
        issue_date: getLocalDate(),
        due_date: ''
    });

    const loadData = async () => {
        try {
            const [issueResponse, bookResponse, memberResponse] =
                await Promise.all([
                    API.get('/issues'),
                    API.get('/books'),
                    API.get('/members')
                ]);

            setIssues(issueResponse.data);
            setBooks(bookResponse.data);
            setMembers(memberResponse.data);
        } catch (error) {
            console.error('Error loading data:', error);
            alert('Unable to load issue information.');
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const issueBook = async (e) => {
        e.preventDefault();

        try {
            await API.post('/issues', {
                ...form,
                book_id: Number(form.book_id),
                member_id: Number(form.member_id)
            });

            alert('Book issued successfully!');

            setForm({
                book_id: '',
                member_id: '',
                issue_date: getLocalDate(),
                due_date: ''
            });

            loadData();
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to issue book.');
        }
    };

    const returnBook = async (id) => {
        if (!window.confirm('Confirm that this book has been returned?')) {
            return;
        }

        try {
            await API.put(`/issues/${id}/return`);
            alert('Book returned successfully!');
            loadData();
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to return book.');
        }
    };

    // Search by issue ID, book, member or status
    const filteredIssues = issues.filter(issue => {
        const search = searchTerm.trim().toLowerCase();

        return (
            String(issue.id).includes(search) ||
            (issue.book_title || '').toLowerCase().includes(search) ||
            (issue.member_name || '').toLowerCase().includes(search) ||
            (issue.status || '').toLowerCase().includes(search)
        );
    });

    return (
        <div className="page">
            <h1>Book Issues Management</h1>
            <p>Issue books to members and manage returns.</p>

            <form className="form-card" onSubmit={issueBook}>
                <h2>Issue a Book</h2>

                <div className="form-grid">
                    <select
                        name="book_id"
                        value={form.book_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Book</option>
                        {books.filter(book => book.available_copies > 0).map(book => (
                            <option key={book.id} value={book.id}>
                                {book.title} ({book.available_copies} available)
                            </option>
                        ))}
                    </select>

                    <select
                        name="member_id"
                        value={form.member_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Member</option>
                        {members.map(member => (
                            <option key={member.id} value={member.id}>
                                {member.first_name} {member.last_name || ''}
                            </option>
                        ))}
                    </select>

                    <label>
                        Issue Date
                        <input
                            name="issue_date"
                            type="date"
                            value={form.issue_date}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Due Date
                        <input
                            name="due_date"
                            type="date"
                            value={form.due_date}
                            onChange={handleChange}
                            min={form.issue_date}
                            required
                        />
                    </label>
                </div>

                <button type="submit">Issue Book</button>
            </form>

            <div className="table-card">
                <div className="table-heading">
                    <h2>All Book Issues ({filteredIssues.length})</h2>

                    <button type="button" onClick={loadData}>
                        <RefreshCw size={16} /> Refresh
                    </button>
                </div>

                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by book, member, issue ID or status..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Book</th>
                                <th>Member</th>
                                <th>Issue Date</th>
                                <th>Due Date</th>
                                <th>Return Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredIssues.map(issue => (
                                <tr key={issue.id}>
                                    <td>{issue.id}</td>
                                    <td>{issue.book_title}</td>
                                    <td>{issue.member_name}</td>
                                    <td>{issue.issue_date?.split('T')[0]}</td>
                                    <td>{issue.due_date?.split('T')[0]}</td>
                                    <td>{issue.return_date?.split('T')[0] || '-'}</td>
                                    <td>{issue.status}</td>
                                    <td>
                                        {issue.status !== 'Returned' && (
                                            <button
                                                className="return-button"
                                                onClick={() => returnBook(issue.id)}
                                            >
                                                <RotateCcw size={16} /> Return
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}

                            {filteredIssues.length === 0 && (
                                <tr>
                                    <td colSpan="8">
                                        {searchTerm
                                            ? 'No matching book issues found.'
                                            : 'No book issues found.'}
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

export default Issues;
