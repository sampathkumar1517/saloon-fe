import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { salons } from '../data/salons';

const SalonDetails: React.FC<{ onBook?: (salon: any) => void }>= ({ onBook }) => {
  const { id } = useParams();
  const salon = salons.find(s => String(s.id) === id);
  const navigate = useNavigate();
  if (!salon) return <div className="page">Salon not found</div>;

  return (
    <div className="page">
      <h1>{salon.name}</h1>
      <p>Rating: {salon.rating} ({salon.reviews} reviews)</p>
      <p>{salon.location.address}</p>
      <p>{salon.phone}</p>
      <p>{salon.experience}</p>
      <button onClick={() => { if (onBook) onBook(salon); navigate('/booking'); }}>Book Appointment</button>

      <h2>Services</h2>
      {salon.services.map(service => (
        <div key={service.id}>
          <h4>{service.name}</h4>
          <p>{service.duration} - ₹{service.price}</p>
        </div>
      ))}

      <h2>Our Expert Team</h2>
      {salon.employees.map(emp => (
        <div key={emp.id}>
          <h4>{emp.name}</h4>
          <p>{emp.specialty}</p>
          <p>{emp.experience} experience - Rating: {emp.rating}</p>
        </div>
      ))}
    </div>
  );
};

export default SalonDetails;
