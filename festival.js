// festival.js
import express from 'express';
import mysql from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve static files (festival.html + assets)
app.use(express.static(__dirname));

// 2) Root → festival.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'festival.html'));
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

// 4) API to fetch all festivals
app.get('/api/festival', (req, res) => {
  connection.query('SELECT * FROM FestivalBooking', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 5) Start server on port 8004
const PORT = process.env.FESTIVAL_PORT || 8004;
app.listen(PORT, () => {
  console.log(`Festival server running at http://localhost:${PORT}`);
});
