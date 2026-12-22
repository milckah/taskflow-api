import http from 'node:http';

const PORT = 3000;

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);

  if (req.method === 'GET' && pathname === '/') {
    return sendJson(res, 200, { message: 'HELLO, Welcome to TaskFlow API', status: 'running' });
  }

  if (req.method === 'GET' && pathname === '/health') {
    return sendJson(res, 200, { status: 'ok' });
  }

  sendJson(res, 404, { error: 'Not Found', message: `Route ${req.method} ${pathname} does not exist` });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});