// concert.js
import express from 'express';
import mysql from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve static files (concert.html + assets)
app.use(express.static(__dirname));

// 2) Root → concert.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'concert.html'));
});

// 3) MySQL connection
const connection = mysql.createConnection({
  host:     'localhost',
  port:     3306,
  user:     'root',
  password: 'Suhas@123',
  database: 'soujanya',
});
connection.connect(err => {
  if (err) console.error('MySQL connect error:', err);
  else      console.log('MySQL connected');
});

// 4) API to fetch all concert bookings
app.get('/api/concert', (req, res) => {
  connection.query('SELECT * FROM ConcertBooking', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 5) Start server on port 6002
const PORT = process.env.CONCERT_PORT || 6002;
app.listen(PORT, () => {
  console.log(`Concert server running at http://localhost:${PORT}`);
});
