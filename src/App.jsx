import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';
import { salons as salonsData } from './data/salons';

// Global styles with animations
const animationStyles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slideInLeft {
    from {
      opacity: 0;
      transform: translateX(-30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
  }

  .fade-in {
    animation: fadeIn 0.6s ease-out;
  }

  .slide-in-left {
    animation: slideInLeft 0.6s ease-out;
  }

  .slide-in-right {
    animation: slideInRight 0.6s ease-out;
  }
  
  @media (max-width: 768px) {
    .responsive-grid {
      grid-template-columns: 1fr !important;
    }
    .responsive-flex {
      flex-direction: column !important;
    }
  }
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.textContent = animationStyles;
  document.head.appendChild(styleTag);
}

// Header Component
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const linkStyle = {
    color: '#313638',
    textDecoration: 'none',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    padding: '8px 0'
  };

  const linkHoverStyle = {
    color: '#E1BE04'
  };

  return (
    <header style={{
      backgroundColor: 'white',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      padding: '15px 20px',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: 'clamp(20px, 5vw, 24px)', fontWeight: 'bold', color: '#313638', textDecoration: 'none' }}>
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
          <span style={{ display: 'none' }}>Men's Saloon</span>
        </Link>

        {/* Desktop Nav */}
        <nav style={{ 
          display: 'flex', 
          gap: '20px', 
          alignItems: 'center',
          '@media (max-width: 768px)': { display: 'none' }
        }}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/locations">Locations</NavLink>
          <NavLink to="/reviews">Reviews</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/profile">Profile</NavLink>
          <Link to="/login" style={{
            background: '#E1BE04',
            color: '#313638',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'background 0.3s ease',
            fontSize: '14px'
          }}>
            Login
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            '@media (max-width: 768px)': { display: 'block' },
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            padding: '10px'
          }}
          className="mobile-menu-btn"
        >
          ☰
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <nav style={{
          display: 'none',
          '@media (max-width: 768px)': { display: 'flex' },
          flexDirection: 'column',
          gap: '10px',
          marginTop: '15px',
          paddingTop: '15px',
          borderTop: '1px solid #eee'
        }}>
          <Link to="/" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/about" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>About</Link>
          <Link to="/services" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Services</Link>
          <Link to="/locations" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Locations</Link>
          <Link to="/reviews" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Reviews</Link>
          <Link to="/contact" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          <Link to="/profile" style={linkStyle} onClick={() => setMobileMenuOpen(false)}>Profile</Link>
          <Link to="/login" style={{...linkStyle, background: '#E1BE04', padding: '10px', borderRadius: '6px', textAlign: 'center'}} onClick={() => setMobileMenuOpen(false)}>Login</Link>
        </nav>
      )}
    </header>
  );
}

function NavLink({ to, children }) {
  const [hover, setHover] = useState(false);
  return (
    <Link 
      to={to}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        color: hover ? '#E1BE04' : '#313638',
        textDecoration: 'none',
        fontWeight: '500',
        transition: 'color 0.3s ease',
        fontSize: 'clamp(14px, 2vw, 16px)'
      }}
    >
      {children}
    </Link>
  );
}

