import { useState, useEffect } from 'react'
import './App.css'
import './index.css'
import BookShelf from './components/BookShelf'
import MemberPanel from './components/MemberPanel'
import Navbar from './components/Navbar'
import AuthPage from './components/AuthPage'
import { mockBooks, mockMembers } from './data/mockData'
import { AlertCircle, Calendar, User, Book as BookIcon, CheckCircle } from 'lucide-react'
import * as api from './services/api'

// Pastel color palettes for members who don't have colors from mock data
const memberColorPalettes = [
  { cardBg: '#F5F0FF', avatarBg: '#EDE9FE', avatarColor: '#7C3AED' },
  { cardBg: '#FFF0F3', avatarBg: '#FFE4E6', avatarColor: '#BE123C' },
  { cardBg: '#F0FDF4', avatarBg: '#DCFCE7', avatarColor: '#16A34A' },
  { cardBg: '#FFF7ED', avatarBg: '#FEF3C7', avatarColor: '#B45309' },
  { cardBg: '#F0F9FF', avatarBg: '#E0F2FE', avatarColor: '#0369A1' },
  { cardBg: '#FDF4FF', avatarBg: '#FAE8FF', avatarColor: '#A21CAF' },
];

/**
 * Normalize a member object from the API to always have the fields the UI expects.
 * DB members only have: id, name, email, phone, joinDate, booksRented, avatar, status
 * UI expects: activeRentals[], history[], remarks[], cardBg, avatarBg, avatarColor, memberSince
 */
function normalizeMember(m, index = 0) {
  const colors = memberColorPalettes[index % memberColorPalettes.length];
  return {
    ...m,
    activeRentals: m.activeRentals || [],
    history: m.history || [],
    remarks: m.remarks || [],
    cardBg: m.cardBg || colors.cardBg,
    avatarBg: m.avatarBg || colors.avatarBg,
    avatarColor: m.avatarColor || colors.avatarColor,
    memberSince: m.memberSince || formatJoinDate(m.joinDate),
  };
}

/**
 * Normalize a book object from the API to always have the fields the UI expects.
 */
function normalizeBook(b) {
  return {
    ...b,
    totalCopies: b.totalCopies ?? 1,
    rentedCopies: b.rentedCopies ?? 0,
    status: b.status || 'available',
    genre: b.genre || 'General',
    description: b.description || '',
    cardBg: b.cardBg || '#F5F0FF',
    accentColor: b.accentColor || '#c4b5fd',
    tagBg: b.tagBg || '#EDE9FE',
    tagColor: b.tagColor || '#7C3AED',
  };
}

/** Format a joinDate like '2024-01-15' into 'Jan 2024' */
function formatJoinDate(dateStr) {
  if (!dateStr) return 'Unknown';
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  } catch (e) {
    return 'Unknown';
  }
}

