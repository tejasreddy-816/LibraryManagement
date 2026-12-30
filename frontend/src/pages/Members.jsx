
import { useEffect, useState } from 'react';
import API from '../services/api';
import { Plus, Trash2, RefreshCw, Pencil, X } from 'lucide-react';

const emptyForm = {
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    address: ''
};

function Members() {
    const [members, setMembers] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const loadMembers = async () => {
        try {
            const response = await API.get('/members');
            setMembers(response.data);
        } catch (error) {
            console.error('Error loading members:', error);
            alert('Unable to load members.');
        }
    };

    useEffect(() => {
        loadMembers();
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

        try {
            if (editingId) {
                await API.put(`/members/${editingId}`, form);
                alert('Member updated successfully!');
            } else {
                await API.post('/members', form);
                alert('Member registered successfully!');
            }

            resetForm();
            loadMembers();
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to save member.');
        }
    };

    const editMember = (member) => {
        setEditingId(member.id);

        setForm({
            first_name: member.first_name.trim(),
            last_name: member.last_name?.trim() || '',
            email: member.email || '',
            phone: member.phone.trim(),
            address: member.address || ''
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const deleteMember = async (id) => {
        if (!window.confirm('Are you sure you want to delete this member?')) {
            return;
        }

        try {
            await API.delete(`/members/${id}`);
            alert('Member deleted successfully!');
            loadMembers();

            if (editingId === id) {
                resetForm();
            }
        } catch (error) {
            alert(error.response?.data?.message || 'Unable to delete member.');
        }
    };

    return (
        <div className="page">
            <h1>Members Management</h1>
            <p>Register, edit and manage library members.</p>

            <form className="form-card" onSubmit={handleSubmit}>
                <h2>
                    {editingId ? <Pencil size={20} /> : <Plus size={20} />}
                    {editingId ? 'Edit Member' : 'Register New Member'}
                </h2>

                <div className="form-grid">
                    <input
                        name="first_name"
                        placeholder="First Name"
                        value={form.first_name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="last_name"
                        placeholder="Last Name"
                        value={form.last_name}
                        onChange={handleChange}
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="address"
                        placeholder="Address"
                        value={form.address}
                        onChange={handleChange}
                    />
                </div>

                <button type="submit">
                    {editingId ? 'Update Member' : 'Register Member'}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        <X size={16} /> Cancel Edit
                    </button>
                )}
            </form>

            <div className="table-card">
                <div className="table-heading">
    <h2>All Members ({members.length})</h2>

    <input
        type="text"
        placeholder="Search by name, email or phone..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />
                    

                    <button type="button" onClick={loadMembers}>
                        <RefreshCw size={16} /> Refresh
                    </button>
                </div>

                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Address</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {members
    .filter(member => {
        const search = searchTerm.toLowerCase();

        return (
            member.first_name.toLowerCase().includes(search) ||
            (member.last_name || '').toLowerCase().includes(search) ||
            (member.email || '').toLowerCase().includes(search) ||
            member.phone.toLowerCase().includes(search)
        );
    })
    .map(member => (
                                <tr key={member.id}>
                                    <td>{member.id}</td>
                                    <td>{member.first_name}</td>
                                    <td>{member.last_name || '-'}</td>
                                    <td>{member.email || '-'}</td>
                                    <td>{member.phone}</td>
                                    <td>{member.address || '-'}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => editMember(member)}
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-button"
                                            onClick={() => deleteMember(member.id)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {members.length === 0 && (
                                <tr>
                                    <td colSpan="7">
                                        No members found. Register your first member.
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

export default Members;
