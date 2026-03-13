const mongoose = require('mongoose');
const mysql = require('mysql2/promise');
require('dotenv').config();

// MongoDB Connection
const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// MySQL Connection Pool
const createMySQLPool = async () => {
  try {
    // First, create pool WITHOUT database to set it up
    const initialPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    // Get a connection
    const connection = await initialPool.getConnection();

    // Create database if it doesn't exist
    try {
      await connection.execute(
        `CREATE DATABASE IF NOT EXISTS ${process.env.MYSQL_DATABASE}`
      );
      console.log(`Database '${process.env.MYSQL_DATABASE}' ready`);
    } catch (err) {
      console.error('Error creating database:', err.message);
    }

    connection.release();
    await initialPool.end();

    // Now create the actual pool WITH the database
    const pool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD,
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });
    console.log('MySQL pool created successfully');
    return pool;
  } catch (error) {
    console.error('MySQL pool creation error:', error);
    process.exit(1);
  }
};

module.exports = {
  connectMongoDB,
  createMySQLPool,
};
