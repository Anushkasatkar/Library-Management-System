import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

async function initDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: process.env.DB_PORT || 3306,
  });

  try {
    // Create database
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'library_management'}`);
    console.log('✓ Database created or already exists');

    // Use the database
    await connection.changeUser({ database: process.env.DB_NAME || 'library_management' });

    // Create books table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS books (
        id VARCHAR(50) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        author VARCHAR(255) NOT NULL,
        year INT,
        pages INT,
        genre VARCHAR(100),
        status ENUM('available', 'rented') DEFAULT 'available',
        totalCopies INT DEFAULT 1,
        rentedCopies INT DEFAULT 0,
        coverUrl VARCHAR(500),
        description TEXT,
        cardBg VARCHAR(50),
        accentColor VARCHAR(50),
        tagBg VARCHAR(50),
        tagColor VARCHAR(50),
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Books table created');

    // Create members table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS members (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE,
        phone VARCHAR(20),
        joinDate DATE,
        booksRented INT DEFAULT 0,
        avatar VARCHAR(500),
        status ENUM('active', 'inactive') DEFAULT 'active',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Members table created');

    // Create rentals table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS rentals (
        id VARCHAR(50) PRIMARY KEY,
        bookId VARCHAR(50) NOT NULL,
        memberId VARCHAR(50) NOT NULL,
        rentDate DATE,
        dueDate DATE,
        returnDate DATE,
        status ENUM('active', 'returned') DEFAULT 'active',
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (bookId) REFERENCES books(id) ON DELETE CASCADE,
        FOREIGN KEY (memberId) REFERENCES members(id) ON DELETE CASCADE
      )
    `);
    console.log('✓ Rentals table created');

    console.log('\n✅ Database initialization successful!');
    console.log('Run: npm run dev (in server folder) to start the backend');
  } catch (error) {
    console.error('❌ Error initializing database:', error.message);
  } finally {
    await connection.end();
  }
}

initDatabase();