// Footer Component
function Footer() {
  return (
    <footer style={{
      backgroundColor: '#313638',
      color: '#FAF9F6',
      padding: 'clamp(20px, 5vw, 40px)',
      textAlign: 'center',
      marginTop: '40px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h3 style={{ marginBottom: '15px', fontSize: 'clamp(18px, 4vw, 22px)' }}>SK Men's Saloon</h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div>
            <p style={{ margin: '0', fontSize: 'clamp(12px, 2vw, 14px)' }}>📍 Kanchipuram, Tamil Nadu</p>
          </div>
          <div>
            <p style={{ margin: '0', fontSize: 'clamp(12px, 2vw, 14px)' }}>📞 +91 98765 43210</p>
          </div>
          <div>
            <p style={{ margin: '0', fontSize: 'clamp(12px, 2vw, 14px)' }}>✉️ sk.saloon@example.com</p>
          </div>
        </div>
        <p style={{ margin: '20px 0 0 0', fontSize: 'clamp(11px, 1.5vw, 12px)', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '20px' }}>
          © 2024 SK Men's Saloon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// Home Page
function HomePage() {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(36px, 8vw, 48px)', color: '#313638', marginBottom: 'clamp(15px, 3vw, 20px)' }}>SK Men's Saloon</h1>
      <p style={{ fontSize: 'clamp(16px, 3vw, 18px)', color: '#666', marginBottom: 'clamp(30px, 5vw, 40px)' }}>Welcome to our saloon booking app</p>

      <h2 style={{ fontSize: 'clamp(28px, 5vw, 32px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>Available Salons</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'clamp(15px, 3vw, 20px)' }} className="responsive-grid">
        {salonsData && salonsData.map((salon) => (
          <div
            key={salon.id}
            onMouseEnter={() => setHoveredCard(salon.id)}
            onMouseLeave={() => setHoveredCard(null)}
            style={{
              border: '1px solid #ddd',
              borderRadius: '12px',
              overflow: 'hidden',
              backgroundColor: 'white',
              boxShadow: hoveredCard === salon.id ? '0 8px 20px rgba(0,0,0,0.15)' : '0 2px 8px rgba(0,0,0,0.1)',
              padding: 'clamp(12px, 2vw, 15px)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              transform: hoveredCard === salon.id ? 'translateY(-5px)' : 'translateY(0)'
            }} className="fade-in"
          >
            <img
              src={salon.image}
              alt={salon.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px', marginBottom: 'clamp(12px, 2vw, 15px)' }}
            />
            <h3 style={{ margin: '0 0 10px 0', fontSize: 'clamp(16px, 3vw, 18px)', color: '#313638' }}>{salon.name}</h3>
            <p style={{ margin: '5px 0', fontSize: 'clamp(13px, 2vw, 14px)', color: '#666' }}>⭐ {salon.rating} ({salon.reviews} reviews)</p>
            <p style={{ margin: '5px 0', fontSize: 'clamp(13px, 2vw, 14px)', color: '#666' }}>📍 {salon.location.address}</p>
            <p style={{ margin: '5px 0', fontSize: 'clamp(13px, 2vw, 14px)', color: '#E1BE04', fontWeight: 'bold' }}>{salon.experience}</p>
            <Link to={`/salon/${salon.id}`} style={{
              display: 'inline-block',
              marginTop: '12px',
              background: '#E1BE04',
              color: '#313638',
              padding: '8px 16px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'background 0.3s ease',
              fontSize: 'clamp(12px, 2vw, 14px)'
            }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}

// Salon Details Page
function SalonDetailsPage() {
  const navigate = useNavigate();
  const [bookingStep, setBookingStep] = useState(1);

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <button onClick={() => navigate(-1)} style={{
        background: '#E1BE04',
        color: '#313638',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '6px',
        cursor: 'pointer',
        marginBottom: '20px',
        fontWeight: '600',
        fontSize: 'clamp(14px, 2vw, 16px)'
      }}>
        ← Back
      </button>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(20px, 5vw, 40px)',
        marginBottom: '40px'
      }} className="responsive-grid">
        <div className="fade-in">
          <img src={salonsData[0].image} alt={salonsData[0].name} style={{ width: '100%', borderRadius: '12px', height: '300px', objectFit: 'cover' }} />
        </div>
        <div className="slide-in-right">
          <h1 style={{ fontSize: 'clamp(28px, 5vw, 36px)', color: '#313638', marginBottom: '15px' }}>{salonsData[0].name}</h1>
          <p style={{ fontSize: 'clamp(14px, 2.5vw, 16px)', color: '#666', marginBottom: '20px' }}>⭐ {salonsData[0].rating} ({salonsData[0].reviews} reviews)</p>
          <p style={{ fontSize: 'clamp(14px, 2.5vw, 16px)', color: '#666', marginBottom: '20px' }}>{salonsData[0].location.address}</p>
          <p style={{ fontSize: 'clamp(14px, 2.5vw, 16px)', color: '#E1BE04', fontWeight: 'bold', marginBottom: '20px' }}>{salonsData[0].experience}</p>
          <h3 style={{ color: '#313638', marginBottom: '10px' }}>Services Offered:</h3>
          <ul style={{ color: '#666', marginBottom: '20px' }}>
            {salonsData[0].services.map((service, idx) => <li key={idx}>{service}</li>)}
          </ul>
          <Link to="/booking" style={{
            display: 'inline-block',
            background: '#E1BE04',
            color: '#313638',
            padding: '12px 30px',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: '600',
            transition: 'background 0.3s ease',
            fontSize: 'clamp(14px, 2vw, 16px)'
          }}>
            Book Now
          </Link>
        </div>
      </div>
    </main>
  );
}

// Services Page
function ServicesPage() {
  const [expandedService, setExpandedService] = useState(null);

  const services = [
    { name: 'Haircut', price: '₹150', description: 'Professional haircut with modern styles' },
    { name: 'Shaving', price: '₹80', description: 'Clean and smooth shaving service' },
    { name: 'Hair Coloring', price: '₹300', description: 'Premium hair coloring with quality products' },
    { name: 'Beard Grooming', price: '₹100', description: 'Expert beard shaping and grooming' },
    { name: 'Head Massage', price: '₹150', description: 'Relaxing head and neck massage' },
    { name: 'Facial', price: '₹200', description: 'Complete facial treatment' },
    { name: 'Hair Spa', price: '₹250', description: 'Deep conditioning hair spa treatment' },
    { name: 'Threading', price: '₹50', description: 'Precise eyebrow and facial threading' }
  ];

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>Our Services</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 'clamp(15px, 3vw, 20px)'
      }} className="responsive-grid">
        {services.map((service, idx) => (
          <div
            key={idx}
            onClick={() => setExpandedService(expandedService === idx ? null : idx)}
            style={{
              background: 'white',
              padding: 'clamp(15px, 3vw, 20px)',
              borderRadius: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease',
              transform: expandedService === idx ? 'scale(1.02)' : 'scale(1)',
              borderLeft: expandedService === idx ? '4px solid #E1BE04' : '4px solid transparent'
            }} className="fade-in"
          >
            <h3 style={{ color: '#313638', marginBottom: '10px', fontSize: 'clamp(16px, 3vw, 18px)' }}>{service.name}</h3>
            <p style={{ color: '#E1BE04', fontWeight: 'bold', marginBottom: '10px', fontSize: 'clamp(14px, 2vw, 16px)' }}>{service.price}</p>
            {expandedService === idx && (
              <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)', lineHeight: '1.6' }}>{service.description}</p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

// Locations Page
function LocationsPage() {
  const locations = [
    { name: 'Main Branch', address: 'Kanchipuram, Tamil Nadu', phone: '+91 98765 43210', hours: '9:00 AM - 8:00 PM' },
    { name: 'Downtown Location', address: 'Kanchipuram City Center', phone: '+91 98765 12345', hours: '10:00 AM - 9:00 PM' },
    { name: 'Airport Branch', address: 'Near Airport, Kanchipuram', phone: '+91 98765 67890', hours: '8:00 AM - 10:00 PM' }
  ];

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>Our Locations</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 'clamp(20px, 3vw, 30px)'
      }} className="responsive-grid">
        {locations.map((location, idx) => (
          <div
            key={idx}
            style={{
              background: 'white',
              padding: 'clamp(20px, 3vw, 30px)',
              borderRadius: '12px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
              borderTop: '4px solid #E1BE04',
              transition: 'transform 0.3s ease'
            }} className="fade-in"
          >
            <h3 style={{ color: '#313638', marginBottom: '15px', fontSize: 'clamp(18px, 3vw, 20px)' }}>{location.name}</h3>
            <p style={{ color: '#666', marginBottom: '10px', fontSize: 'clamp(13px, 2vw, 14px)' }}>📍 {location.address}</p>
            <p style={{ color: '#666', marginBottom: '10px', fontSize: 'clamp(13px, 2vw, 14px)' }}>📞 {location.phone}</p>
            <p style={{ color: '#E1BE04', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>⏰ {location.hours}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

// About Page
function AboutPage() {
  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>About SK Men's Saloon</h1>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(20px, 5vw, 40px)'
      }} className="responsive-grid">
        <div className="slide-in-left">
          <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: 'clamp(22px, 4vw, 28px)', color: '#313638', marginBottom: '15px' }}>About Us</h2>
            <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: '#666', lineHeight: '1.8', marginBottom: '20px' }}>
              SK Men's Saloon has been serving the community for over 30 years with excellence and professionalism. 
              We are the first online appointment saloon in Kanchipuram, providing the best grooming experience with expert stylists.
            </p>
          </div>
        </div>

        <div className="slide-in-right">
          <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
            <h2 style={{ fontSize: 'clamp(22px, 4vw, 28px)', color: '#313638', marginBottom: '15px' }}>Our Mission</h2>
            <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: '#666', lineHeight: '1.8' }}>
              To provide world-class grooming services with the latest techniques and styles using premium products that give you confidence and satisfaction.
            </p>
          </div>
        </div>
      </div>

      <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginTop: 'clamp(20px, 3vw, 40px)' }} className="fade-in">
        <h2 style={{ fontSize: 'clamp(22px, 4vw, 28px)', color: '#313638', marginBottom: '20px' }}>Why Choose Us?</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'clamp(15px, 2vw, 20px)'
        }}>
          {[
            '✓ Experienced professionals with 30+ years',
            '✓ Online appointment booking system',
            '✓ Premium quality products',
            '✓ Affordable pricing',
            '✓ Clean and hygienic environment',
            '✓ Expert stylists'
          ].map((item, idx) => (
            <p key={idx} style={{ fontSize: 'clamp(13px, 2vw, 14px)', color: '#666', margin: '0' }}>{item}</p>
          ))}
        </div>
      </div>
    </main>
  );
}

// Booking Page
function BookingPage() {
  const [bookingData, setBookingData] = useState({ service: '', date: '', time: '', name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setBookingData({ ...bookingData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setBookingData({ service: '', date: '', time: '', name: '', phone: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: 'clamp(10px, 2vw, 12px)',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: 'clamp(13px, 2vw, 14px)',
    boxSizing: 'border-box'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: '#313638',
    fontWeight: '600',
    fontSize: 'clamp(13px, 2vw, 14px)'
  };

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '600px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', color: '#313638', marginBottom: '10px', textAlign: 'center' }}>Book an Appointment</h1>
      <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: '#666', marginBottom: 'clamp(20px, 3vw, 40px)', textAlign: 'center' }}>Select your preferred service and time</p>

      {submitted && (
        <div style={{
          background: '#4caf50',
          color: 'white',
          padding: '15px',
          borderRadius: '6px',
          marginBottom: '20px',
          textAlign: 'center',
          animation: 'fadeIn 0.3s ease'
        }}>
          ✓ Booking confirmed! We'll call you soon.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>Service</label>
          <select name="service" value={bookingData.service} onChange={handleChange} required style={inputStyle}>
            <option value="">Select a service</option>
            <option value="haircut">Haircut - ₹150</option>
            <option value="shaving">Shaving - ₹80</option>
            <option value="coloring">Hair Coloring - ₹300</option>
            <option value="facial">Facial - ₹200</option>
          </select>
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>Date</label>
          <input type="date" name="date" value={bookingData.date} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>Time</label>
          <input type="time" name="time" value={bookingData.time} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>Name</label>
          <input type="text" name="name" value={bookingData.name} onChange={handleChange} required style={inputStyle} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={labelStyle}>Phone</label>
          <input type="tel" name="phone" value={bookingData.phone} onChange={handleChange} required style={inputStyle} />
        </div>
        <button type="submit" style={{
          width: '100%',
          background: '#E1BE04',
          color: '#313638',
          padding: 'clamp(12px, 2vw, 15px)',
          border: 'none',
          borderRadius: '6px',
          fontWeight: '600',
          cursor: 'pointer',
          fontSize: 'clamp(14px, 2vw, 16px)',
          transition: 'background 0.3s ease'
        }}>
          Confirm Booking
        </button>
      </form>
    </main>
  );
}

// Contact Page
function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [messageSent, setMessageSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessageSent(true);
    setTimeout(() => setMessageSent(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: 'clamp(10px, 2vw, 12px)',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: 'clamp(13px, 2vw, 14px)',
    boxSizing: 'border-box'
  };

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1200px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 40px)' }}>Contact Us</h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(20px, 3vw, 40px)'
      }} className="responsive-grid responsive-flex">
        {/* Contact Form */}
        <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} className="slide-in-left">
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', color: '#313638', marginBottom: '20px' }}>Send us a Message</h2>
          {messageSent && (
            <div style={{
              background: '#4caf50',
              color: 'white',
              padding: '15px',
              borderRadius: '6px',
              marginBottom: '20px',
              animation: 'fadeIn 0.3s ease',
              fontSize: 'clamp(13px, 2vw, 14px)'
            }}>
              ✓ Message sent successfully!
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" style={{...inputStyle, minHeight: '120px', resize: 'vertical'}} />
            </div>
            <button type="submit" style={{
              width: '100%',
              background: '#E1BE04',
              color: '#313638',
              padding: 'clamp(12px, 2vw, 15px)',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: 'clamp(14px, 2vw, 16px)'
            }}>
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} className="slide-in-right">
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', color: '#313638', marginBottom: '20px' }}>Contact Information</h2>
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ color: '#E1BE04', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 16px)' }}>📍 Address</h3>
            <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>SK Men's Saloon<br/>Kanchipuram, Tamil Nadu<br/>India - 631502</p>
          </div>
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ color: '#E1BE04', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 16px)' }}>📞 Phone</h3>
            <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>+91 98765 43210<br/>+91 98765 12345</p>
          </div>
          <div style={{ marginBottom: '25px' }}>
            <h3 style={{ color: '#E1BE04', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 16px)' }}>✉️ Email</h3>
            <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>sk.saloon@example.com<br/>support@sksaloon.com</p>
          </div>
          <div>
            <h3 style={{ color: '#E1BE04', marginBottom: '8px', fontSize: 'clamp(15px, 2vw, 16px)' }}>⏰ Working Hours</h3>
            <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>Mon - Sat: 9:00 AM - 8:00 PM<br/>Sunday: 10:00 AM - 6:00 PM</p>
          </div>
        </div>
      </div>
    </main>
  );
}

