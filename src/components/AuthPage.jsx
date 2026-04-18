import { useState } from 'react'
import './AuthPage.css'

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login') // 'login' | 'signup'

  // Login state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Signup state
  const [signupName, setSignupName] = useState('')
  const [signupEmail, setSignupEmail] = useState('')
  const [signupPassword, setSignupPassword] = useState('')
  const [signupConfirm, setSignupConfirm] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    onAuth({ name: loginEmail.split('@')[0] || 'Admin' })
  }

  const handleSignup = (e) => {
    e.preventDefault()
    onAuth({ name: signupName || 'New User' })
  }

  return (
    <div className="auth-page">
      {/* Mesh gradient background */}
      <div className="mesh-bg">
        <div className="mesh-blob" />
        <div className="mesh-blob" />
        <div className="mesh-blob" />
        <div className="mesh-blob" />
        <div className="mesh-blob" />
      </div>

      {/* Top-left Libra branding */}
      <div className="auth-branding">
        <div className="auth-logo-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#8B735F" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="4" height="18" rx="1" />
            <rect x="10" y="3" width="4" height="18" rx="1" />
            <rect x="18" y="3" width="4" height="18" rx="1" />
          </svg>
        </div>
        <span className="auth-logo-text">Libra</span>
      </div>

      {/* ── Left panel: Welcome copy ── */}
      <div className="auth-welcome-panel">
        <div className="auth-welcome-inner">
          <h1 className="auth-welcome-title">
            Welcome.
          </h1>
          <p className="auth-welcome-subtitle">
            A smart system for seamless<br />library orchestration.
          </p>
        </div>
      </div>

      {/* ── Right panel: 1/3 split layout ── */}
      <div className="auth-form-panel">

        {/* Tab switcher */}
        <div className="auth-tab-switcher">
          {['login', 'signup'].map(tab => (
            <button
              key={tab}
              onClick={() => setMode(tab)}
              className={`auth-tab-btn ${mode === tab ? 'active' : ''}`}
            >
              {tab === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-form-group">
              <label className="auth-label">Email</label>
              <input
                type="email"
                required
                placeholder="admin@library.com"
                value={loginEmail}
                onChange={e => setLoginEmail(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-form-group">
              <div className="auth-label-row">
                <label className="auth-label">Password</label>
                <span className="auth-forgot-link">Forgot?</span>
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginPassword}
                onChange={e => setLoginPassword(e.target.value)}
                className="auth-input"
              />
            </div>
            <button
              type="submit"
              className="auth-submit-btn"
              style={{ background: 'linear-gradient(135deg, #C1A28A, #b18460ff)' }}
            >
              Sign In
            </button>
            <p className="auth-footer-text">
              Don't have an account?{' '}
              <span onClick={() => setMode('signup')} className="auth-link">Sign up</span>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="auth-form">
            <div className="auth-form-group">
              <label className="auth-label">Full Name</label>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={signupName}
                onChange={e => setSignupName(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-form-group">
              <label className="auth-label">Email</label>
              <input
                type="email"
                required
                placeholder="you@library.com"
                value={signupEmail}
                onChange={e => setSignupEmail(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-form-group">
              <label className="auth-label">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={signupPassword}
                onChange={e => setSignupPassword(e.target.value)}
                className="auth-input"
              />
            </div>
            <div className="auth-form-group">
              <label className="auth-label">Confirm Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={signupConfirm}
                onChange={e => setSignupConfirm(e.target.value)}
                className="auth-input"
              />
            </div>
            <button
              type="submit"
              className="auth-submit-btn"
              style={{ background: 'linear-gradient(135deg, #C1A28A, #8B735F)' }}
            >
              Sign Up
            </button>
            <p className="auth-footer-text">
              Already have an account?{' '}
              <span onClick={() => setMode('login')} className="auth-link">Sign in</span>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
