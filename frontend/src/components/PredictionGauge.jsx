import React from "react";
import "./PredictionGauge.css";

const PredictionGauge = ({ rating = 0 }) => {
  const score = Number(rating);

  const percentage = (score / 10) * 100;

  const circumference = 2 * Math.PI * 90;

  const strokeDashoffset =
    circumference -
    (percentage / 100) * circumference;

  const getVerdict = () => {
    if (score >= 8) {
      return {
        title: "Critically Acclaimed",
        color: "#7CB98C",
        stars: 5
      };
    }

    if (score >= 6) {
      return {
        title: "Well Received",
        color: "#F0C36B",
        stars: 4
      };
    }

    if (score >= 4) {
      return {
        title: "Average",
        color: "#F59E0B",
        stars: 3
      };
    }

    return {
      title: "Poorly Received",
      color: "#EF4444",
      stars: 2
    };
  };

  const verdict = getVerdict();

  return (
    <div className="gauge-container">
      <div className="gauge-card">
        <div className="gauge-wrapper">
          <svg
            className="gauge-svg"
            width="220"
            height="220"
          >
            <circle
              className="gauge-track"
              cx="110"
              cy="110"
              r="90"
            />

            <circle
              className="gauge-progress"
              cx="110"
              cy="110"
              r="90"
              style={{
                stroke: verdict.color,
                strokeDasharray:
                  circumference,
                strokeDashoffset
              }}
            />
          </svg>

          <div className="gauge-center">
            <h2
              style={{
                color: verdict.color
              }}
            >
              {score.toFixed(1)}
            </h2>

            <span>/10</span>
          </div>
        </div>

        <div className="stars-section">
          {Array.from({
            length: 5
          }).map((_, index) => (
            <span
              key={index}
              className={
                index < verdict.stars
                  ? "star active"
                  : "star"
              }
            >
              ★
            </span>
          ))}
        </div>

        <div className="verdict-section">
          <h3
            style={{
              color: verdict.color
            }}
          >
            {verdict.title}
          </h3>

          <p>
            Predicted Movie Rating
          </p>
        </div>

        <div className="score-details">
          <div className="score-box">
            <span>Prediction</span>
            <strong>
              {score.toFixed(1)}/10
            </strong>
          </div>

          <div className="score-box">
            <span>Confidence</span>
            <strong>High</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionGauge;