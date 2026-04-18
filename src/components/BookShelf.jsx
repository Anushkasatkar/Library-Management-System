import { ArrowLeftRight } from 'lucide-react'
import './BookShelf.css'

export default function BookShelf({ books, onToggleStatus, members, onBookClick }) {
  if (books.length === 0) {
    return (
      <div className="books-empty-state">
        <div className="empty-icon">📚</div>
        <h3 className="empty-title">No books found</h3>
        <p className="empty-subtitle">Try a different search term</p>
      </div>
    )
  }

  return (
    <div className="masonry-grid">
      {books.map((book, index) => (
        <div key={book.id} className="masonry-item fade-up" style={{ animationDelay: `${index * 60}ms` }}>
          <BookCard book={book} onToggle={() => onToggleStatus(book.id)} members={members} onBookClick={onBookClick} />
        </div>
      ))}
    </div>
  )
}

function BookCard({ book, onToggle, members, onBookClick }) {
  return (
    <div
      onClick={() => onBookClick && onBookClick(book)}
      className="book-card-container"
      style={{
        boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      }}
    >
      {/* Book Cover Image */}
      <div className="book-cover-wrapper">
        {book.coverUrl ? (
          <img 
            src={book.coverUrl} 
            alt={book.title}
            className="book-cover-img"
          />
        ) : (
          <div 
            className="book-cover-placeholder"
            style={{ 
              background: `linear-gradient(135deg, ${book.cardBg}, ${book.tagBg})`,
              color: book.tagColor
            }}
          >
            <span className="placeholder-text">{book.title}</span>
          </div>
        )}
        {/* Subtle inner shadow / border */}
        <div className="inner-ring" />
      </div>

      <div className="book-card-content">
        {/* Genre tag */}
        <span
          className="book-genre-tag"
          style={{ backgroundColor: book.tagBg, color: book.tagColor }}
        >
          {book.genre}
        </span>

        {/* Title */}
        <h3 className="book-title-small">
          {book.title}
        </h3>
      </div>
    </div>
  )
}