// Login Page
function LoginPage() {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setTimeout(() => setIsLoggedIn(false), 3000);
    setLoginData({ email: '', password: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: 'clamp(12px, 2vw, 15px)',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: 'clamp(13px, 2vw, 14px)',
    boxSizing: 'border-box'
  };

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '500px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', color: '#313638', marginBottom: '10px', textAlign: 'center' }}>Welcome Back</h1>
      <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: '#666', marginBottom: 'clamp(20px, 3vw, 40px)', textAlign: 'center' }}>Login to book your appointment</p>

      {isLoggedIn && (
        <div style={{
          background: '#4caf50',
          color: 'white',
          padding: '15px',
          borderRadius: '6px',
          marginBottom: '20px',
          textAlign: 'center',
          animation: 'fadeIn 0.3s ease',
          fontSize: 'clamp(13px, 2vw, 14px)'
        }}>
          ✓ Login successful!
        </div>
      )}

      <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 40px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Email</label>
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
              style={inputStyle}
            />
          </div>
          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Password</label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              style={inputStyle}
            />
          </div>
          <button type="submit" style={{
            width: '100%',
            background: '#E1BE04',
            color: '#313638',
            padding: 'clamp(12px, 2vw, 15px)',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: 'clamp(14px, 2vw, 16px)',
            marginBottom: '20px',
            transition: 'background 0.3s ease'
          }}>
            Login
          </button>
        </form>
        <p style={{ textAlign: 'center', color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>
          Don't have an account? <Link to="/signup" style={{ color: '#E1BE04', textDecoration: 'none', fontWeight: '600' }}>Sign up here</Link>
        </p>
      </div>
    </main>
  );
}

