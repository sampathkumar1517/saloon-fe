import React from 'react';
import { Salon } from '../data/salons';

type Props = {
  salons: Salon[];
  bookingData: any;
  setBookingData: (d: any) => void;
};

const Booking: React.FC<Props> = ({ salons, bookingData, setBookingData }) => {
  return (
    <div className="page">
      <h1>Book Your Appointment</h1>
      <h2>Select a Salon</h2>
      {salons.map(salon => (
        <div key={salon.id}>
          <h3>{salon.name}</h3>
          <p>{salon.location.address}</p>
          <button onClick={() => setBookingData({ ...bookingData, salon })}>Select</button>
        </div>
      ))}
    </div>
  );
};

export default Booking;
