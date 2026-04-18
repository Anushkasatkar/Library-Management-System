# Library Management Backend

Node.js/Express server with MySQL database for the Library Management System.

## Setup Instructions

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Configure Database Connection
Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=library_management
DB_PORT=3306
SERVER_PORT=8000
```

### 3. Initialize Database
```bash
npm run init-db
```

This will create the necessary tables: `books`, `members`, and `rentals`.

### 4. Seed Sample Data (Optional)
```bash
node seedData.js
```

### 5. Start the Server
**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server will run on `http://localhost:8000`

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

### Health
- `GET /api/health` - Check if server is running

## Database Schema

### Books Table
- `id` (VARCHAR) - Primary key
- `title` (VARCHAR)
- `author` (VARCHAR)
- `year` (INT)
- `pages` (INT)
- `genre` (VARCHAR)
- `status` (ENUM: 'available', 'rented')
- `totalCopies` (INT)
- `rentedCopies` (INT)
- `coverUrl` (VARCHAR)
- `description` (TEXT)
- `cardBg`, `accentColor`, `tagBg`, `tagColor` (VARCHAR)

### Members Table
- `id` (VARCHAR) - Primary key
- `name` (VARCHAR)
- `email` (VARCHAR) - Unique
- `phone` (VARCHAR)
- `joinDate` (DATE)
- `booksRented` (INT)
- `avatar` (VARCHAR)
- `status` (ENUM: 'active', 'inactive')

### Rentals Table
- `id` (VARCHAR) - Primary key
- `bookId` (VARCHAR) - Foreign key
- `memberId` (VARCHAR) - Foreign key
- `rentDate` (DATE)
- `dueDate` (DATE)
- `returnDate` (DATE)
- `status` (ENUM: 'active', 'returned')