// Signup Page
function SignupPage() {
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', phone: '' });
  const [signedUp, setSignedUp] = useState(false);

  const handleChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSignedUp(true);
    setTimeout(() => setSignedUp(false), 3000);
    setSignupData({ name: '', email: '', password: '', phone: '' });
  };

  const inputStyle = {
    width: '100%',
    padding: 'clamp(12px, 2vw, 15px)',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: 'clamp(13px, 2vw, 14px)',
    boxSizing: 'border-box'
  };

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '500px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(28px, 5vw, 40px)', color: '#313638', marginBottom: '10px', textAlign: 'center' }}>Create Account</h1>
      <p style={{ fontSize: 'clamp(13px, 2vw, 16px)', color: '#666', marginBottom: 'clamp(20px, 3vw, 40px)', textAlign: 'center' }}>Join us for a better grooming experience</p>

      {signedUp && (
        <div style={{
          background: '#4caf50',
          color: 'white',
          padding: '15px',
          borderRadius: '6px',
          marginBottom: '20px',
          textAlign: 'center',
          animation: 'fadeIn 0.3s ease',
          fontSize: 'clamp(13px, 2vw, 14px)'
        }}>
          ✓ Account created successfully!
        </div>
      )}

      <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 40px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Full Name</label>
            <input type="text" name="name" value={signupData.name} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Email</label>
            <input type="email" name="email" value={signupData.email} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Phone</label>
            <input type="tel" name="phone" value={signupData.phone} onChange={handleChange} required style={inputStyle} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Password</label>
            <input type="password" name="password" value={signupData.password} onChange={handleChange} required style={inputStyle} />
          </div>
          <button type="submit" style={{
            width: '100%',
            background: '#E1BE04',
            color: '#313638',
            padding: 'clamp(12px, 2vw, 15px)',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: 'clamp(14px, 2vw, 16px)',
            marginBottom: '20px'
          }}>
            Sign Up
          </button>
        </form>
        <p style={{ textAlign: 'center', color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>
          Already have an account? <Link to="/login" style={{ color: '#E1BE04', textDecoration: 'none', fontWeight: '600' }}>Login here</Link>
        </p>
      </div>
    </main>
  );
}

