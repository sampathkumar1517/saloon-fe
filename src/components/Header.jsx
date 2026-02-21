import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [open, setOpen] = React.useState(false)
  return (
    <header className="header" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000 }}>
      <div className="header-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', background: '#111', color: '#fff' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', cursor: 'pointer' }}>
          <div className="logo-icon" style={{ width: 48, height: 48, borderRadius: 24, background: '#E1BE04', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#111', fontWeight: 800 }}>SK</div>
          <div style={{ fontWeight: 800 }}>Men's Saloon</div>
        </div>

        <nav className={`nav ${open ? 'open' : ''}`} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/booking">Booking</Link>
        </nav>

        <button onClick={() => setOpen(!open)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '0.5rem 1rem', borderRadius: 8 }}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

export default Header
