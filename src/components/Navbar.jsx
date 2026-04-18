import { useState, useRef, useEffect } from 'react'
import { LogOut, Settings, User } from 'lucide-react'
import './Navbar.css'

export default function Navbar({ activeTab, setActiveTab, onAdminClick, onLogout, currentUser }) {
  const navItems = ['books', 'members', 'fines'];
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo-section">
          <div className="navbar-logo-box">
            <div className="logo-pixel" />
            <div className="logo-pixel" />
            <div className="logo-pixel" />
            <div className="logo-pixel round" />
          </div>
          <span className="navbar-brand-name">
            Libra
          </span>
        </div>

        {/* Right Section Group (Tabs + Button) */}
        <div className="navbar-right-section">
          {/* Center Tabs */}
          <nav className="navbar-nav">
            {navItems.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`navbar-nav-item ${activeTab === tab ? 'active' : 'inactive'}`}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Admin Dropdown */}
          <div className="navbar-dropdown-wrapper" ref={menuRef}>
            <button
              onClick={() => setMenuOpen(prev => !prev)}
              className="navbar-admin-btn"
            >
              Admin
              <span className={`admin-arrow ${menuOpen ? 'rotated' : ''}`}>▾</span>
            </button>

            {menuOpen && (
              <div className="navbar-dropdown">
                {/* User info header */}
                <div className="navbar-dropdown-header">
                  <div className="dropdown-user-info">
                    <div className="user-avatar-placeholder">
                      <User size={14} style={{ color: '#8B735F' }} />
                    </div>
                    <div className="dropdown-user-text">
                      <p className="user-name">{currentUser?.name || 'Admin'}</p>
                      <p className="user-role">Administrator</p>
                    </div>
                  </div>
                </div>

                {/* Admin Settings option */}
                <button
                  onClick={() => { onAdminClick(); setMenuOpen(false); }}
                  className="dropdown-item settings"
                >
                  <Settings size={13} style={{ color: '#C1A28A' }} />
                  Admin Details
                </button>

                {/* Divider */}
                <div className="dropdown-divider" />

                {/* Logout */}
                <button
                  onClick={() => { onLogout?.(); setMenuOpen(false); }}
                  className="dropdown-item logout"
                >
                  <LogOut size={13} />
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
