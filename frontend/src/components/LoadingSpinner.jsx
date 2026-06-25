import React from "react";
import "./LoadingSpinner.css";

const LoadingSpinner = ({
  message = "Predicting movie rating..."
}) => {
  return (
    <div className="loading-container">
      <div className="loading-card">
        <div className="spinner"></div>

        <h3 className="loading-title">
          Processing Request
        </h3>

        <p className="loading-message">
          {message}
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;