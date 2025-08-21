const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Sample books data
let books = [
    {
        id: '1',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        isbn: '978-0-06-112008-4',
        publishedYear: 1960,
        genre: 'Fiction'
    },
    {
        id: '2',
        title: '1984',
        author: 'George Orwell',
        isbn: '978-0-452-28423-4',
        publishedYear: 1949,
        genre: 'Dystopian Fiction'
    }
];

// Routes

// GET /books - Get all books
app.get('/books', (req, res) => {
    res.json({
        success: true,
        count: books.length,
        data: books
    });
});

// GET /books/:id - Get single book
app.get('/books/:id', (req, res) => {
    const book = books.find(b => b.id === req.params.id);
    
    if (!book) {
        return res.status(404).json({
            success: false,
            message: 'Book not found'
        });
    }
    
    res.json({
        success: true,
        data: book
    });
});

// POST /books - Create new book
app.post('/books', (req, res) => {
    const { title, author, isbn, publishedYear, genre } = req.body;
    
    if (!title || !author || !isbn) {
        return res.status(400).json({
            success: false,
            message: 'Title, author, and ISBN are required'
        });
    }
    
    const newBook = {
        id: uuidv4(),
        title,
        author,
        isbn,
        publishedYear: publishedYear || null,
        genre: genre || null
    };
    
    books.push(newBook);
    
    res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: newBook
    });
});

// PUT /books/:id - Update book
app.put('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Book not found'
        });
    }
    
    const { title, author, isbn, publishedYear, genre } = req.body;
    
    if (!title || !author || !isbn) {
        return res.status(400).json({
            success: false,
            message: 'Title, author, and ISBN are required'
        });
    }
    
    books[bookIndex] = {
        ...books[bookIndex],
        title,
        author,
        isbn,
        publishedYear: publishedYear || books[bookIndex].publishedYear,
        genre: genre || books[bookIndex].genre
    };
    
    res.json({
        success: true,
        message: 'Book updated successfully',
        data: books[bookIndex]
    });
});

// DELETE /books/:id - Delete book
app.delete('/books/:id', (req, res) => {
    const bookIndex = books.findIndex(b => b.id === req.params.id);
    
    if (bookIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Book not found'
        });
    }
    
    const deletedBook = books.splice(bookIndex, 1)[0];
    
    res.json({
        success: true,
        message: 'Book deleted successfully',
        data: deletedBook
    });
});

// Serve HTML interface at root
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Book Directory API</title>
        <style>
            body {
                font-family: Arial, sans-serif;
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
            }
            .container {
                background: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            h1 {
                color: #333;
                text-align: center;
                margin-bottom: 30px;
            }
            .section {
                margin: 30px 0;
                padding: 20px;
                border: 1px solid #ddd;
                border-radius: 8px;
                background-color: #fafafa;
            }
            .section h2 {
                color: #555;
                margin-top: 0;
            }
            .button {
                display: inline-block;
                padding: 12px 24px;
                margin: 10px 10px 10px 0;
                background-color: #007bff;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                font-weight: bold;
                transition: background-color 0.3s;
            }
            .button:hover {
                background-color: #0056b3;
            }
            .button.get { background-color: #28a745; }
            .button.post { background-color: #17a2b8; }
            .button.put { background-color: #ffc107; color: #212529; }
            .button.delete { background-color: #dc3545; }
            .url-display {
                background: #e9ecef;
                padding: 8px 12px;
                border-radius: 4px;
                font-family: monospace;
                margin: 5px 0;
                display: block;
                color: #495057;
            }
            .json-example {
                background: #f8f9fa;
                border: 1px solid #dee2e6;
                border-radius: 4px;
                padding: 15px;
                margin: 10px 0;
                font-family: monospace;
                font-size: 14px;
                white-space: pre-wrap;
                overflow-x: auto;
            }
            .note {
                background: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 4px;
                padding: 10px;
                margin: 10px 0;
                color: #856404;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>📚 Book Directory API Interface</h1>
            
            <div class="section">
                <h2>🔍 GET Operations</h2>
                <a href="/books" class="button get">View All Books</a>
                <span class="url-display">GET /books</span>
                
                <a href="/books/1" class="button get">View Book #1</a>
                <span class="url-display">GET /books/1</span>
                
                <a href="/health" class="button get">Health Check</a>
                <span class="url-display">GET /health</span>
            </div>

            <div class="section">
                <h2>➕ POST - Create New Book</h2>
                <div class="note">
                    Use tools like Postman, Thunder Client, or the test.http file to create books
                </div>
                <span class="url-display">POST /books</span>
                <div class="json-example">{
  "title": "Book Title",
  "author": "Author Name", 
  "isbn": "978-0-123-45678-9",
  "publishedYear": 2024,
  "genre": "Fiction"
}</div>
            </div>

            <div class="section">
                <h2>✏️ PUT - Update Book</h2>
                <div class="note">
                    Update existing books by ID
                </div>
                <span class="url-display">PUT /books/:id</span>
                <div class="json-example">{
  "title": "Updated Title",
  "author": "Updated Author",
  "isbn": "978-0-123-45678-9",
  "publishedYear": 2024,
  "genre": "Updated Genre"
}</div>
            </div>

            <div class="section">
                <h2>🗑️ DELETE - Remove Book</h2>
                <div class="note">
                    Delete books by ID using API tools
                </div>
                <span class="url-display">DELETE /books/:id</span>
            </div>

            <div class="section">
                <h2>🛠️ Testing Tools</h2>
                <p>For POST, PUT, and DELETE operations, use:</p>
                <ul>
                    <li><strong>VS Code REST Client</strong> - Use the test.http file</li>
                    <li><strong>Thunder Client</strong> - VS Code extension</li>
                    <li><strong>Postman</strong> - Desktop app</li>
                    <li><strong>cURL</strong> - Command line</li>
                </ul>
            </div>

            <div class="section">
                <h2>📝 API Documentation</h2>
                <p><strong>Base URL:</strong> http://localhost:3000</p>
                <p><strong>Content-Type:</strong> application/json</p>
                <p><strong>Required Fields:</strong> title, author, isbn</p>
                <p><strong>Optional Fields:</strong> publishedYear, genre</p>
            </div>
        </div>
    </body>
    </html>
    `);
});

// Health check
app.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running!'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Test the API at http://localhost:${PORT}/books`);
});

module.exports = app;