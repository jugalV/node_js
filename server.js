import * as http from "node:http"; // or http = require("node:http");
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const port = 6900; // Port number where the server will listen for requests
const __filename = fileURLToPath(import.meta.url); // Converts the import.meta.url (file URL) to a usable path
const __dirname = path.dirname(__filename); // Extracts the directory name of the current file

const server = http.createServer((req, res) => {
  // Construct the absolute file path based on the request URL
  const filepath = path.join(
    __dirname,
    req.url === "/" ? "index.html" : req.url // If root URL is requested, serve "index.html"
  );

  // Extract the file extension from the file path
  const extName = String(path.extname(filepath).toLowerCase());

  // Define MIME (classification of content type or metadata of content) types for supported file extensions
  const mimeTypes = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".png": "image/png",
  };

  // Determine the content type based on the file extension
  const contentType = mimeTypes[extName] || "application/octet-stream";

  fs.readFile(filepath, (err, data) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end("404 : File not Found BRUHHH...");
      }
    } else {
      res.writeHead(200, { "Content-Type": contentType }); // Send the head part of the file
      res.end(data, "utf-8");
    }
  });
});

server.listen(port, () => {
  // Start the server and listen on the specified port
  console.log(`The Server is listening on port ${port}`);
});

// ------------------------------------------------------------
// Steps to Build a Server:
// 1. **Import Required Modules**:
//    - `http`: To create the server and handle HTTP requests/responses.
//    - `fs`: To read files from the file system.
//    - `path`: To handle and manipulate file paths.
//    - `url`: To convert `import.meta.url` to a usable file path.
//    - **Why?** These modules are essential for creating the server, reading files, and handling paths dynamically.

// 2. **Define Constants**:
//    - `port`: The port number where the server will listen for requests.
//      **Why?** The server needs a specific port to listen for incoming requests.
//    - `__filename`: The absolute path of the current file (converted from `import.meta.url`).
//      **Why?** `import.meta.url` is a file URL, and it needs to be converted to a usable file path.
//    - `__dirname`: The directory name of the current file (derived from `__filename`).
//      **Why?** This is used to construct file paths relative to the current file's directory.

// 3. **Create the Server**:
//    - Use `http.createServer()` to create an HTTP server.
//    - The callback function takes `req` (request) and `res` (response) objects to handle incoming requests and send responses.
//    - **Why?** This is the core of the server, where requests are processed and responses are sent back to the client.

// 4. **Construct File Path**:
//    - Use `path.join()` to construct the absolute file path based on `__dirname` and `req.url`.
//    - If `req.url` is `/`, serve `index.html` by default.
//    - **Why?** This ensures that the server can locate and serve the requested file dynamically.

// 5. **Determine File Extension**:
//    - Use `path.extname()` to extract the file extension from the file path.
//    - Convert it to lowercase for consistency.
//    - **Why?** The file extension is needed to determine the MIME type of the file being served.

// 6. **Define MIME Types**:
//    - Create a `mimeTypes` object to map file extensions to their respective content types (e.g., `.html` → `text/html`).
//    - **Why?** The MIME type is required to inform the browser how to handle the content being served.

// 7. **Determine Content Type**:
//    - Use the file extension to look up the MIME type from the `mimeTypes` object.
//    - Default to `application/octet-stream` for unknown file types.
//    - **Why?** This ensures that the correct `Content-Type` header is sent with the response, so the browser knows how to process the file.

// 8. **Read and Serve the File**:
//    - Use `fs.readFile()` to read the requested file.
//    - If the file is not found (`ENOENT`), send a `404` response.
//    - If the file is found, send it with the appropriate `Content-Type`.
//    - **Why?** This step ensures that the requested file is read from the file system and sent to the client.

// 9. **Start the Server**:
//    - Use `server.listen()` to start the server on the specified port.
//    - Log a message to indicate that the server is running.
//    - **Why?** This step is necessary to make the server operational and ready to handle incoming requests.
