# Library Management System - MySQL Backend Setup

## Overview
This guide will walk you through setting up the MySQL backend for the Library Management application.

## Prerequisites
- MySQL installed locally on your computer
- Node.js (v14+) installed
- npm (comes with Node.js)

## Setup Steps

### Step 1: Set Up MySQL Database

#### Option A: Using MySQL Command Line
1. Open MySQL command line (or MySQL Workbench)
2. You can run the initialization script manually, or let the backend do it automatically

#### Option B: Automatic Setup (Recommended)
The backend will create the database and tables automatically when you run the initialization script.

---

### Step 2: Configure Backend Environment

1. Navigate to the server folder:
   ```bash
   cd server
   ```

2. Create or update `.env` file with your MySQL credentials:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=library_management
   DB_PORT=3306
   SERVER_PORT=8000
   ```

   > **Note:** If you installed MySQL without setting a password, leave `DB_PASSWORD` empty.

---

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

---

### Step 4: Initialize Database

Run the database initialization script:

```bash
npm run init-db
```

This will:
- Create the `library_management` database
- Create the `books` table
- Create the `members` table
- Create the `rentals` table

You should see:
```
✓ Database created or already exists
✓ Books table created
✓ Members table created
✓ Rentals table created

✅ Database initialization successful!
```

---

### Step 5: Seed Sample Data (Optional)

To add sample books and members to the database:

```bash
node seedData.js
```

---

### Step 6: Start the Backend Server

**Development Mode (with auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:8000
📚 API endpoints available at http://localhost:8000/api
```

---

### Step 7: Start the Frontend

In a new terminal, from the root directory:

```bash
npm run dev
```

The frontend will automatically connect to the backend at `http://localhost:8000`.

---

## API Endpoints

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Members
- `GET /api/members` - Get all members
- `GET /api/members/:id` - Get member by ID
- `POST /api/members` - Create new member
- `PUT /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

### Health Check
- `GET /api/health` - Check if server is running

---

## Troubleshooting

### "Cannot find module" error
```bash
# Make sure you're in the server folder and run:
npm install
```

### "ECONNREFUSED" when starting frontend
- Make sure the backend server is running on port 8000
- Check if MySQL is running
- See the error message in the frontend - it will use mock data if backend is unavailable

### MySQL Access Denied
```bash
# Update .env with correct MySQL credentials
# Common default:
DB_USER=root
DB_PASSWORD=
```

### Port 8000 Already in Use
```bash
# Either:
# 1. Stop the process using port 8000, or
# 2. Change SERVER_PORT in .env to a different port (e.g., 3001)
```

### Foreign Key Constraint Issues
- Make sure tables are created in the correct order (books and members before rentals)
- The initialization script handles this automatically

---

## Database Schema

### Books Table
```sql
CREATE TABLE books (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  year INT,
  pages INT,
  genre VARCHAR(100),
  status ENUM('available', 'rented'),
  totalCopies INT,
  rentedCopies INT,
  coverUrl VARCHAR(500),
  description TEXT,
  cardBg VARCHAR(50),
  accentColor VARCHAR(50),
  tagBg VARCHAR(50),
  tagColor VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

### Members Table
```sql
CREATE TABLE members (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  joinDate DATE,
  booksRented INT,
  avatar VARCHAR(500),
  status ENUM('active', 'inactive'),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

### Rentals Table
```sql
CREATE TABLE rentals (
  id VARCHAR(50) PRIMARY KEY,
  bookId VARCHAR(50) NOT NULL,
  memberId VARCHAR(50) NOT NULL,
  rentDate DATE,
  dueDate DATE,
  returnDate DATE,
  status ENUM('active', 'returned'),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (bookId) REFERENCES books(id),
  FOREIGN KEY (memberId) REFERENCES members(id)
)
```

---

## What's New

### Frontend Changes
- Added `src/services/api.js` - API service with all backend calls
- Updated `src/App.jsx` to:
  - Fetch books and members from MySQL on startup
  - Send add/update/delete operations to the backend
  - Show connection status if backend is unavailable
  - Fall back to mock data if server is not running

### Backend Files
- `server/server.js` - Express server with API endpoints
- `server/db.js` - MySQL connection pool
- `server/initDatabase.js` - Database initialization script
- `server/seedData.js` - Sample data seeding
- `server/package.json` - Backend dependencies

---

## Next Steps

1. ✅ Backend is running with MySQL
2. ✅ Frontend is connected to backend
3. 📝 Add more books and members through the UI
4. 🔧 Customize the API endpoints as needed
5. 🚀 Deploy to production (update API_BASE in api.js)

---

## Support

If you encounter any issues:
1. Check the error message in the browser console
2. Check the server terminal for error logs
3. Verify MySQL is running
4. Check `.env` file configuration
5. Make sure all ports are available

