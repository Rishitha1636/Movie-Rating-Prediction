import React from "react";
import "./PresetButtons.css";

const PresetButtons = ({ onSelectPreset }) => {
  const presets = [
    {
      title: "Summer Blockbuster",
      data: {
        Genre: "Action",
        Director: "Christopher Nolan",
        "Actor 1": "Leonardo DiCaprio",
        Duration: 148,
        Votes: 2500000,
        Year: 2010
      }
    },
    {
      title: "Indie Darling",
      data: {
        Genre: "Drama",
        Director: "Greta Gerwig",
        "Actor 1": "Saoirse Ronan",
        Duration: 95,
        Votes: 150000,
        Year: 2017
      }
    },
    {
      title: "Awards Contender",
      data: {
        Genre: "Biography",
        Director: "Nitesh Tiwari",
        "Actor 1": "Aamir Khan",
        Duration: 161,
        Votes: 210000,
        Year: 2016
      }
    }
  ];

  return (
    <div className="preset-buttons">
      {presets.map((preset, index) => (
        <button
          key={index}
          className="preset-btn"
          onClick={() => onSelectPreset(preset.data)}
        >
          <span className="preset-icon">🎬</span>

          <span className="preset-label">
            {preset.title}
          </span>

          <span className="preset-arrow">
            →
          </span>
        </button>
      ))}
    </div>
  );
};

export default PresetButtons;