import React from "react";
import "./VerdictCard.css";

const VerdictCard = ({ rating = 0 }) => {
  const score = Number(rating);

  const getVerdict = () => {
    if (score >= 8.5) {
      return {
        title: "Masterpiece",
        description:
          "Exceptional movie with outstanding potential for critical and audience acclaim.",
        emoji: "🏆",
        color: "#22c55e"
      };
    }

    if (score >= 7) {
      return {
        title: "Highly Recommended",
        description:
          "Strong potential to become a successful and well-received movie.",
        emoji: "🌟",
        color: "#facc15"
      };
    }

    if (score >= 5) {
      return {
        title: "Average",
        description:
          "Expected to receive mixed reviews from audiences and critics.",
        emoji: "🎬",
        color: "#f97316"
      };
    }

    return {
      title: "Needs Improvement",
      description:
        "Current indicators suggest lower audience and critic reception.",
      emoji: "⚠️",
      color: "#ef4444"
    };
  };

  const verdict = getVerdict();

  return (
    <div className="verdict-card">
      <div
        className="verdict-icon"
        style={{
          borderColor: verdict.color,
          color: verdict.color
        }}
      >
        {verdict.emoji}
      </div>

      <h2
        className="verdict-title"
        style={{
          color: verdict.color
        }}
      >
        {verdict.title}
      </h2>

      <p className="verdict-description">
        {verdict.description}
      </p>

      <div className="verdict-rating">
        <span>Predicted Rating</span>

        <strong
          style={{
            color: verdict.color
          }}
        >
          {score.toFixed(1)} / 10
        </strong>
      </div>
    </div>
  );
};

export default VerdictCard;