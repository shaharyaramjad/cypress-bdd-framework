// Tiny local app under test, so the suite runs without any external system.
const http = require('http');
const fs = require('fs');
const path = require('path');

const page = path.join(__dirname, 'index.html');

module.exports = (port = 3000) =>
  new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(fs.readFileSync(page));
    });
    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
