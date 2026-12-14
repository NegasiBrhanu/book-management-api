import express from "express";
import {
    getAllBooks,
    getBookById,
    getBooksByGenre,
    addBook,
    replaceBook,
    updateBook,
    deleteBook
} from "./books.js";

const app = express();
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});
function validateBookBody(body, requireAllFields = false) {
    const allowedFields = ["title", "author", "genre"];

    if (
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        return false;
    }

    const fields = Object.keys(body);

    if (
        fields.some(field => !allowedFields.includes(field)) ||
        (requireAllFields &&
            !allowedFields.every(field => fields.includes(field))) ||
        fields.length === 0
    ) {
        return false;
    }

    return fields.every(field =>
        typeof body[field] === "string" &&
        body[field].trim() !== ""
    );
}
// Get all books and filter by genre
app.get("/books", (req, res) => {
    const genre = req.query.genre;

    if (genre !== undefined) {
        if (typeof genre !== "string" || genre.trim() === "") {
            return res.status(400).json({
                error: "Invalid genre filter"
            });
        }

        return res.status(200).json(getBooksByGenre(genre.trim()));
    }

    res.status(200).json(getAllBooks());
});

// Get one book by ID
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            error: "Invalid book ID"
        });
    }

    const book = getBookById(id);

    if (!book) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    res.status(200).json(book);
});
//Create a new book
app.post("/books", (req, res) => {

    if (!validateBookBody(req.body, true)) {
        return res.status(400).json({
            error: "Invalid book data"
        });
    }
    const newBook = addBook({
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        genre: req.body.genre.trim()
    }); 

    res.status(201)
        .location(`/books/${newBook.id}`)
        .json(newBook);
});
//replaceBook
app.put("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            error: "Invalid book ID"
        });
    }

    if (!validateBookBody(req.body, true)) {
        return res.status(400).json({
            error: "All book fields are required"
        });
    }

    const updatedBook = replaceBook(id, {
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        genre: req.body.genre.trim()
    });

    if (!updatedBook) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    res.status(200).json(updatedBook);
});
// updateBook
app.patch("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
            error: "Invalid book ID"
        });
    }

    if (!validateBookBody(req.body)) {
        return res.status(400).json({
            error: "At least one valid field is required"
        });
    }

    const updates = {};

    for (const field of Object.keys(req.body)) {
        updates[field] = req.body[field].trim();
    }

    const updatedBook = updateBook(id, updates);

    if (!updatedBook) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    res.status(200).json(updatedBook);
});
//deleteBook
app.delete("/books/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({
             error: "Invalid book ID"
        });
    }
    const deletedBook = deleteBook(id);

    if (!deletedBook) {
        return res.status(404).json({
            message: "Book not found"
        });
    }
    return res.status(204).send();
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Handle errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            message: "Invalid JSON format"
        });
    }

    console.error(err);

    return res.status(500).json({
        message: "Internal server error"
    });
});




export default app;