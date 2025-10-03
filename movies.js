// movies.js
import express from 'express';
import mysql   from 'mysql2';
import path, { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = dirname(__filename);

const app = express();

// 1) Serve all static assets in this folder
app.use(express.static(__dirname));

// 2) When hitting "/", send back movies.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'movies.html'));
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
  else      console.log('MySQL connected for Movies');
});

// 4) API route for your frontend to fetch the table
app.get('/api/movies', (req, res) => {
  connection.query('SELECT * FROM Movies', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// 5) Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Movies server running at http://localhost:${PORT}`);
});
