import pool from './db.js';
import dotenv from 'dotenv';

dotenv.config();

async function seedDatabase() {
  try {
    // Check if books already exist
    const [books] = await pool.query('SELECT COUNT(*) as count FROM books');
    if (books[0].count > 0) {
      console.log('Database already contains data. Skipping seed.');
      process.exit(0);
    }

    // Insert sample books
    const booksData = [
      ['b1', 'The Midnight Library', 'Matt Haig', 2020, 304, 'Fiction', 'available', 5, 1, 'https://covers.openlibrary.org/b/isbn/9780525559474-L.jpg', 'Between life and death there is a library, and within that library, the shelves go on forever.', '#F5F0FF', '#c4b5fd', '#EDE9FE', '#7C3AED'],
      ['b2', 'Atomic Habits', 'James Clear', 2018, 320, 'Self-Help', 'rented', 3, 3, 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', 'An easy and proven way to build good habits and break bad ones.', '#FFF7ED', '#fdba74', '#FEF3C7', '#B45309'],
      ['b3', 'Pachinko', 'Min Jin Lee', 2017, 496, 'Historical', 'available', 2, 0, 'https://covers.openlibrary.org/b/isbn/9781455563937-L.jpg', 'A sweeping saga of a Korean family who immigrate to Japan in the early 20th century.', '#FFF0F3', '#fda4af', '#FFE4E6', '#BE123C'],
      ['b4', 'Educated', 'Tara Westover', 2018, 352, 'Memoir', 'available', 4, 1, 'https://covers.openlibrary.org/b/isbn/9780399590504-L.jpg', 'A memoir about a young girl who grows up in a survivalist family in the mountains of Idaho.', '#F0FDF4', '#86efac', '#DCFCE7', '#16A34A'],
      ['b5', 'Klara and the Sun', 'Kazuo Ishiguro', 2021, 307, 'Sci-Fi', 'rented', 1, 1, 'https://covers.openlibrary.org/b/isbn/9780593318171-L.jpg', 'A story told from the perspective of Klara, an artificial friend observing the world.', '#F0F9FF', '#7dd3fc', '#E0F2FE', '#0369A1'],
      ['b6', 'The Song of Achilles', 'Madeline Miller', 2011, 378, 'Mythology', 'available', 3, 2, 'https://covers.openlibrary.org/b/isbn/9780062060624-L.jpg', 'A reimagining of the Trojan War through the eyes of Patroclus.', '#FFFBEB', '#fde68a', '#FEF08A', '#92400E'],
    ];

    for (const book of booksData) {
      await pool.query(
        'INSERT INTO books (id, title, author, year, pages, genre, status, totalCopies, rentedCopies, coverUrl, description, cardBg, accentColor, tagBg, tagColor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        book
      );
    }
    console.log('✓ Books seeded');

    // Insert sample members
    const membersData = [
      ['m1', 'Alice Johnson', 'alice@example.com', '555-0101', '2024-01-15', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice'],
      ['m2', 'Bob Smith', 'bob@example.com', '555-0102', '2024-02-20', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob'],
      ['m3', 'Carol Williams', 'carol@example.com', '555-0103', '2024-03-10', 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carol'],
    ];

    for (const member of membersData) {
      await pool.query(
        'INSERT INTO members (id, name, email, phone, joinDate, avatar) VALUES (?, ?, ?, ?, ?, ?)',
        member
      );
    }
    console.log('✓ Members seeded');

    console.log('\n✅ Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
