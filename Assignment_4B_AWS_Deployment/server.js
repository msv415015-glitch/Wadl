const http = require("http");

const port = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>AWS Deployment</title>
            <style>
                body { font-family: Arial, sans-serif; text-align: center; padding-top: 70px; background: #f8fafc; }
                div { background: white; display: inline-block; padding: 30px; border-radius: 8px; box-shadow: 0 3px 12px #ddd; }
            </style>
        </head>
        <body>
            <div>
                <h1>Task Manager Deployed App</h1>
                <p>Student: Atharv Sonmale</p>
                <p>This Node.js app is ready for AWS Elastic Beanstalk.</p>
            </div>
        </body>
        </html>
    `);
});

server.listen(port, () => {
    console.log("AWS demo app running on port " + port);
});
