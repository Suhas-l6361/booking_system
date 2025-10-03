// movies.js
import express from 'express';
import mysql from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve static files (movies.html + assets)
app.use(express.static(__dirname));

// 2) MySQL connection
const connection = mysql.createConnection({
  host:     'localhost',
  port:     3306,
  user:     'root',
  password: 'Suhas@123',
  database: 'soujanya',
});
connection.connect(err => {
  if (err) console.error('MySQL connect error:', err);
  else      console.log('MySQL connected for Movies');
});

// 3) API endpoint for Movies table
app.get('/api/movies', (req, res) => {
  connection.query('SELECT * FROM Movies', (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// 4) Serve the movies.html page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'movies.html'));
});
app.get('/movies.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'movies.html'));
});

// 5) Start server on port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Movies server running at http://localhost:${PORT}`);
});
