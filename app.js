const express = require("express");
const { pool, initDatabase } = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/students", studentRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found" }));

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
