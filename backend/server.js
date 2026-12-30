
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');

const bookRoutes = require('./routes/bookRoutes');
const memberRoutes = require('./routes/memberRoutes');
const issueRoutes = require('./routes/issueRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/issues', issueRoutes);

// Home route
app.get('/', (req, res) => {
    res.send('Library Management System API is running!');
});

// Test database connection
app.get('/api/test-db', (req, res) => {
    db.query('SELECT DATABASE() AS database_name', (err, results) => {
        if (err) {
            return res.status(500).json({
                message: 'Database connection failed',
                error: err.message
            });
        }

        res.status(200).json({
            message: 'Database connected successfully!',
            database: results[0].database_name
        });
    });
});

// Handle invalid API routes
app.use((req, res) => {
    res.status(404).json({
        message: 'API route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    res.status(500).json({
        message: 'Internal server error',
        error: err.message
    });
});

// Start server
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
