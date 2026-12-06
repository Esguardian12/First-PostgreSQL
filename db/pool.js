const { Pool } = require("pg");
require("dotenv").config();

// All of the following properties should be read from environment variables
// We're hardcoding them here for simplicity
module.exports = new Pool({
    host: "localhost", // or whatever the db is hosted 
    user: "esguardian",
    password: "top_users",
    database: process.env.DATABASE_PASSWORD,
    port: 5432 // The default pool
});