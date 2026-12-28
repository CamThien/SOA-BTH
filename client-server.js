const express = require('express');
const path = require('node:path');

const app = express();
const port = Number(process.env.CLIENT_PORT || 3004);

app.use(express.static(path.join(__dirname, 'client')));

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

app.listen(port, () => {
  console.log(`SOA Sales Client đang chạy tại: http://localhost:${port}`);
});
