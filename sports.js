// sports.js
import express from 'express';
import mysql   from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve static files (sports.html + assets)
app.use(express.static(__dirname));

// 2) Root → sports.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'sports.html'));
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

// 4) API to fetch all sports bookings
app.get('/api/sports', (req, res) => {
  connection.query('SELECT * FROM SportsBooking', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 5) Start server on a different port to avoid conflict
const PORT = process.env.SPORTS_PORT || 4000;
app.listen(PORT, () => {
  console.log(`Sports server running at http://localhost:${PORT}`);
});
