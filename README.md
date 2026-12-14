# Book Management API

## About the Project

The Book Management API is a backend application developed for a small community library in Addis Ababa. It allows other programs to manage library books through HTTP requests.

The API supports listing, finding, filtering, adding, replacing, updating, and deleting books.

The application loads its initial book data from a local `books.json` file when the server starts. Book changes are stored in memory while the server is running. No database is used.

## Features

- Retrieve all books.
- Retrieve a single book by its ID.
- Filter books by genre.
- Add new books with automatically assigned IDs.
- Replace existing book information using PUT.
- Update selected book information using PATCH.
- Delete books using DELETE.
- Validate incoming request data.
- Handle invalid requests, missing books, and unknown routes.
- Provide a health-check endpoint.

## Technologies Used

- JavaScript
- Node.js 22.9 or later
- Express.js
- npm (Node Package Manager)
- ES Modules (`import` and `export`)
- `node:fs/promises` for asynchronous file reading.
- `node:path` for handling file paths.
- `process.env` for environment configuration.
- Thunder Client for API testing.

## Project Structure

```text
book-management-api/
│
├── app.js
├── server.js
├── books.js
├── config.js
├── books.json
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

### Main Files

- **app.js:** Creates the Express application, defines API routes, validates requests, and handles errors.
- **server.js:** Loads the initial book data and starts the HTTP server.
- **books.js:** Handles book data operations, including retrieving, adding, updating, replacing, and deleting books.
- **config.js:** Reads and validates the server port.
- **books.json:** Stores the initial book data.
- **.env.example:** Provides an example environment configuration.
- **.gitignore:** Prevents unnecessary and local files from being committed to GitHub.

## How to Run

### Requirements

Install Node.js version 22.9 or later.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project directory

```bash
cd book-management-api
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Configure the environment

Copy `.env.example` and rename the copy to `.env`.

The example configuration is:

```env
PORT=3000
```

The application uses port 3000 when no PORT environment variable is provided.

The `.env` file is optional. The project should start without it.

### 5. Start the server

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

### 6. Check the server

Open this URL in your browser:

```text
http://localhost:3000/health
```

Expected response:

```json
{
  "status": "ok"
}
```

