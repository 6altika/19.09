//модули
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const types = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon'
};

const files = ['index.html', 'style.css', 'display.js', 'order.js', 'validation.js', 'dishes.js', 'favicon.ico'];
const port = 8007;

http.createServer(function(request, response) {
    const url = new URL(request.url, 'http://localhost').pathname;
    //API
    let file = url.slice(1) || 'index.html';
    if (url === '/api/dishes') {
        file = 'dishes.json';
    } else if (!files.includes(file) && !/^images\/[\w-]+\.jpe?g$/i.test(file)) {
        response.writeHead(404).end();
        return;
    }
    if (request.method !== 'GET') {
        response.writeHead(405).end();
        return;
    }
    //Чтение файла и отправка ответа
    fs.readFile(path.join(__dirname, file), function(error, data) {
        if (error) {
            response.writeHead(404).end();
            return;
        }
        response.writeHead(200, {'Content-Type': types[path.extname(file)]});
        response.end(data);
    });
}).listen(port, '127.0.0.1', function() {
    console.log('http://127.0.0.1:' + port);
}).on('error', function(error) {
    if (error.code === 'EADDRINUSE') {
        console.log('Порт ' + port + ' уже занят. Если сервер запущен, откройте http://127.0.0.1:' + port);
    } else {
        console.error('Не удалось запустить сервер:', error.message);
    }
    process.exitCode = 1;
});
