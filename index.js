const express = require('express');
const app = express();

const productsRouter = require('./routes/products');
const categoriesRouter = require('./routes/categories');

app.use(express.json());

// Logging middleware (keep it if you have it from the last task)
app.use((req, res, next) => {
  console.log(`${req.method} request made to ${req.url}`);
  next();
});

// Connect the routers with app.use()
app.use('/products', productsRouter);
app.use('/categories', categoriesRouter);

app.listen(4000, () => {
  console.log('Server running on port 4000');
});