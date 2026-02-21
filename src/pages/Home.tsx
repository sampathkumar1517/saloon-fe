import React from 'react';
import { Salon } from '../data/salons';
import { Star, MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

type Props = {
  salons: Salon[];
  sortedSalons: Salon[];
};

const Home: React.FC<Props> = ({ sortedSalons }) => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '40px', backgroundColor: '#FAF9F6', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#313638' }}>
        SK Men's Saloon
      </h1>
      <p style={{ fontSize: '18px', marginBottom: '30px', color: '#666' }}>
        Welcome to our saloon. Find the best salon in your area.
      </p>
      <button
        onClick={() => navigate('/booking')}
        style={{
          padding: '15px 35px',
          backgroundColor: '#E1BE04',
          border: 'none',
          borderRadius: '8px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          marginBottom: '40px'
        }}
      >
        Book Appointment
      </button>

      <h2 style={{ fontSize: '32px', marginBottom: '20px', color: '#313638' }}>
        Salons Near You
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {sortedSalons && sortedSalons.map((salon) => (
          <div
            key={salon.id}
            onClick={() => navigate(`/salon/${salon.id}`)}
            style={{
              border: '1px solid #ddd',
              borderRadius: '12px',
              overflow: 'hidden',
              cursor: 'pointer',
              backgroundColor: 'white',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <img
              src={salon.image}
              alt={salon.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div style={{ padding: '15px' }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>{salon.name}</h3>
              <p style={{ margin: '5px 0', fontSize: '14px', color: '#666' }}>
                ⭐ {salon.rating} ({salon.reviews} reviews)
              </p>
              <p style={{ margin: '5px 0', fontSize: '14px', color: '#666' }}>
                📍 {salon.location.address}
              </p>
              <p style={{ margin: '5px 0', fontSize: '14px', color: '#E1BE04', fontWeight: 'bold' }}>
                {salon.experience}
              </p>
            </div>
          </div>
        ))}
      </div>

      {(!sortedSalons || sortedSalons.length === 0) && (
        <div style={{ padding: '40px', textAlign: 'center', color: '#666' }}>
          <p>No salons found. Check if data is loaded.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
