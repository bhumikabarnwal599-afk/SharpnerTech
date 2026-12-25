CREATE DATABASE IF NOT EXISTS online_store;
USE online_store;

CREATE TABLE IF NOT EXISTS Customers (
  CustomerID INT AUTO_INCREMENT PRIMARY KEY,
  CustomerName VARCHAR(100) NOT NULL,
  Email VARCHAR(150) UNIQUE,
  PhoneNumber VARCHAR(20),
  Address VARCHAR(255),
  RegisteredDate DATE
);
