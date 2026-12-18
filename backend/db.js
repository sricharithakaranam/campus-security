const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "campus_security",
 password: process.env.DB_PASSWORD || "",
  port: 5432,
});

pool
  .connect()
  .then(() => console.log("PostgreSQL connected successfully!"))
  .catch((err) => console.error("PostgreSQL connection failed:", err));

module.exports = pool;