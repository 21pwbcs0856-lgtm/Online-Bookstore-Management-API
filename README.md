# Online Bookstore Management API

A RESTful API for managing an online bookstore built with Node.js, Express, and MongoDB.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete books
- **Search Functionality**: Search books by author, genre, or title
- **Pagination**: Paginate large book lists
- **Request Logging**: Log all incoming requests with timestamp
- **Error Handling**: Global error handler with appropriate HTTP status codes

## Project Structure

```
├── models/
│   └── Book.js          # Book schema/model
├── routes/
│   └── books.js         # API routes for books
├── middleware/
│   ├── logger.js        # Request logging middleware
│   └── errorHandler.js  # Global error handler
├── server.js            # Main application entry point
├── package.json         # Project dependencies
├── .env                 # Environment variables
└── README.md            # Project documentation
```

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- MongoDB (local installation or MongoDB Atlas account)

## Installation

1. **Clone or extract the project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Edit the `.env` file:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/bookstore
   ```
   
   For MongoDB Atlas:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/bookstore?retryWrites=true&w=majority
   ```

4. **Start the server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a single book by ID |
| POST | `/api/books` | Add a new book |
| PUT | `/api/books/:id` | Update a book by ID |
| DELETE | `/api/books/:id` | Delete a book by ID |

### Query Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `author` | Filter by author name | `/api/books?author=Rowling` |
| `genre` | Filter by genre | `/api/books?genre=Fiction` |
| `title` | Filter by title | `/api/books?title=Harry` |
| `inStock` | Filter by stock status | `/api/books?inStock=true` |
| `page` | Page number (default: 1) | `/api/books?page=2` |
| `limit` | Items per page (default: 10) | `/api/books?limit=5` |

## Request/Response Examples

### Create a Book (POST /api/books)

**Request:**
```json
{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "genre": "Classic Fiction",
    "price": 12.99,
    "publishedDate": "1925-04-10",
    "inStock": true
}
```

**Response (201 Created):**
```json
{
    "success": true,
    "message": "Book created successfully",
    "data": {
        "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "genre": "Classic Fiction",
        "price": 12.99,
        "publishedDate": "1925-04-10T00:00:00.000Z",
        "inStock": true,
        "createdAt": "2024-01-12T10:30:00.000Z",
        "updatedAt": "2024-01-12T10:30:00.000Z"
    }
}
```

### Get All Books with Pagination (GET /api/books?page=1&limit=10)

**Response (200 OK):**
```json
{
    "success": true,
    "count": 10,
    "totalBooks": 25,
    "totalPages": 3,
    "currentPage": 1,
    "data": [...]
}
```

### Error Response (400 Bad Request)

```json
{
    "success": false,
    "message": "Please provide title, author, and price"
}
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

## Book Schema

| Field | Type | Required | Default |
|-------|------|----------|---------|
| title | String | Yes | - |
| author | String | Yes | - |
| genre | String | No | - |
| price | Number | Yes | - |
| publishedDate | Date | No | - |
| inStock | Boolean | No | true |

## Testing with Postman

1. Import the API endpoints into Postman
2. Set the base URL to `http://localhost:5000`
3. Test each endpoint with appropriate request body

### Sample Test Data

```json
[
    {
        "title": "Harry Potter and the Sorcerer's Stone",
        "author": "J.K. Rowling",
        "genre": "Fantasy",
        "price": 19.99,
        "publishedDate": "1997-06-26",
        "inStock": true
    },
    {
        "title": "To Kill a Mockingbird",
        "author": "Harper Lee",
        "genre": "Classic Fiction",
        "price": 14.99,
        "publishedDate": "1960-07-11",
        "inStock": true
    },
    {
        "title": "1984",
        "author": "George Orwell",
        "genre": "Dystopian",
        "price": 11.99,
        "publishedDate": "1949-06-08",
        "inStock": false
    }
]
```

## License

ISC
