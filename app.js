const express = require("express");
const { pool, initDatabase } = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/users", userRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found" }));

// Express 5 sends errors from async handlers here
app.use((err, req, res, next) => {
  if (err.code === "ER_DUP_ENTRY") {
    return res.status(409).json({ error: "Email already exists" });
  }
  console.error(err.message);
  const status = err.status || 500;
  res.status(status).json({ error: status < 500 ? "Bad request" : "Internal server error" });
});

initDatabase()
  .then(() => {
    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    process.on("SIGINT", () => server.close(() => pool.end()));
  })
  .catch((err) => {
    console.error("Database setup failed:", err.message);
    process.exit(1);
  });
