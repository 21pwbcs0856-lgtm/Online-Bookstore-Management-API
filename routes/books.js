const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// GET /api/books - Get all books with search and pagination
router.get('/', async (req, res, next) => {
    try {
        // Build query object for search functionality
        const queryObj = {};
        
        // Search by author (case-insensitive partial match)
        if (req.query.author) {
            queryObj.author = { $regex: req.query.author, $options: 'i' };
        }
        
        // Search by genre (case-insensitive partial match)
        if (req.query.genre) {
            queryObj.genre = { $regex: req.query.genre, $options: 'i' };
        }
        
        // Search by title (case-insensitive partial match)
        if (req.query.title) {
            queryObj.title = { $regex: req.query.title, $options: 'i' };
        }
        
        // Search by inStock status
        if (req.query.inStock !== undefined) {
            queryObj.inStock = req.query.inStock === 'true';
        }
        
        // Pagination
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        
        // Execute query with pagination
        const books = await Book.find(queryObj)
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });
        
        // Get total count for pagination info
        const totalBooks = await Book.countDocuments(queryObj);
        const totalPages = Math.ceil(totalBooks / limit);
        
        res.status(200).json({
            success: true,
            count: books.length,
            totalBooks,
            totalPages,
            currentPage: page,
            data: books
        });
    } catch (error) {
        next(error);
    }
});

// GET /api/books/:id - Get a single book by ID
router.get('/:id', async (req, res, next) => {
    try {
        const book = await Book.findById(req.params.id);
        
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: book
        });
    } catch (error) {
        // Handle invalid ObjectId format
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID format'
            });
        }
        next(error);
    }
});

// POST /api/books - Add a new book
router.post('/', async (req, res, next) => {
    try {
        const { title, author, genre, price, publishedDate, inStock } = req.body;
        
        // Validate required fields
        if (!title || !author || price === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title, author, and price'
            });
        }
        
        const book = await Book.create({
            title,
            author,
            genre,
            price,
            publishedDate,
            inStock
        });
        
        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            data: book
        });
    } catch (error) {
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }
        next(error);
    }
});

// PUT /api/books/:id - Update an existing book by ID
router.put('/:id', async (req, res, next) => {
    try {
        const { title, author, genre, price, publishedDate, inStock } = req.body;
        
        // Validate required fields on update
        if (!title || !author || price === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Please provide title, author, and price'
            });
        }
        
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            { title, author, genre, price, publishedDate, inStock },
            { new: true, runValidators: true }
        );
        
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Book updated successfully',
            data: book
        });
    } catch (error) {
        // Handle invalid ObjectId format
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID format'
            });
        }
        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }
        next(error);
    }
});

// DELETE /api/books/:id - Delete a book by ID
router.delete('/:id', async (req, res, next) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        
        if (!book) {
            return res.status(404).json({
                success: false,
                message: 'Book not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data: {}
        });
    } catch (error) {
        // Handle invalid ObjectId format
        if (error.kind === 'ObjectId') {
            return res.status(400).json({
                success: false,
                message: 'Invalid book ID format'
            });
        }
        next(error);
    }
});

module.exports = router;