// Profile Page
function ProfilePage() {
  const [profile, setProfile] = useState({ name: 'John Doe', email: 'john@example.com', phone: '+91 98765 43210', location: 'Kanchipuram' });
  const [isEditing, setIsEditing] = useState(false);
  const [bookings, setBookings] = useState([
    { id: 1, service: 'Haircut', date: '2024-02-25', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, service: 'Shaving', date: '2024-02-28', time: '2:00 PM', status: 'Pending' }
  ]);

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1000px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 5vw, 40px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>My Profile</h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(20px, 3vw, 30px)' }} className="responsive-grid">
        <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} className="slide-in-left">
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', color: '#313638', marginBottom: '20px' }}>Profile Information</h2>
          <div style={{ marginBottom: '15px' }}>
            <p style={{ color: '#999', fontSize: 'clamp(12px, 2vw, 13px)' }}>Name</p>
            <p style={{ color: '#313638', fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: '600' }}>{profile.name}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <p style={{ color: '#999', fontSize: 'clamp(12px, 2vw, 13px)' }}>Email</p>
            <p style={{ color: '#313638', fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: '600' }}>{profile.email}</p>
          </div>
          <div style={{ marginBottom: '15px' }}>
            <p style={{ color: '#999', fontSize: 'clamp(12px, 2vw, 13px)' }}>Phone</p>
            <p style={{ color: '#313638', fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: '600' }}>{profile.phone}</p>
          </div>
          <div style={{ marginBottom: '20px' }}>
            <p style={{ color: '#999', fontSize: 'clamp(12px, 2vw, 13px)' }}>Location</p>
            <p style={{ color: '#313638', fontSize: 'clamp(14px, 2vw, 16px)', fontWeight: '600' }}>{profile.location}</p>
          </div>
          <button onClick={() => setIsEditing(!isEditing)} style={{
            background: '#E1BE04',
            color: '#313638',
            padding: '10px 20px',
            border: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: 'clamp(13px, 2vw, 14px)'
          }}>
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} className="slide-in-right">
          <h2 style={{ fontSize: 'clamp(20px, 3vw, 24px)', color: '#313638', marginBottom: '20px' }}>My Bookings</h2>
          {bookings.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {bookings.map(booking => (
                <div key={booking.id} style={{
                  borderLeft: '4px solid #E1BE04',
                  padding: '15px',
                  backgroundColor: '#f9f9f9',
                  borderRadius: '6px'
                }}>
                  <p style={{ margin: '0', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>{booking.service}</p>
                  <p style={{ margin: '5px 0', color: '#666', fontSize: 'clamp(12px, 2vw, 13px)' }}>📅 {booking.date} at {booking.time}</p>
                  <p style={{ margin: '5px 0', color: booking.status === 'Confirmed' ? '#4caf50' : '#ff9800', fontSize: 'clamp(12px, 2vw, 13px)', fontWeight: '600' }}>Status: {booking.status}</p>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)' }}>No bookings yet</p>
          )}
        </div>
      </div>
    </main>
  );
}

// Reviews Page
function ReviewsPage() {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Ahmed Khan', rating: 5, date: '2024-02-20', comment: 'Excellent service! Best haircut in town.' },
    { id: 2, name: 'Hassan Ali', rating: 5, date: '2024-02-18', comment: 'Very professional and friendly staff.' },
    { id: 3, name: 'Ibrahim Hassan', rating: 4, date: '2024-02-15', comment: 'Good quality but a bit crowded.' }
  ]);

  const [newReview, setNewReview] = useState({ name: '', rating: 5, comment: '' });

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.name && newReview.comment) {
      setReviews([...reviews, {
        id: reviews.length + 1,
        name: newReview.name,
        rating: newReview.rating,
        date: new Date().toISOString().split('T')[0],
        comment: newReview.comment
      }]);
      setNewReview({ name: '', rating: 5, comment: '' });
    }
  };

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <main style={{ flex: 1, padding: 'clamp(20px, 5vw, 40px)', maxWidth: '1000px', margin: '0 auto', width: '100%' }} className="fade-in">
      <h1 style={{ fontSize: 'clamp(32px, 5vw, 40px)', color: '#313638', marginBottom: 'clamp(20px, 3vw, 30px)' }}>Customer Reviews</h1>

      <div style={{
        backgroundColor: 'white',
        padding: 'clamp(20px, 3vw, 30px)',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        marginBottom: 'clamp(20px, 3vw, 30px)'
      }} className="fade-in">
        <p style={{ fontSize: 'clamp(14px, 2vw, 16px)', color: '#313638', margin: '0' }}>
          Average Rating: <span style={{ fontSize: 'clamp(24px, 4vw, 28px)', color: '#E1BE04', fontWeight: 'bold' }}>{averageRating} ⭐</span>
        </p>
        <p style={{ fontSize: 'clamp(13px, 2vw, 14px)', color: '#666', margin: '10px 0 0 0' }}>Based on {reviews.length} reviews</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(20px, 3vw, 30px)' }} className="responsive-grid">
        <div style={{ backgroundColor: 'white', padding: 'clamp(20px, 3vw, 30px)', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} className="slide-in-left">
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 22px)', color: '#313638', marginBottom: '20px' }}>Write a Review</h2>
          <form onSubmit={handleReviewSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Name</label>
              <input
                type="text"
                value={newReview.name}
                onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                required
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: 'clamp(13px, 2vw, 14px)', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Rating</label>
              <select
                value={newReview.rating}
                onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: 'clamp(13px, 2vw, 14px)', boxSizing: 'border-box' }}
              >
                <option value="5">5 Stars ⭐⭐⭐⭐⭐</option>
                <option value="4">4 Stars ⭐⭐⭐⭐</option>
                <option value="3">3 Stars ⭐⭐⭐</option>
                <option value="2">2 Stars ⭐⭐</option>
                <option value="1">1 Star ⭐</option>
              </select>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: '#313638', fontWeight: '600', fontSize: 'clamp(13px, 2vw, 14px)' }}>Comment</label>
              <textarea
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                required
                rows="4"
                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', fontSize: 'clamp(13px, 2vw, 14px)', boxSizing: 'border-box' }}
              />
            </div>
            <button type="submit" style={{
              width: '100%',
              background: '#E1BE04',
              color: '#313638',
              padding: '10px',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: 'clamp(13px, 2vw, 14px)'
            }}>
              Submit Review
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(15px, 2vw, 20px)' }} className="slide-in-right">
          <h2 style={{ fontSize: 'clamp(18px, 3vw, 22px)', color: '#313638', marginBottom: '0' }}>Reviews</h2>
          {reviews.map(review => (
            <div key={review.id} style={{
              backgroundColor: 'white',
              padding: 'clamp(15px, 2vw, 20px)',
              borderRadius: '12px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              borderTop: '4px solid #E1BE04'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '10px' }}>
                <p style={{ color: '#313638', fontWeight: '600', margin: '0', fontSize: 'clamp(13px, 2vw, 14px)' }}>{review.name}</p>
                <p style={{ color: '#E1BE04', margin: '0', fontSize: 'clamp(12px, 2vw, 13px)' }}>{'⭐'.repeat(review.rating)}</p>
              </div>
              <p style={{ color: '#999', fontSize: 'clamp(12px, 2vw, 13px)', margin: '0 0 10px 0' }}>{review.date}</p>
              <p style={{ color: '#666', fontSize: 'clamp(13px, 2vw, 14px)', lineHeight: '1.6', margin: '0' }}>{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

// Main App Component
function AppContent() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FAF9F6', fontFamily: 'Montserrat, sans-serif' }}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/salon/:id" element={<SalonDetailsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
