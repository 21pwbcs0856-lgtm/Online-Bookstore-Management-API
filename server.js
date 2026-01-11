const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

// Import middleware
const requestLogger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const bookRoutes = require('./routes/books');

// Initialize Express app
const app = express();

// Body parser middleware (built-in Express JSON parser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger middleware
app.use(requestLogger);

// API Routes
app.use('/api/books', bookRoutes);

// Root route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to Online Bookstore API',
        endpoints: {
            getAllBooks: 'GET /api/books',
            getBookById: 'GET /api/books/:id',
            createBook: 'POST /api/books',
            updateBook: 'PUT /api/books/:id',
            deleteBook: 'DELETE /api/books/:id',
            searchBooks: 'GET /api/books?author=xyz&genre=abc',
            paginateBooks: 'GET /api/books?page=1&limit=10'
        }
    });
});

// Handle 404 - Route not found
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.originalUrl} not found`
    });
});

// Global error handler middleware
app.use(errorHandler);

// Database connection and server start
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookstore';

// Connect to MongoDB
let isConnected = false;

const connectDB = async () => {
    if (isConnected) return;
    
    try {
        await mongoose.connect(MONGODB_URI);
        isConnected = true;
        console.log('✅ Connected to MongoDB successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        throw error;
    }
};

// Connect to database
connectDB();

// Only start server if not in Vercel environment
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
        console.log(`📚 API available at http://localhost:${PORT}/api/books`);
    });
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err.message);
});

module.exports = app;
