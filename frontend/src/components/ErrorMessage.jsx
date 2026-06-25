import React from "react";
import "./ErrorMessage.css";

const ErrorMessage = ({
  message = "Something went wrong. Please try again."
}) => {
  return (
    <div className="error-message-container">
      <div className="error-message-card">
        <div className="error-icon">⚠️</div>

        <h3 className="error-title">
          Prediction Failed
        </h3>

        <p className="error-text">
          {message}
        </p>
      </div>
    </div>
  );
};

export default ErrorMessage;