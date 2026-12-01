import Database from "better-sqlite3";
import fs from "fs";

// Databasen sparas i data/store.db och skapas automatiskt
fs.mkdirSync("data", { recursive: true });
const db = new Database("data/store.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    userid         INTEGER NOT NULL REFERENCES users(id),
    product        VARCHAR(255) NOT NULL,
    amount         INTEGER NOT NULL,
    payment_method VARCHAR(50) NOT NULL
  );
`);

export default db;
