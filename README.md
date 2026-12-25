# Express + MySQL Starter

A basic Express application connected to a MySQL database using `mysql2` and environment variables.

## Requirements
- Node.js and npm
- MySQL Server
- MySQL Workbench (optional, for managing the database)

## Setup

1. Create a MySQL database and sample table by running `database.sql` in MySQL Workbench.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to a new file named `.env`.
4. Update `.env` with your own MySQL username, password, database name, and port. Do not upload `.env` to GitHub.
5. Start the server:

   ```bash
   npm start
   ```

6. Open these URLs:
   - http://localhost:3000/
   - http://localhost:3000/db-test

If the database connection works, `/db-test` returns a success message.

## Push to GitHub

```bash
git init
git add .
git commit -m "Connect Express app with MySQL"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

After pushing, copy the commit ID using:

```bash
git rev-parse HEAD
```
