import {readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile =fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const booksFilePath = path.join(currentDirectory, "books.json");

let books = [];
let nextBookId = 1;
async function loadBooks() {
    try {
        const data = await readFile(booksFilePath, "utf-8");

        books = JSON.parse(data);
        
        if (!Array.isArray(books)) {
            throw new Error("books.json must contain an array.");
        }

        for (const book of books) {
            if (
                !book ||
                typeof book.id !== "number" ||
                !Number.isInteger(book.id) ||
                book.id < 1 ||
                typeof book.title !== "string" ||
                !book.title.trim() ||
                typeof book.author !== "string" ||
                !book.author.trim() ||
                typeof book.genre !== "string" ||
                !book.genre.trim()
            ) {
                throw new Error("Invalid book data in books.json.");
            }
        }

        // Check for duplicate IDs
        const ids = books.map(book => book.id);

        if (new Set(ids).size !== books.length) {
            throw new Error("Duplicate book IDs found.");
        }

        // Calculate the next available ID
        nextBookId = Math.max(0, ...ids) + 1;

        console.log("Books loaded successfully!");

    } catch (error) {
        throw new Error(`Failed to load books.json: ${error.message}`);
    }
}
function getAllBooks() {
    return books;
}
function getBookById(id) {
    return books.find(book => book.id === id);
}

function getBooksByGenre(genre) {
    return books.filter(
        book => book.genre.toLowerCase() === genre.toLowerCase()
    );
}
function addBook(bookData) {
    const newBook = {
        id: nextBookId++,
        title: bookData.title,
        author: bookData.author,
        genre: bookData.genre
    };

    books.push(newBook);

    return newBook;
}
function replaceBook(id, bookData) {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    books[index] = {
        id,
        title: bookData.title,
        author: bookData.author,
        genre: bookData.genre
    };

    return books[index];
}

function updateBook(id, updates) {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    books[index] = {
        ...books[index],
        ...updates
    };

    return books[index];
}

function deleteBook(id) {
    const index = books.findIndex(book => book.id === id);

    if (index === -1) {
        return null;
    }

    const deletedBook = books.splice(index, 1);

    return deletedBook[0];
}

export {
    loadBooks,
    getAllBooks,
    getBookById,
    getBooksByGenre,
    addBook,
    replaceBook,
    updateBook,
    deleteBook,
};

