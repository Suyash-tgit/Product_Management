// src/config/db.config.js
const path = require('path');
//require('dotenv').config({ path: path.resolve(__dirname, '../../.env') }); // ✅ explicitly load .env

console.log('✅ Loaded dialect:', process.env.DB_DIALECT); // debug line — should print "mysql"

module.exports = {
  HOST: process.env.DB_HOST,
  USER: process.env.DB_USER,
  PASSWORD: process.env.DB_PASSWORD,
  DB: process.env.DB_NAME,
  dialect: process.env.DB_DIALECT, // must not be undefined
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};
