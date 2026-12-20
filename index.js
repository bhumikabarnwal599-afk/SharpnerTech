const express = require('express');
const app = express();

app.use(express.json());

// Dynamic route with a route parameter and a query parameter
app.get('/welcome/:username', (req, res) => {
  const username = req.params.username;  // from the URL path
  const role = req.query.role;           // from ?role=...

  res.send(`Welcome ${username}, your role is ${role}`);
});

// (Optional) keep your earlier routes here

// Wildcard route must stay LAST
app.use('*', (req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1>');
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});