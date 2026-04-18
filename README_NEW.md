# Library Management System

A full-stack library management application built with React, Vite, Express.js, and MySQL.

## Features

- 📚 **Book Management** - Add, update, and delete books with beautiful UI
- 👥 **Member Management** - Manage library members and their rentals
- 💾 **MySQL Database** - Persistent data storage in MySQL
- 🎨 **Beautiful UI** - Modern, responsive design with Tailwind CSS & Lucide Icons
- 🔐 **Authentication** - Admin login system
- 📊 **Analytics** - Track fine collections and book rentals
- 🔄 **API Integration** - RESTful API for frontend-backend communication

## Tech Stack

### Frontend
- React 19.2.4
- Vite 8.0.1
- Lucide React Icons
- CSS3

### Backend
- Node.js
- Express.js
- MySQL 8.0+
- CORS enabled

## Quick Start

### Prerequisites
- Node.js (v14+) and npm
- MySQL installed and running
- Git

### Installation

1. **Clone/Extract the project**
   ```bash
   cd Library_Management
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Configure MySQL connection**
   ```bash
   # Edit server/.env with your MySQL credentials
   nano server/.env
   ```

   Example:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=library_management
   DB_PORT=3306
   SERVER_PORT=8000
   ```

5. **Initialize the database**
   ```bash
   cd server
   npm run init-db
   node seedData.js  # Optional: Add sample data
   cd ..
   ```

6. **Start the backend** (in one terminal)
   ```bash
   cd server
   npm run dev
   ```

7. **Start the frontend** (in another terminal)
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

## API Endpoints

See [server/README.md](server/README.md) for complete API documentation.

### Base URL
`http://localhost:8000/api`

### Available Endpoints
- `GET /books` - Get all books
- `POST /books` - Create a book
- `PUT /books/:id` - Update a book
- `DELETE /books/:id` - Delete a book
- `GET /members` - Get all members
- `POST /members` - Create a member
- `PUT /members/:id` - Update a member
- `DELETE /members/:id` - Delete a member

## Project Structure

```
Library_Management/
├── src/
│   ├── components/
│   │   ├── AuthPage.jsx
│   │   ├── BookShelf.jsx
│   │   ├── MemberPanel.jsx
│   │   └── Navbar.jsx
│   ├── services/
│   │   └── api.js              # API calls
│   ├── data/
│   │   └── mockData.js         # Mock data (fallback)
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── server/
│   ├── server.js               # Express server
│   ├── db.js                   # MySQL connection
│   ├── initDatabase.js         # DB initialization
│   ├── seedData.js             # Sample data
│   ├── package.json
│   ├── .env                    # Configuration
│   └── README.md
├── BACKEND_SETUP.md            # Detailed setup guide
├── package.json
├── vite.config.js
└── README.md
```

## Usage

### Adding Books
1. Click "Add Book" in the Books section
2. Enter book title, author, and genre
3. The app will automatically fetch the book cover from OpenLibrary
4. Click "Add Book to Library"

### Managing Members
1. Click "Add Member" in the Members section
2. Enter member name and email
3. View all members in the Members grid
4. Click on a member to see their rental history

### Tracking Fines
- Navigate to the "Fines" tab to see overdue books
- Fine amount is calculated at ₹2 per day

## Database Schema

The system uses three main tables:

### Books
- id, title, author, year, pages, genre
- status (available/rented)
- totalCopies, rentedCopies
- coverUrl, description
- UI colors (cardBg, accentColor, tagBg, tagColor)

### Members
- id, name, email, phone
- joinDate, booksRented
- avatar, status

### Rentals
- id, bookId, memberId
- rentDate, dueDate, returnDate
- status (active/returned)

## Configuration

### Frontend API Configuration
Edit `src/services/api.js` to change the backend URL:
```javascript
const API_BASE = 'http://localhost:8000/api';
```

### Backend MySQL Configuration
Edit `server/.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=library_management
DB_PORT=3306
SERVER_PORT=8000
```

## Development

### Run Frontend in Dev Mode
```bash
npm run dev
```

### Run Backend in Dev Mode (with auto-reload)
```bash
cd server
npm run dev
```

### Build Frontend for Production
```bash
npm run build
```

### Lint Frontend Code
```bash
npm run lint
```

## Fallback to Mock Data

If the backend server is not running, the app will:
1. Display a warning message
2. Use mock data from `src/data/mockData.js`
3. Changes will be stored locally in localStorage
4. Sync to database once backend is available

## Troubleshooting

### Backend Won't Start
- Make sure MySQL is running
- Check `.env` configuration
- Run `npm install` in server folder

### Port 8000 Already in Use
- Change `SERVER_PORT` in `.env`
- Or kill the process using port 8000

### Database Connection Error
- Verify MySQL credentials in `.env`
- Ensure MySQL server is running
- Try running `npm run init-db` again

### Frontend Can't Connect to Backend
- Verify backend is running on port 8000
- Check browser console for errors
- Try accessing `http://localhost:8000/api/health`

## Support & Documentation

- [Backend Setup Guide](BACKEND_SETUP.md)
- [API Documentation](server/README.md)

## License

This project is open source and available for educational and commercial use.

## Future Enhancements

- [ ] Rental history tracking
- [ ] Email notifications for due dates
- [ ] Advanced search and filters
- [ ] Reservations system
- [ ] User reviews and ratings
- [ ] Dashboard analytics
- [ ] Mobile app
