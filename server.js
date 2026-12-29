import http from 'node:http';
import handler from './api/index.js';
const port = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  Promise.resolve(handler(req, res)).catch((err) => {
    console.error(err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader('content-type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'internal error' }));
    } else if (!res.writableEnded) { res.end(); }
  });
});
server.requestTimeout = 0;
server.keepAliveTimeout = 65000;
server.headersTimeout = 70000;
server.listen(port, '0.0.0.0', () => {
  console.log('muse-relay listening on 0.0.0.0:' + port);
});
