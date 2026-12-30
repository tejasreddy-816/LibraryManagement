
import { Link } from 'react-router-dom';
import { BookOpen, Users, ClipboardList, LayoutDashboard } from 'lucide-react';

function Navbar() {
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <BookOpen size={28} />
                <h2>Library Management</h2>
            </div>

            <div className="navbar-links">
                <Link to="/">
                    <LayoutDashboard size={18} />
                    Dashboard
                </Link>

                <Link to="/books">
                    <BookOpen size={18} />
                    Books
                </Link>

                <Link to="/members">
                    <Users size={18} />
                    Members
                </Link>

                <Link to="/issues">
                    <ClipboardList size={18} />
                    Book Issues
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
