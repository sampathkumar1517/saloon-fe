import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  isLoggedIn: boolean;
  onLogout: () => void;
};

const Header: React.FC<Props> = ({ isLoggedIn, onLogout }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <header style={{
      backgroundColor: 'white',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      padding: '15px 20px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#313638'
        }}>
          <div style={{
            background: 'linear-gradient(135deg, #E1BE04, #FFD700)',
            color: 'white',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            SK
          </div>
          <span>Men's Saloon</span>
        </div>

        <nav style={{
          display: 'flex',
          gap: '30px',
          alignItems: 'center'
        }}>
          <Link to="/" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
          <Link to="/about" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>About</Link>
          <Link to="/services" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>Services</Link>
          <Link to="/locations" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>Locations</Link>
          <Link to="/contact" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>Contact</Link>
          {isLoggedIn ? (
            <>
              <Link to="/profile" style={{ color: '#313638', textDecoration: 'none', fontWeight: '500' }}>Profile</Link>
              <button
                onClick={onLogout}
                style={{
                  background: '#313638',
                  color: '#E1BE04',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: '600'
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{
                background: '#E1BE04',
                color: '#313638',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '6px',
                textDecoration: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-block'
              }}
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
