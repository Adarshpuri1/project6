const http = require('http');

http.createServer((req, resp) => {
    resp.write("<h1>Precice Page</h1>");
    resp.end();
}).listen(6000);
