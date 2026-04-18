# Library Management System

A full-stack library management application built with React, Vite, Express.js, and MySQL.

## Features

- 📚 **Book Management** - Add, update, and delete books with beautiful UI
- 👥 **Member Management** - Manage library members and their rentals
- 💾 **MySQL Database** - Persistent data storage in MySQL
- 🎨 **Beautiful UI** - Modern, responsive design with Lucide Icons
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

### Installation

1. **Clone/Extract the project**
   ```bash
   cd Library_Management
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd server && npm install && cd ..
   ```

3. **Configure MySQL** (update `server/.env`):
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=library_management
   ```

4. **Initialize database**:
   ```bash
   cd server
   npm run init-db
   node seedData.js
   cd ..
   ```

5. **Start backend** (Terminal 1):
   ```bash
   cd server && npm run dev
   ```

6. **Start frontend** (Terminal 2):
   ```bash
   npm run dev
   ```

## For Detailed Setup Instructions

See [BACKEND_SETUP.md](BACKEND_SETUP.md)

## Project Structure

```
Library_Management/
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── services/
│   │   └── api.js         # API integration
│   └── ...
├── server/                # Node.js backend
│   ├── server.js          # Express server
│   ├── db.js              # MySQL setup
│   ├── initDatabase.js    # DB initialization
│   └── seedData.js        # Sample data
├── BACKEND_SETUP.md       # Detailed setup guide
└── README.md
```

## API Endpoints

Base URL: `http://localhost:8000/api`

### Books
- `GET /books` - Get all books
- `POST /books` - Create book
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

### Members
- `GET /members` - Get all members
- `POST /members` - Create member
- `PUT /members/:id` - Update member
- `DELETE /members/:id` - Delete member

## Troubleshooting

**Backend won't start?**
- Verify MySQL is running
- Check `server/.env` credentials
- Run `npm install` in server folder

**Can't connect to backend?**
- Ensure backend is running on port 8000
- Check browser console for errors
- App will use mock data if backend unavailable

**Port already in use?**
- Change `SERVER_PORT` in `server/.env`

## Support

See [BACKEND_SETUP.md](BACKEND_SETUP.md) for complete setup guide
