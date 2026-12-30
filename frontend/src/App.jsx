
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import Members from './pages/Members';
import Issues from './pages/Issues';

import './App.css';

function App() {
    return (
        <BrowserRouter>
            <div className="app-container">
                <Navbar />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/books" element={<Books />} />
                        <Route path="/members" element={<Members />} />
                        <Route path="/issues" element={<Issues />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
