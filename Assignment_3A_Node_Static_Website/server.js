const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 3000;

const server = http.createServer((req, res) => {
    let filePath = req.url === "/" ? "public/index.html" : "public" + req.url;
    filePath = path.join(__dirname, filePath);

    fs.readFile(filePath, (error, data) => {
        if (error) {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("File not found");
            return;
        }

        const ext = path.extname(filePath);
        const contentType = ext === ".css" ? "text/css" : ext === ".js" ? "text/javascript" : "text/html";
        res.writeHead(200, { "Content-Type": contentType });
        res.end(data);
    });
});

server.listen(port, () => {
    console.log("Static website running on http://localhost:" + port);
});
