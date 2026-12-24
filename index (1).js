const express = require('express');
const app = express();

const studentsRouter = require('./routes/students');
const coursesRouter = require('./routes/courses');

app.use(express.json());

// Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Student & Course Portal API!');
});

// Routers
app.use('/students', studentsRouter);
app.use('/courses', coursesRouter);

// 404 handler: must stay LAST
app.use((req, res) => {
  res.status(404).send('Page not found');
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
