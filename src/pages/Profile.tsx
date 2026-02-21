import React from 'react';

const Profile: React.FC<{ user?: any, onBook?: () => void }> = ({ user }) => {
  return (
    <div className="page">
      <h1>My Profile</h1>
      <h2>{user?.name}</h2>
      <p>{user?.email}</p>
      <p>{user?.phone}</p>
      <h2>My Bookings</h2>
      <p>No bookings yet</p>
    </div>
  );
};

export default Profile;
