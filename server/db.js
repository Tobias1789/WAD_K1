const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  password: "postgres", 
  database: "postit",
  host: "localhost",
  port: 5432,
});

const createTables = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL
    );
  `);
};

createTables()
  .then(() => console.log("Tables ready"))
  .catch((err) => console.error("Table creation error:", err));

module.exports = pool;