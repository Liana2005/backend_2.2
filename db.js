const { Pool } = require("pg");
require("dotenv").config();

const adminPool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: "postgres", 
});

const targetDB = process.env.DB_DATABASE;

async function initDB() {
  try {
    const check = await adminPool.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [targetDB]
    );

    if (check.rows.length === 0) {
      console.log(`Database ${targetDB} does not exist, creating...`);

      await adminPool.query(`CREATE DATABASE "${targetDB}"`);

      console.log(`Database ${targetDB} created`);
    } else {
      console.log(`Database ${targetDB} already exists`);
    }

  } catch (err) {
    console.error("DB init error:", err.message);
  } finally {
    await adminPool.end();
  }
}

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: targetDB,
});

module.exports = { pool, initDB };