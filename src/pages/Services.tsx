import React from 'react';
import { salons } from '../data/salons';

const Services: React.FC = () => {
  const services = salons[0].services;

  return (
    <div className="page">
      <h1>Our Services</h1>
      {services.map((service) => (
        <div key={service.id}>
          <h3>{service.name}</h3>
          <p>₹{service.price} - {service.duration}</p>
        </div>
      ))}
    </div>
  );
};

export default Services;
