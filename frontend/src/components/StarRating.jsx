import React from "react";
import "./StarRating.css";

const StarRating = ({ rating = 0, maxStars = 5 }) => {
  const movieRating = Number(rating);

  const starValue = movieRating / 2;

  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    if (starValue >= i) {
      stars.push("full");
    } else if (starValue >= i - 0.5) {
      stars.push("half");
    } else {
      stars.push("empty");
    }
  }

  return (
    <div className="star-rating">
      <div className="stars">
        {stars.map((type, index) => (
          <span
            key={index}
            className={`star ${type}`}
          >
            ★
          </span>
        ))}
      </div>

      <div className="rating-text">
        {movieRating.toFixed(1)} / 10
      </div>
    </div>
  );
};

export default StarRating;