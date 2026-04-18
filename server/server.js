import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.SERVER_PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// ─── BOOKS ENDPOINTS ───────────────────────────────────────────────────────

// Get all books
app.get('/api/books', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM books');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get book by ID
app.get('/api/books/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new book
app.post('/api/books', async (req, res) => {
  const {
    id,
    title,
    author,
    year,
    pages,
    genre,
    status,
    totalCopies,
    rentedCopies,
    coverUrl,
    description,
    cardBg,
    accentColor,
    tagBg,
    tagColor,
  } = req.body;

  try {
    await pool.query(
      'INSERT INTO books (id, title, author, year, pages, genre, status, totalCopies, rentedCopies, coverUrl, description, cardBg, accentColor, tagBg, tagColor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [id, title, author, year, pages, genre, status, totalCopies, rentedCopies, coverUrl, description, cardBg, accentColor, tagBg, tagColor]
    );
    res.status(201).json({ id, title, author, year, pages, genre, status, totalCopies, rentedCopies, coverUrl, description, cardBg, accentColor, tagBg, tagColor });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update book
app.put('/api/books/:id', async (req, res) => {
  const { id } = req.params;
  const { status, totalCopies, rentedCopies, ...otherData } = req.body;

  try {
    const updateFields = [];
    const updateValues = [];

    if (status !== undefined) {
      updateFields.push('status = ?');
      updateValues.push(status);
    }
    if (totalCopies !== undefined) {
      updateFields.push('totalCopies = ?');
      updateValues.push(totalCopies);
    }
    if (rentedCopies !== undefined) {
      updateFields.push('rentedCopies = ?');
      updateValues.push(rentedCopies);
    }

    Object.keys(otherData).forEach((key) => {
      updateFields.push(`${key} = ?`);
      updateValues.push(otherData[key]);
    });

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    updateValues.push(id);

    await pool.query(`UPDATE books SET ${updateFields.join(', ')} WHERE id = ?`, updateValues);

    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete book
app.delete('/api/books/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    res.json({ message: 'Book deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── MEMBERS ENDPOINTS ──────────────────────────────────────────────────────

// Get all members
app.get('/api/members', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM members');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get member by ID
app.get('/api/members/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM members WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new member
app.post('/api/members', async (req, res) => {
  const { id, name, email, phone, joinDate, avatar } = req.body;

  try {
    await pool.query(
      'INSERT INTO members (id, name, email, phone, joinDate, avatar) VALUES (?, ?, ?, ?, ?, ?)',
      [id, name, email, phone, joinDate, avatar]
    );
    res.status(201).json({ id, name, email, phone, joinDate, booksRented: 0, avatar, status: 'active' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update member
app.put('/api/members/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, booksRented, avatar, status } = req.body;

  try {
    const updates = [];
    const values = [];

    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (email !== undefined) {
      updates.push('email = ?');
      values.push(email);
    }
    if (phone !== undefined) {
      updates.push('phone = ?');
      values.push(phone);
    }
    if (booksRented !== undefined) {
      updates.push('booksRented = ?');
      values.push(booksRented);
    }
    if (avatar !== undefined) {
      updates.push('avatar = ?');
      values.push(avatar);
    }
    if (status !== undefined) {
      updates.push('status = ?');
      values.push(status);
    }

    if (updates.length === 0) {
      return res.status(400).json({ error: 'No fields to update' });
    }

    values.push(id);

    await pool.query(`UPDATE members SET ${updates.join(', ')} WHERE id = ?`, values);

    const [rows] = await pool.query('SELECT * FROM members WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete member
app.delete('/api/members/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM members WHERE id = ?', [req.params.id]);
    res.json({ message: 'Member deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── RENTALS ENDPOINTS ──────────────────────────────────────────────────────

// Get all rentals
app.get('/api/rentals', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM rentals');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ─── HEALTH CHECK ──────────────────────────────────────────────────────────

app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📚 API endpoints available at http://localhost:${PORT}/api`);
});
