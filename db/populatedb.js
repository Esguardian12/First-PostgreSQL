#! /usr/bin/env node

const { Client } = require("pg");
require("dotenv").config();

const SQL = `
CREATE TABLE IF NOT EXISTS usernames (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 )
);

INSERT INTO usernames (username) 
VALUES
  ('Bryan'),
  ('Odin'),
  ('Damon');
`;

async function main() {
  console.log("seeding...");
  const client = new Client(
    process.argv[2]
      ? { connectionString: process.argv[2] }
      : {
          host: "localhost",
          user: "esguardian",
          database: "top_users",
          password: process.env.DATABASE_PASSWORD,
          port: 5432,
        }
  );
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
