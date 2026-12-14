
import app from "./app.js";
import { port } from "./config.js";
import { loadBooks } from "./books.js";

//const PORT= 3000 ;
async function startServer() {
    try {
        // Load initial books before starting the server
        await loadBooks();

        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
}

startServer();
