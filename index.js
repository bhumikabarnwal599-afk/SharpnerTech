const express = require('express');
const app = express();

const booksRouter = require('./routes/books');

// Needed so req.body is populated for JSON POST requests
app.use(express.json());

// Connect the books router
app.use('/books', booksRouter);

app.listen(4000, () => {
  console.log('Server running on port 4000');
});
