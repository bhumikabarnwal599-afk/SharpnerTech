// Bus Booking System: initial database schema
// Setup: npm init -y && npm install express mysql2
// Run:   DB_PASSWORD=yourpassword node app.js

const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const DB_NAME = "bus_booking";

const tables = {
  Users: `
    CREATE TABLE IF NOT EXISTS Users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE
    )`,
  Buses: `
    CREATE TABLE IF NOT EXISTS Buses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      busNumber VARCHAR(255) NOT NULL UNIQUE,
      totalSeats INT NOT NULL,
      availableSeats INT NOT NULL
    )`,
  Bookings: `
    CREATE TABLE IF NOT EXISTS Bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      seatNumber INT NOT NULL
    )`,
  Payments: `
    CREATE TABLE IF NOT EXISTS Payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      amountPaid DECIMAL(10, 2) NOT NULL,
      paymentStatus VARCHAR(255) NOT NULL
    )`,
};

async function initDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
  await connection.query(`USE ${DB_NAME}`);

  for (const [name, sql] of Object.entries(tables)) {
    await connection.query(sql);
    console.log(`${name} table is ready`);
  }

  await connection.end();
}

app.get("/", (req, res) => {
  res.send("Bus Booking System API is running");
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database setup failed:", err.message);
    process.exit(1);
  });
