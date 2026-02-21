import React from 'react';
import { MapPin } from 'lucide-react';
import { Salon } from '../data/salons';
import { useNavigate } from 'react-router-dom';

type Props = { salons: Salon[] };

const Locations: React.FC<Props> = ({ salons }) => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>Our Locations</h1>
      {salons.map((salon) => (
        <div key={salon.id}>
          <h3>{salon.name}</h3>
          <p><MapPin size={16} /> {salon.location.address}</p>
          <p>{salon.phone}</p>
          <p>{salon.experience}</p>
          <button onClick={() => navigate(`/salon/${salon.id}`)}>View Details</button>
        </div>
      ))}
    </div>
  );
};

export default Locations;