## API Routes

Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/books` | Retrieve all books | 200 OK |
| GET | `/books/:id` | Retrieve one book | 200 OK |
| GET | `/books?genre=Fiction` | Filter books by genre | 200 OK |
| POST | `/books` | Create a new book | 201 Created |
| PUT | `/books/:id` | Replace all editable book fields | 200 OK |
| PATCH | `/books/:id` | Update selected book fields | 200 OK |
| DELETE | `/books/:id` | Delete a book | 204 No Content |
| GET | `/health` | Check server status | 200 OK |

### Book Request Format

A book contains:

```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name",
  "genre": "Fiction"
}
```

The server assigns the ID automatically when a new book is created. Clients must not send an ID or unsupported fields.

### POST – Create a Book

Endpoint:

```http
POST /books
```

Request body:

```json
{
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "genre": "Fiction"
}
```

Expected status: `201 Created`

Example response:

```json
{
  "id": 4,
  "title": "Things Fall Apart",
  "author": "Chinua Achebe",
  "genre": "Fiction"
}
```

The response also includes a Location header:

```text
/books/4
```

### PUT – Replace a Book

Endpoint:

```http
PUT /books/4
```

Request body:

```json
{
  "title": "JavaScript Basics",
  "author": "John Smith",
  "genre": "Programming"
}
```

Expected status: `200 OK`

PUT requires all three editable fields.

### PATCH – Update a Book

Endpoint:

```http
PATCH /books/4
```

Request body:

```json
{
  "title": "Advanced JavaScript"
}
```

Expected status: `200 OK`

PATCH updates only the supplied fields. The other book information remains unchanged.

### DELETE – Delete a Book

Endpoint:

```http
DELETE /books/4
```

Expected status: `204 No Content`

A successful DELETE response has no response body.

### GET – Retrieve All Books

Endpoint:

```http
GET /books
```

Expected status: `200 OK`

Returns all available books in JSON format.

### GET – Retrieve One Book

Endpoint:

```http
GET /books/1
```

Expected status: `200 OK`

Returns the book with ID 1.

### GET – Filter Books by Genre

Endpoint:

```http
GET /books?genre=Fiction
```

Expected status: `200 OK`

Returns books matching the requested genre. The comparison should ignore letter case.

### GET – Health Check

Endpoint:

```http
GET /health
```

Expected response:

```json
{
  "status": "ok"
}
```

## Example Error Responses

### 400 Bad Request

A 400 response is returned when the request contains invalid data, an invalid ID, an empty genre filter, or malformed JSON.

Example: Sending an empty request body to POST `/books`.

Expected status: `400 Bad Request`

```json
{
  "error": "Invalid book data"
}
```

### 404 Not Found

A 404 response is returned when the requested book or route does not exist.

Example:

```http
GET /books/99
```

Expected status: `404 Not Found`

```json
{
  "error": "Book not found"
}
```

## Week 3 Concepts Demonstrated

### 1. Node.js Runtime and Event Loop

Node.js allows JavaScript to run outside the browser, including on a backend server.

The project uses asynchronous file reading with `async/await`. The server can wait for file I/O without blocking the JavaScript thread in a busy loop. This allows Node.js to continue handling other available work while the file operation is pending.

A long synchronous loop would block the event loop and delay incoming requests.

### 2. Browser JavaScript vs Node.js

Browser JavaScript provides browser-specific APIs such as `document` for accessing the DOM.

Node.js provides backend APIs such as:

- `process` for accessing environment variables and process information.
- `node:fs/promises` for asynchronous file operations.
- `node:path` for working with file paths.

This API does not use the DOM because it runs on a server rather than inside a browser page.

### 3. Node.js Globals and Process

The project uses:

```js
process.env.PORT
```

to read the server port from the environment.

`process.cwd()` returns the current working directory from which the Node.js process was started.

The project builds the `books.json` path relative to the module location instead. This is more reliable because the file can be located even when the terminal is started from a different working directory.

### 4. ES Modules

The project uses ES modules to organize code into separate files.

It uses `import` to access functions and `export` to make functions available to other modules.

This keeps book data operations, application routes, configuration, and server startup separate.

### 5. npm and package.json

npm manages the project's dependencies.

The `package.json` file defines project information, the Express dependency, and scripts used to run the application.

`npm ci` installs dependencies using the package lock file.

The `node_modules/` directory is excluded from Git because dependencies can be installed from the package files.

### 6. Node.js Built-in Modules

The project uses:

- `node:fs/promises` to read the initial book data asynchronously.
- `node:path` to construct reliable file paths.

These are built-in Node.js modules and do not require separate npm installation.

### 7. HTTP and Express

Express simplifies the creation of the backend API.

The project uses `express.json()` middleware to parse incoming JSON request bodies.

It uses:

- `req.params` to access route parameters such as a book ID.
- `req.query` to access query parameters such as a genre filter.
- `req.body` to access submitted JSON data.

The application uses HTTP methods according to their purpose:

- GET retrieves resources.
- POST creates resources.
- PUT replaces resources.
- PATCH updates selected fields.
- DELETE removes resources.

### 8. JavaScript Fundamentals

The project applies JavaScript concepts from earlier weeks, including:

- Arrays and objects for storing and organizing book information.
- Functions for reusable operations.
- Conditions for validation and error handling.
- `async/await` for asynchronous operations.
- `try/catch` for handling errors.

## Limitations

- The project does not use a database.
- Book changes are stored only in memory.
- New books and updates are not saved back to `books.json`.
- Restarting the server loads the original book data from the JSON file.
- The project does not include authentication, a login system, or a browser-based user interface.
- The API is not deployed to a hosting platform.

## Author

Negasi Brhanu

## Project Context

BeXpert Academy – AI-Powered Backend Development

Week Three: Node.js Runtime, Modules, Built-In APIs, and Express.

