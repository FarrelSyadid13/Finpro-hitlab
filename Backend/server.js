const http = require('http');
const PORT = 3000;
const HOST = 'localhost';

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'content-type': 'text/plain; charset=utf-8'
    });
    res.end('Server berhasil dinyalakan!');
});

server.listen(PORT, HOST, () => {
    console.log(`Server hidup di http://${HOST}:${PORT}`);
});