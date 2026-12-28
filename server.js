const express = require('express');
const authRoutes = require('./routes/auth.routes');

const app = express();
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});
app.use(express.json());

// Gắn Router vào ứng dụng
app.use('/', authRoutes);

const port = Number(process.env.PORT || 3000);

app.listen(port, () => {
  console.log(`Server SOA đang chạy tại: http://localhost:${port}`);
});