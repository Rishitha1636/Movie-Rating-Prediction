import React, { useState } from "react";
import "./MovieForm.css";

const MovieForm = ({ onPredict, loading }) => {
  const [formData, setFormData] = useState({
    Genre: "",
    Director: "",
    "Actor 1": "",
    Duration: "",
    Votes: "",
    Year: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.Genre ||
      !formData.Director ||
      !formData["Actor 1"] ||
      !formData.Duration ||
      !formData.Votes ||
      !formData.Year
    ) {
      alert("Please fill all fields");
      return;
    }

    onPredict(formData);
  };

  const handleReset = () => {
    setFormData({
      Genre: "",
      Director: "",
      "Actor 1": "",
      Duration: "",
      Votes: "",
      Year: ""
    });
  };

  return (
    <div className="movie-form-container">
      <div className="movie-form-card">
        <h2 className="form-title">
          Movie Rating Prediction
        </h2>

        <p className="form-subtitle">
          Enter movie details below and get an
          AI-powered predicted rating.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Genre</label>

            <input
              type="text"
              name="Genre"
              placeholder="Drama, Comedy, Action"
              value={formData.Genre}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Director</label>

            <input
              type="text"
              name="Director"
              placeholder="Director Name"
              value={formData.Director}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Lead Actor</label>

            <input
              type="text"
              name="Actor 1"
              placeholder="Actor Name"
              value={formData["Actor 1"]}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Duration (Minutes)</label>

              <input
                type="number"
                name="Duration"
                placeholder="150"
                value={formData.Duration}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Votes</label>

              <input
                type="number"
                name="Votes"
                placeholder="50000"
                value={formData.Votes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Release Year</label>

            <input
              type="number"
              name="Year"
              placeholder="2025"
              value={formData.Year}
              onChange={handleChange}
            />
          </div>

          <div className="button-group">
            <button
              type="submit"
              className="predict-btn"
              disabled={loading}
            >
              {loading
                ? "Predicting..."
                : "Predict Rating"}
            </button>

            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MovieForm;