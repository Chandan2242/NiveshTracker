
const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, "backend", ".env"),
});

const mysql = require("mysql2/promise");

async function testDatabase() {
  console.log("DATABASE CONFIG:", {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    passwordPresent: Boolean(process.env.DB_PASSWORD),
  });

  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 4000),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: {
        minVersion: "TLSv1.2",
        rejectUnauthorized: true,
      },
      connectTimeout: 15000,
    });

    const [rows] = await connection.query("SELECT 1 AS result");

    console.log("DATABASE CONNECTED SUCCESSFULLY:", rows);
  } catch (error) {
    console.error("DATABASE CONNECTION FAILED");
    console.error("Error code:", error.code);
    console.error("Error message:", error.message);
    console.error("SQL state:", error.sqlState);
    console.error("Full error:", error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

testDatabase();
