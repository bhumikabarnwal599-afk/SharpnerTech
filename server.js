require('dotenv').config();

const express = require('express');
const db = require('./db');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Express app is running!');
});

app.get('/db-test', (req, res) => {
  db.query('SELECT 1 AS result', (error, results) => {
    if (error) {
      console.error('Database query failed:', error);
      return res.status(500).json({ message: 'Database query failed' });
    }

    res.json({
      message: 'MySQL connected successfully!',
      result: results[0].result
    });
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
