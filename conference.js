// conference.js
import express from 'express';
import mysql from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve static files (conference.html + assets)
app.use(express.static(__dirname));

// 2) Root → conference.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'conference.html'));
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

// 4) API to fetch all conference bookings
app.get('/api/conference', (req, res) => {
  connection.query('SELECT * FROM ConferenceBooking', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 5) Start server on port 7003
const PORT = process.env.CONFERENCE_PORT || 7003;
app.listen(PORT, () => {
  console.log(`Conference server running at http://localhost:${PORT}`);
});
