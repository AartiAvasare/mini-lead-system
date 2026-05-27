import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Doremon@01",
  database: "lead_system",
});

export default db;
