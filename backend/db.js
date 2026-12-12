//Obtain data form .env file
require("dotenv").config();

//We import the Pool class from the PostgreSQL driver.
//A pool manages reusable connections.
//This improves efficiency.
const { Pool } = require("pg");

//This exports our connection pool so other JavaScript files can use it.
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

module.exports = pool;