function AddBookForm({ onAddBook, onCancel }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('');
  const [copies, setCopies] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !author || !genre) return;
    setIsLoading(true);

    let coverUrl = null;
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(title)}&limit=3`);
      const data = await res.json();
      if (data.docs && data.docs.length > 0) {
        const doc = data.docs.find(d => d.cover_i);
        if (doc) {
          coverUrl = `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`;
        }
      }
    } catch (err) {
      console.error('Failed to fetch cover from OpenLibrary', err);
    }

    const pastelColors = [
      { cardBg: '#F5F0FF', accentColor: '#c4b5fd', tagBg: '#EDE9FE', tagColor: '#7C3AED' },
      { cardBg: '#FFF7ED', accentColor: '#fdba74', tagBg: '#FEF3C7', tagColor: '#B45309' },
      { cardBg: '#FFF0F3', accentColor: '#fda4af', tagBg: '#FFE4E6', tagColor: '#BE123C' },
      { cardBg: '#F0FDF4', accentColor: '#86efac', tagBg: '#DCFCE7', tagColor: '#16A34A' },
      { cardBg: '#FFFBEB', accentColor: '#fde68a', tagBg: '#FEF9C3', tagColor: '#854D0E' },
    ];
    const colorSet = pastelColors[Math.floor(Math.random() * pastelColors.length)];

    const newBook = {
      id: `b${Date.now()}`,
      title,
      author,
      genre,
      year: new Date().getFullYear(),
      pages: 0,
      status: 'available',
      totalCopies: parseInt(copies, 10),
      rentedCopies: 0,
      coverUrl,
      description: `A new ${genre} book recently added to our library collection!`,
      ...colorSet
    };

    try {
      const addedBook = await api.createBook(newBook);
      onAddBook(addedBook);
    } catch (error) {
      console.error('Failed to add book:', error);
      alert('Failed to add book. Make sure the backend server is running on port 8000.');
    }
    setIsLoading(false);
  };

  return (
    <div className="modal-card">
      <div className="modal-card-header">
        <h2 className="modal-card-title">Add New Book</h2>
        <button onClick={onCancel} className="modal-close-btn">✕</button>
      </div>
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label className="form-label">Book Title</label>
          <input required disabled={isLoading} value={title} onChange={e => setTitle(e.target.value)} className="form-input" placeholder="e.g. The Hobbit" />
        </div>
        <div className="form-group">
          <label className="form-label">Author</label>
          <input required disabled={isLoading} value={author} onChange={e => setAuthor(e.target.value)} className="form-input" placeholder="e.g. J.R.R. Tolkien" />
        </div>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Genre</label>
            <input required disabled={isLoading} value={genre} onChange={e => setGenre(e.target.value)} className="form-input" placeholder="e.g. Fantasy" />
          </div>
          <div className="form-group">
            <label className="form-label">Initial Copies</label>
            <input required disabled={isLoading} type="number" min="1" value={copies} onChange={e => setCopies(e.target.value)} className="form-input" />
          </div>
        </div>
        <button type="submit" disabled={isLoading} className="form-submit-btn">
          {isLoading ? 'Detecting Cover Art...' : 'Add Book to Library'}
        </button>
      </form>
    </div>
  )
}

function AddMemberForm({ onAddMember, onCancel }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return;
    setIsLoading(true);

    const newMember = {
      id: `m${Date.now()}`,
      name,
      email,
      phone: '',
      joinDate: new Date().toISOString().split('T')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      status: 'active'
    };

    try {
      const addedMember = await api.createMember(newMember);
      onAddMember(addedMember);
    } catch (error) {
      console.error('Failed to add member:', error);
      alert('Failed to add member. Make sure the backend server is running on port 8000.');
    }
    setIsLoading(false);
  };

  return (
    <div className="modal-card">
      <div className="modal-card-header">
        <h2 className="modal-card-title">Add New Member</h2>
        <button onClick={onCancel} className="modal-close-btn">✕</button>
      </div>
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input required disabled={isLoading} value={name} onChange={e => setName(e.target.value)} className="form-input" placeholder="e.g. Jane Doe" />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input required type="email" disabled={isLoading} value={email} onChange={e => setEmail(e.target.value)} className="form-input" placeholder="e.g. jane@library.org" />
        </div>
        <button type="submit" disabled={isLoading} className="form-submit-btn">
          {isLoading ? 'Adding...' : 'Add Member'}
        </button>
      </form>
    </div>
  )
}

function DeleteBooksForm({ books, onDeleteBooks, onCancel }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [showWarning, setShowWarning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelection = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id])
  }

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      // Delete from backend
      for (const id of selectedIds) {
        await api.deleteBook(id);
      }
      onDeleteBooks(selectedIds);
      setShowWarning(false);
    } catch (error) {
      console.error('Failed to delete books:', error);
      alert('Failed to delete some books.');
    }
    setIsDeleting(false);
  }

  return (
    <div className="modal-card modal-card--wide">
      <div className="modal-card-header">
        <h2 className="modal-card-title modal-card-title--danger">Remove Books</h2>
        <button onClick={onCancel} className="modal-close-btn">✕</button>
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Search titles or authors..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="delete-search-input"
        />
      </div>

      <div className="book-delete-list">
        {filteredBooks.map(book => (
          <label key={book.id} className="book-delete-item">
            <input
              type="checkbox"
              className="book-delete-checkbox"
              checked={selectedIds.includes(book.id)}
              onChange={() => toggleSelection(book.id)}
              disabled={isDeleting}
            />
            <div className="book-delete-info">
              {book.coverUrl ? (
                <img src={book.coverUrl} className="book-delete-thumb" alt={book.title} />
              ) : (
                <div className="book-delete-thumb-placeholder" />
              )}
              <div>
                <h3 className="book-delete-title">{book.title}</h3>
                <p className="book-delete-meta">{book.author} · {book.genre}</p>
              </div>
            </div>
            {book.rentedCopies > 0 && (
              <span className="book-rented-badge">
                {book.rentedCopies} Rented
              </span>
            )}
          </label>
        ))}
        {filteredBooks.length === 0 && (
          <p className="empty-msg">No books found matching your search.</p>
        )}
      </div>

      {selectedIds.length > 0 && (
        <button onClick={() => setShowWarning(true)} disabled={isDeleting} className="delete-confirm-btn">
          Permanently Delete {selectedIds.length} Selected Book{selectedIds.length !== 1 ? 's' : ''}
        </button>
      )}

      {showWarning && (
        <div className="warning-overlay">
          <div className="warning-dialog scale-in">
            <div className="warning-icon">!</div>
            <h3 className="warning-title">Are you completely sure?</h3>
            <p className="warning-body">
              This will permanently delete the <strong>{selectedIds.length}</strong> selected book(s) from the library system. This action cannot be undone.
            </p>
            <div className="warning-actions">
              <button onClick={() => setShowWarning(false)} disabled={isDeleting} className="warning-btn warning-btn--cancel">Cancel</button>
              <button onClick={handleDelete} disabled={isDeleting} className="warning-btn warning-btn--confirm">{isDeleting ? 'Deleting...' : 'Yes, Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function FinesView({ members, books }) {
  const [fineSearchQuery, setFineSearchQuery] = useState('');

  const getOverdueItems = () => {
    const overdue = [];
    const today = new Date();

    members.forEach(member => {
      member.activeRentals.forEach(rental => {
        const dueDate = new Date(rental.dueDate);
        if (today > dueDate) {
          const diffTime = Math.abs(today - dueDate);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          const fineAmount = diffDays * 2;
          const book = books.find(b => b.id === rental.bookId);

          overdue.push({
            member,
            book,
            dueDate: rental.dueDate,
            daysOverdue: diffDays,
            fine: fineAmount
          });
        }
      });
    });

    // Filter by search query
    const filtered = overdue.filter(item =>
      item.member.name.toLowerCase().includes(fineSearchQuery.toLowerCase()) ||
      (item.book ? item.book.title.toLowerCase().includes(fineSearchQuery.toLowerCase()) : false)
    );

    return filtered.sort((a, b) => b.fine - a.fine);
  };

  const overdueItems = getOverdueItems();
  const totalFine = overdueItems.reduce((acc, item) => acc + item.fine, 0);

  return (
    <div className="fines-container fade-up">
      <div className="fines-header">
        <div>
          <h2 className="fines-title">Fine Collection Sheet</h2>
          <p className="fines-subtitle">List of members with overdue books requiring fine payment.</p>
        </div>
        <div className="total-fine-card">
          <span className="total-fine-label">Total Outstanding</span>
          <span className="total-fine-value">₹{totalFine}</span>
        </div>
      </div>

      <div className="fines-toolbar">
        <input
          type="text"
          placeholder="Search by member name or book title..."
          value={fineSearchQuery}
          onChange={e => setFineSearchQuery(e.target.value)}
          className="fines-search-input"
        />
      </div>

      {overdueItems.length === 0 ? (
        <div className="fines-empty">
          <div className="empty-check-icon">
            <CheckCircle size={48} color="#10b981" />
          </div>
          <h3>All Clear!</h3>
          <p>There are no overdue books or pending fines at this moment.</p>
        </div>
      ) : (
        <div className="fines-list">
          {overdueItems.map((item, idx) => (
            <div key={`${item.member.id}-${item.book.id}-${idx}`} className="fine-item">
              <div className="fine-item-main">
                <div className="fine-member-info">
                  <div className="fine-avatar" style={{ backgroundColor: item.member.avatarBg, color: item.member.avatarColor }}>
                    {item.member.name.charAt(0)}
                  </div>
                  <div>
                    <p className="fine-member-name">{item.member.name}</p>
                    <p className="fine-member-email">{item.member.email}</p>
                  </div>
                </div>

                <div className="fine-book-info">
                  <BookIcon size={14} color="#64748b" />
                  <p className="fine-book-title">{item.book?.title}</p>
                </div>

                <div className="fine-date-info">
                  <div className="fine-date-row">
                    <Calendar size={14} color="#f43f5e" />
                    <span>Due: {item.dueDate}</span>
                  </div>
                  <div className="fine-days-badge">
                    <AlertCircle size={12} />
                    {item.daysOverdue} days overdue
                  </div>
                </div>
              </div>

              <div className="fine-amount-section">
                <span className="fine-amount-label">Fine Amount</span>
                <span className="fine-amount-value">₹{item.fine}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [serverError, setServerError] = useState(false)

  const handleAuth = (user) => {
    setCurrentUser(user)
    setIsAuthenticated(true)
  }

  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])

  // Fetch data from API on component mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // Check if server is running
        const serverAvailable = await api.checkHealth();

        if (serverAvailable) {
          // Fetch from API
          const booksData = await api.fetchBooks();
          const membersData = await api.fetchMembers();

          // Normalize data from DB to match expected UI shape
          const normalizedBooks = booksData.length > 0
            ? booksData.map(normalizeBook)
            : mockBooks;
          const normalizedMembers = membersData.length > 0
            ? membersData.map((m, i) => normalizeMember(m, i))
            : mockMembers;

          // Try to fetch rentals and attach them to members
          try {
            const rentalsData = await api.fetchRentals();
            if (rentalsData && rentalsData.length > 0) {
              rentalsData.forEach(rental => {
                const member = normalizedMembers.find(m => m.id === rental.memberId);
                if (member && rental.status === 'active') {
                  member.activeRentals.push({
                    bookId: rental.bookId,
                    dueDate: rental.dueDate,
                  });
                }
              });
            }
          } catch (rentalErr) {
            console.warn('Could not fetch rentals (endpoint may not exist yet):', rentalErr);
          }

          setBooks(normalizedBooks);
          setMembers(normalizedMembers);
          setServerError(false);
        } else {
          // Fall back to mock data
          console.warn('Backend server not available. Using mock data.');
          setBooks(mockBooks);
          setMembers(mockMembers);
          setServerError(true);
        }
      } catch (error) {
        console.error('Error loading data:', error);
        // Fall back to mock data
        setBooks(mockBooks);
        setMembers(mockMembers);
        setServerError(true);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [])

  useEffect(() => {
    localStorage.setItem('libra_books', JSON.stringify(books))
  }, [books])

  useEffect(() => {
    localStorage.setItem('libra_members', JSON.stringify(members))
  }, [members])

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMember, setSelectedMember] = useState(null)
  const [selectedBookDetails, setSelectedBookDetails] = useState(null)
  const [activeTab, setActiveTab] = useState('books')
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false)
  const [bookSubView, setBookSubView] = useState('view')
  const [genreFilter, setGenreFilter] = useState('All')
  const [memberSubView, setMemberSubView] = useState('view')
  const [memberSearchQuery, setMemberSearchQuery] = useState('')

  const uniqueGenres = ['All', ...new Set(books.map(b => b.genre))]

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.genre.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGenre = genreFilter === 'All' || book.genre === genreFilter
    return matchesSearch && matchesGenre
  })

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(memberSearchQuery.toLowerCase()) ||
    member.email.toLowerCase().includes(memberSearchQuery.toLowerCase())
  )

  const toggleBookStatus = async (bookId) => {
    setBooks(prev => {
      const book = prev.find(b => b.id === bookId);
      if (!book) return prev;

      const newStatus = book.status === 'available' ? 'rented' : 'available';

      // Update API if server is available
      if (!serverError) {
        api.updateBook(bookId, { status: newStatus }).catch(error => {
          console.error('Failed to update book status:', error);
        });
      }

      return prev.map(b =>
        b.id === bookId
          ? { ...b, status: newStatus }
          : b
      );
    });
  }

  return (
    <>
      {!isAuthenticated && <AuthPage onAuth={handleAuth} />}
      {isAuthenticated && (
        <>
          {/* Mesh gradient background */}
          <div className="mesh-bg">
            <div className="mesh-blob" />
            <div className="mesh-blob" />
            <div className="mesh-blob" />
            <div className="mesh-blob" />
            <div className="mesh-blob" />
            {/* Floating particle orbs */}
            <div className="auth-particles">
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
              <span className="auth-particle" />
            </div>
          </div>

          <div className="app-shell">
            <Navbar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onAdminClick={() => setIsAdminPanelOpen(true)}
              onLogout={() => {
                setIsAuthenticated(false)
                setCurrentUser(null)
              }}
              currentUser={currentUser}
            />

            {serverError && (
              <div style={{
                padding: '12px 16px',
                margin: '16px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #FECACA',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: '#DC2626',
                fontSize: '14px'
              }}>
                <AlertCircle size={18} />
                <span>Backend server is not running. Using mock data. To use MySQL, start the server with: <code>npm run dev</code> in the server/ folder</span>
              </div>
            )}

            {isLoading && (
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '400px',
                fontSize: '16px',
                color: '#666'
              }}>
                Loading data...
              </div>
            )}

            {!isLoading && (
              <main className="main-content">
                {activeTab === 'books' && (
                  <>
                    {/* Sub-Navigation */}
                    <div className="subnav-wrapper">
                      <div className="subnav-tabs">
                        {['View Books', 'Add Book', 'Delete Book'].map(option => {
                          const val = option.split(' ')[0].toLowerCase();
                          return (
                            <button
                              key={val}
                              onClick={() => setBookSubView(val)}
                              className={`subnav-tab ${bookSubView === val ? 'active' : ''}`}
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>

                      {bookSubView === 'view' && (
                        <div className="toolbar">
                          <input
                            type="text"
                            placeholder="Search titles, authors..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="toolbar-search"
                          />
                          <div className="toolbar-filter">
                            <span className="toolbar-filter-label">Sort by Genre:</span>
                            <select
                              value={genreFilter}
                              onChange={e => setGenreFilter(e.target.value)}
                              className="toolbar-select"
                            >
                              {uniqueGenres.map(genre => (
                                <option key={genre} value={genre}>{genre}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                      )}
                    </div>

                    {bookSubView === 'view' ? (
                      <BookShelf
                        books={filteredBooks}
                        onToggleStatus={toggleBookStatus}
                        members={members}
                        onBookClick={setSelectedBookDetails}
                      />
                    ) : bookSubView === 'add' ? (
                      <AddBookForm
                        onAddBook={(newBook) => {
                          setBooks(prev => [newBook, ...prev]);
                          setBookSubView('view');
                        }}
                        onCancel={() => setBookSubView('view')}
                      />
                    ) : (
                      <DeleteBooksForm
                        books={books}
                        onDeleteBooks={(ids) => {
                          setBooks(prev => prev.filter(b => !ids.includes(b.id)));
                          setBookSubView('view');
                        }}
                        onCancel={() => setBookSubView('view')}
                      />
                    )}
                  </>
                )}

                {activeTab === 'members' && (
                  <>
                    <div className="subnav-wrapper">
                      <div className="subnav-tabs">
                        {['View Members', 'Add Member'].map(option => {
                          const val = option.split(' ')[0].toLowerCase();
                          return (
                            <button
                              key={val}
                              onClick={() => setMemberSubView(val)}
                              className={`subnav-tab ${memberSubView === val ? 'active' : ''}`}
                            >
                              {option}
                            </button>
                          )
                        })}
                      </div>

                      {memberSubView === 'view' && (
                        <div className="toolbar">
                          <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={memberSearchQuery}
                            onChange={e => setMemberSearchQuery(e.target.value)}
                            className="toolbar-search"
                          />
                          <div className="toolbar-filter">
                            <span className="toolbar-filter-label">Total Members:</span>
                            <span className="toolbar-member-count">{filteredMembers.length}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {memberSubView === 'view' ? (
                      <MembersGrid members={filteredMembers} onSelect={setSelectedMember} />
                    ) : memberSubView === 'add' ? (
                      <AddMemberForm
                        onAddMember={(newMem) => {
                          setMembers(prev => [newMem, ...prev]);
                          setMemberSubView('view');
                        }}
                        onCancel={() => setMemberSubView('view')}
                      />
                    ) : null}
                  </>
                )}

                {activeTab === 'fines' && (
                  <FinesView members={members} books={books} />
                )}
              </main>
            )}

            {/* Book Details Modal */}
            {selectedBookDetails && (
              <div className="overlay">
                <div
                  className="book-detail-card"
                  style={{ borderTop: `6px solid ${selectedBookDetails.accentColor}` }}
                >
                  <button onClick={() => setSelectedBookDetails(null)} className="card-close-btn">×</button>
                  <div className="book-detail-meta">
                    <span
                      className="book-detail-genre-tag"
                      style={{ backgroundColor: selectedBookDetails.tagBg, color: selectedBookDetails.tagColor }}
                    >
                      {selectedBookDetails.genre}
                    </span>
                    <h2 className="book-detail-title">{selectedBookDetails.title}</h2>
                    <p className="book-detail-author">by {selectedBookDetails.author}</p>
                  </div>
                  <p className="book-detail-description">{selectedBookDetails.description}</p>
                  <div className="book-stats-grid">
                    <div className="book-stat-box book-stat-box--neutral">
                      <span className="book-stat-value">{selectedBookDetails.totalCopies}</span>
                      <span className="book-stat-label">Total<br />Copies</span>
                    </div>
                    <div className="book-stat-box book-stat-box--rose">
                      <span className="book-stat-value book-stat-value--rose">{selectedBookDetails.rentedCopies}</span>
                      <span className="book-stat-label book-stat-label--rose">Copies<br />Rented</span>
                    </div>
                    <div className="book-stat-box book-stat-box--green">
                      <span className="book-stat-value book-stat-value--green">{selectedBookDetails.totalCopies - selectedBookDetails.rentedCopies}</span>
                      <span className="book-stat-label book-stat-label--green">Copies<br />Available</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Admin Panel Modal */}
            {isAdminPanelOpen && (
              <div className="overlay">
                <div className="admin-card">
                  <div className="admin-card-header">
                    <h2 className="admin-card-title">Admin Details</h2>
                    <button onClick={() => setIsAdminPanelOpen(false)} className="admin-close-btn" title="Close">×</button>
                  </div>
                  <div className="admin-info-block">
                    <div className="admin-info-row">
                      <strong className="admin-info-key">Name</strong>
                      <span className="admin-info-value admin-info-value--lg">Aria Winters</span>
                    </div>
                    <div className="admin-info-row">
                      <strong className="admin-info-key">Role</strong>
                      <span>Head Librarian</span>
                    </div>
                    <div className="admin-info-row">
                      <strong className="admin-info-key">Email</strong>
                      <span>aria@libra-admin.local</span>
                    </div>
                    <div className="admin-info-row">
                      <strong className="admin-info-key">Status</strong>
                      <span className="admin-status">
                        <div className="admin-status-dot" />
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {selectedMember && (
              <MemberPanel
                member={selectedMember}
                books={books}
                onClose={() => setSelectedMember(null)}
                onUpdateMember={(updatedMem) => {
                  setMembers(prev => prev.map(m => m.id === updatedMem.id ? updatedMem : m));
                  setSelectedMember(updatedMem);
                }}
                onIssueBook={(bookId) => {
                  setBooks(prev => prev.map(b => b.id === bookId ? { ...b, status: 'rented', rentedCopies: b.rentedCopies + 1 } : b));
                  const dueDate = new Date();
                  dueDate.setDate(dueDate.getDate() + 14);
                  const newRental = { bookId, dueDate: dueDate.toLocaleDateString() };
                  const updatedMem = { ...selectedMember, activeRentals: [newRental, ...selectedMember.activeRentals] };
                  setMembers(prev => prev.map(m => m.id === updatedMem.id ? updatedMem : m));
                  setSelectedMember(updatedMem);
                }}
              />
            )}
          </div>
        </>
      )}
    </>
  )
}

function MembersGrid({ members, onSelect }) {
  return (
    <div className="members-grid">
      {members.map((m, i) => (
        <div
          key={m.id}
          onClick={() => onSelect(m)}
          className="member-card fade-up"
          style={{
            backgroundColor: m.cardBg,
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            animationDelay: `${i * 80}ms`,
          }}
        >
          <div className="member-card-top">
            <div
              className="member-avatar"
              style={{ backgroundColor: m.avatarBg, color: m.avatarColor }}
            >
              {m.name.charAt(0)}
            </div>
            <div>
              <h3 className="member-name">{m.name}</h3>
              <p className="member-email">{m.email}</p>
            </div>
          </div>
          <div className="member-card-stats">
            <div className="member-stat">
              <p className="member-stat-value">{m.activeRentals.length}</p>
              <p className="member-stat-label">Active</p>
            </div>
            <div className="member-stat-divider" />
            <div className="member-stat">
              <p className="member-stat-value">{m.history.length}</p>
              <p className="member-stat-label">History</p>
            </div>
            <div className="member-stat-divider" />
            <div className="member-stat">
              <p className="member-stat-value">{m.remarks.length}</p>
              <p className="member-stat-label">Remarks</p>
            </div>
          </div>
          <div className="member-card-footer">
            <span className="member-since">Member since {m.memberSince}</span>
            <span className="member-view-link">View Profile →</span>
          </div>
        </div>
      ))}
    </div>
  )
}
