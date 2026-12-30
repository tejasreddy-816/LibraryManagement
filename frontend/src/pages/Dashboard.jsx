
import { useEffect, useState } from 'react';
import API from '../services/api';
import {
    BookOpen,
    Users,
    ClipboardList,
    AlertCircle
} from 'lucide-react';

function Dashboard() {
    const [books, setBooks] = useState([]);
    const [members, setMembers] = useState([]);
    const [issues, setIssues] = useState([]);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [bookResponse, memberResponse, issueResponse] =
                    await Promise.all([
                        API.get('/books'),
                        API.get('/members'),
                        API.get('/issues')
                    ]);

                setBooks(bookResponse.data);
                setMembers(memberResponse.data);
                setIssues(issueResponse.data);
            } catch (error) {
                console.error('Error loading dashboard:', error);
            }
        };

        loadDashboard();
    }, []);

    const overdueCount = issues.filter(
        issue => issue.status === 'Overdue'
    ).length;

    const stats = [
        {
            title: 'Total Books',
            count: books.length,
            icon: <BookOpen size={28} />
        },
        {
            title: 'Total Members',
            count: members.length,
            icon: <Users size={28} />
        },
        {
            title: 'Book Issues',
            count: issues.length,
            icon: <ClipboardList size={28} />
        },
        {
            title: 'Overdue Books',
            count: overdueCount,
            icon: <AlertCircle size={28} />
        }
    ];

    return (
        <div className="page">
            <h1>Dashboard</h1>
            <p>Welcome to the Library Management System.</p>

            <div className="stats-container">
                {stats.map((item, index) => (
                    <div className="stat-card" key={index}>
                        {item.icon}
                        <h3>{item.title}</h3>
                        <h2>{item.count}</h2>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
