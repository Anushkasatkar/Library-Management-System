import { useState, useRef } from 'react'
import { X, Book, Clock, MessageSquare, Send } from 'lucide-react'
import './MemberPanel.css'

export default function MemberPanel({ member, books, onClose, onUpdateMember, onIssueBook }) {
  const [remarks, setRemarks] = useState(member.remarks || [])
  const [remarkInput, setRemarkInput] = useState('')
  const [activeSection, setActiveSection] = useState('rentals')

  // Edit Profile States
  const [isEditingInfo, setIsEditingInfo] = useState(false)
  const [editName, setEditName] = useState(member.name)
  const [editEmail, setEditEmail] = useState(member.email)

  // Issue Book State
  const [isIssuingBook, setIsIssuingBook] = useState(false)
  const [issueSearchQuery, setIssueSearchQuery] = useState('')
  const [selectedBookToIssue, setSelectedBookToIssue] = useState('')

  const remarksEndRef = useRef(null)

  const handleAddRemark = () => {
    if (!remarkInput.trim()) return
    const newRemark = {
      id: Date.now(),
      text: remarkInput.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      author: 'Admin',
    }
    setRemarks(prev => [newRemark, ...prev])
    setRemarkInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddRemark()
    }
  }

  const rentalDetails = member.activeRentals.map(rental => ({
    ...rental,
    book: books.find(b => b.id === rental.bookId),
  }))

  const sections = [
    { key: 'rentals', label: 'Active Rentals', icon: Book, count: member.activeRentals.length },
    { key: 'history', label: 'History', icon: Clock, count: member.history.length },
    { key: 'remarks', label: 'Remarks', icon: MessageSquare, count: remarks.length },
  ]

  const handleSaveProfile = () => {
    if (editName.trim() && editEmail.trim()) {
      onUpdateMember({ ...member, name: editName, email: editEmail })
    }
    setIsEditingInfo(false)
  }

  const handleIssueBookSubmit = () => {
    if (selectedBookToIssue) {
      onIssueBook(selectedBookToIssue)
      setIsIssuingBook(false)
      setSelectedBookToIssue('')
      setIssueSearchQuery('')
    }
  }

  const calculateFine = (dueDateStr) => {
    const due = new Date(dueDateStr)
    const today = new Date()
    if (today > due) {
      const diffTime = Math.abs(today - due)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays * 2
    }
    return 0
  }

  return (
    <>
      {/* Backdrop */}
      <div className="panel-backdrop" onClick={onClose} />

      {/* Side Panel */}
      <div className="side-panel slide-in">
        {/* Header */}
        <div
          className="panel-header"
          style={{ background: `linear-gradient(135deg, ${member.cardBg}, #fff)` }}
        >
          <div className="panel-header-top">
            <div className="member-info-group">
              <div
                className="member-avatar-large"
                style={{ backgroundColor: member.avatarBg, color: member.avatarColor }}
              >
                {member.name.charAt(0)}
              </div>
              <div className="member-details-box">
                {isEditingInfo ? (
                  <div className="edit-profile-form">
                    <input
                      type="text"
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      className="edit-input edit-input--name"
                    />
                    <input
                      type="email"
                      value={editEmail}
                      onChange={e => setEditEmail(e.target.value)}
                      className="edit-input edit-input--email"
                    />
                    <button onClick={handleSaveProfile} className="edit-save-btn">Save Changes</button>
                  </div>
                ) : (
                  <div className="member-name-wrapper" onClick={() => setIsEditingInfo(true)} title="Click to edit profile">
                    <h2 className="member-name-heading">
                      {member.name}
                      <span className="edit-badge">Edit</span>
                    </h2>
                    <p className="member-email-text">{member.email}</p>
                    <p className="member-since-text">Member since {member.memberSince}</p>
                  </div>
                )}
              </div>
            </div>
            <button onClick={onClose} className="close-panel-btn">
              <X size={16} style={{ color: '#64748b' }} />
            </button>
          </div>

          {/* Stats row */}
          <div className="panel-stats-grid">
            {[
              { label: 'Active', value: member.activeRentals.length, color: '#a78bfa' },
              { label: 'Returned', value: member.history.length, color: '#6ee7b7' },
              { label: 'Remarks', value: remarks.length, color: '#fda4af' },
            ].map(stat => (
              <div key={stat.label} className="stat-card">
                <p className="stat-value" style={{ color: stat.color }}>{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section tabs */}
        <div className="panel-tabs">
          {sections.map(s => (
            <button
              key={s.key}
              onClick={() => setActiveSection(s.key)}
              className={`tab-item ${activeSection === s.key ? 'active' : ''}`}
            >
              <s.icon size={13} />
              {s.label}
              {s.count > 0 && (
                <span className={`tab-count ${activeSection === s.key ? 'active' : 'inactive'}`}>
                  {s.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Scrollable content */}
        <div className="panel-content">
          {/* ACTIVE RENTALS */}
          {activeSection === 'rentals' && (
            <div className="section-stack">
              <div className="checkout-header">
                <span className="header-label-pill">Checkout</span>
                <button
                  onClick={() => setIsIssuingBook(!isIssuingBook)}
                  className="action-btn-small"
                >
                  {isIssuingBook ? 'Cancel' : 'Issue Book'}
                </button>
              </div>

              {isIssuingBook && (
                <div className="issue-book-form scale-in">
                  <label className="issue-form-label">Search Available Books</label>
                  <input
                    type="text"
                    placeholder="Search by title or author..."
                    value={issueSearchQuery}
                    onChange={e => setIssueSearchQuery(e.target.value)}
                    className="issue-search-input"
                  />
                  <div className="book-select-list">
                    {books.filter(b =>
                      (b.totalCopies - b.rentedCopies) > 0 &&
                      (b.title.toLowerCase().includes(issueSearchQuery.toLowerCase()) || b.author.toLowerCase().includes(issueSearchQuery.toLowerCase()))
                    ).map(b => (
                      <div
                        key={b.id}
                        onClick={() => setSelectedBookToIssue(b.id)}
                        className={`book-option ${selectedBookToIssue === b.id ? 'selected' : ''}`}
                      >
                        <div className="book-option-info">
                          <span className={`book-option-title ${selectedBookToIssue === b.id ? 'selected' : ''}`}>{b.title}</span>
                          <span className="book-option-author">{b.author}</span>
                        </div>
                        <span className={`book-option-count ${selectedBookToIssue === b.id ? 'selected' : ''}`}>
                          {b.totalCopies - b.rentedCopies} left
                        </span>
                      </div>
                    ))}
                    {books.filter(b =>
                      (b.totalCopies - b.rentedCopies) > 0 &&
                      (b.title.toLowerCase().includes(issueSearchQuery.toLowerCase()) || b.author.toLowerCase().includes(issueSearchQuery.toLowerCase()))
                    ).length === 0 && (
                      <div className="no-books-msg">No matching books available.</div>
                    )}
                  </div>
                  <button
                    disabled={!selectedBookToIssue}
                    onClick={handleIssueBookSubmit}
                    className="assign-btn"
                  >
                    Assign to Member
                  </button>
                </div>
              )}

              {rentalDetails.length === 0 ? (
                <EmptyState icon="📖" text="No active rentals" />
              ) : (
                rentalDetails.map(rental => {
                  const fine = calculateFine(rental.dueDate);
                  return (
                    <div
                      key={rental.bookId}
                      className="rental-card"
                      style={{ backgroundColor: rental.book?.cardBg || '#F8F6FF' }}
                    >
                      {rental.book?.coverUrl ? (
                        <img src={rental.book.coverUrl} className="rental-cover-thumb" alt="" />
                      ) : (
                        <div
                          className="rental-cover-placeholder"
                          style={{ background: `linear-gradient(155deg, ${rental.book?.accentColor || '#c4b5fd'}, white)` }}
                        />
                      )}
                      <div className="rental-info">
                        <p className="rental-title">{rental.book?.title || 'Unknown'}</p>
                        <p className="rental-author">{rental.book?.author}</p>
                        <div className="rental-due-row">
                          <Clock size={11} style={{ color: fine > 0 ? '#f43f5e' : '#10b981' }} />
                          <span className={`rental-due ${fine > 0 ? 'overdue' : 'ontime'}`}>Due {rental.dueDate}</span>
                        </div>
                      </div>
                      {fine > 0 && (
                        <div className="fee-badge">
                          <span className="fee-label">Late Fee</span>
                          <span className="fee-amount">₹{fine}</span>
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          )}

          {/* HISTORY TIMELINE */}
          {activeSection === 'history' && (
            <div className="history-timeline">
              <div className="timeline-line" />
              <div className="section-stack">
                {member.history.length === 0 ? (
                  <EmptyState icon="🕰️" text="No rental history yet" />
                ) : (
                  member.history.map((item, i) => (
                    <div key={i} className="history-item">
                      <div className="history-dot">
                        <Book size={12} style={{ color: '#a78bfa' }} />
                      </div>
                      <div className="history-card">
                        <p className="history-title">{item.title}</p>
                        <p className="history-dates">
                          Borrowed {item.borrowedDate} · Returned {item.returnedDate}
                        </p>
                        <div className="history-status">
                          <div className="history-status-dot" />
                          <span className="history-status-text">Returned on time</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* REMARKS */}
          {activeSection === 'remarks' && (
            <div className="section-stack">
              {remarks.length === 0 ? (
                <EmptyState icon="📝" text="No remarks yet" />
              ) : (
                remarks.map(remark => (
                  <div key={remark.id} className="remark-card fade-up">
                    <div className="remark-card-header">
                      <div className="remark-author-row">
                        <div className="remark-avatar">
                          <span className="remark-avatar-letter">A</span>
                        </div>
                        <span className="remark-author-name">{remark.author}</span>
                      </div>
                      <span className="remark-date">{remark.date}</span>
                    </div>
                    <p className="remark-text">{remark.text}</p>
                    {remark.time && <p className="remark-time">{remark.time}</p>}
                  </div>
                ))
              )}
              <div ref={remarksEndRef} />
            </div>
          )}
        </div>

        {/* Remark input */}
        {activeSection === 'remarks' && (
          <div className="remark-input-container">
            <p className="remark-input-label">Member Remarks</p>
            <div className="remark-input-row">
              <textarea
                value={remarkInput}
                onChange={e => setRemarkInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add an internal note about this member…"
                rows={2}
                className="remark-textarea"
              />
              <button
                onClick={handleAddRemark}
                disabled={!remarkInput.trim()}
                className="send-remark-btn"
              >
                <Send size={15} style={{ color: 'white' }} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

function EmptyState({ icon, text }) {
  return (
    <div className="empty-state">
      <span className="empty-state-icon">{icon}</span>
      <p className="empty-state-text">{text}</p>
    </div>
  )
}
