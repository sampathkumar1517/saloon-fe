import React from 'react';

const Reviews: React.FC<{ isLoggedIn?: boolean }> = ({ isLoggedIn }) => {
  const reviews = [
    { name: "Arun Kumar", rating: 5, comment: "Excellent service!" },
    { name: "Vijay S", rating: 5, comment: "Best haircut I've had in years." }
  ];

  return (
    <div className="page">
      <h1>Customer Reviews</h1>
      {reviews.map((review, idx) => (
        <div key={idx}>
          <h3>{review.name}</h3>
          <p>{review.rating} stars</p>
          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
