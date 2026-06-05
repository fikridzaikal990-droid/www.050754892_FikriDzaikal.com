const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 80; // Port 80 untuk akses tanpa port di browser
const NIM = '050754891-fikridzaikal'; // Ganti dengan NIM Anda
const DOMAIN = `www.${NIM}.com`;

const server = http.createServer((req, res) => {
    console.log(`Request: ${req.method} ${req.url}`);

    // Handle request untuk index.html
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'index.html'), 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server berjalan di http://${DOMAIN}:${PORT}`);
    console.log(`Akses melalui: http://${DOMAIN}`);
    console.log('Pastikan Anda sudah mengatur hosts file untuk domain tersebut');
});