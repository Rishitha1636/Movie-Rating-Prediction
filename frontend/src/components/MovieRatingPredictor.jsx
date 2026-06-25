import React, { useState } from "react";

import MovieForm from "./MovieForm";
import PredictionGauge from "./PredictionGauge";
import LoadingSpinner from "./LoadingSpinner";
import ErrorMessage from "./ErrorMessage";

import { predictMovieRating } from "../services/api";

import "./MovieRatingPredictor.css";

const MovieRatingPredictor = () => {
  const [prediction, setPrediction] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handlePredict = async (formData) => {
    try {
      setLoading(true);
      setError("");

      const result = await predictMovieRating(formData);

      setPrediction(result.predicted_rating);
    } catch (err) {
      setError(
        err?.message ||
          "Unable to generate prediction."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="predictor-page">
      <div className="predictor-header">
        <span className="predictor-badge">
          SCREENING ROOM · CRITICS PREVIEW
        </span>

        <h1>
          Will the critics
          <br />
          <span>love</span> it?
        </h1>

        <p>
          A machine learning powered movie
          rating predictor trained on IMDb
          movie data.
        </p>
      </div>

      <div className="predictor-layout">
        <div className="predictor-form">
          <MovieForm
            onPredict={handlePredict}
            loading={loading}
          />
        </div>

        <div className="predictor-result">
          {loading && (
            <LoadingSpinner message="Predicting movie rating..." />
          )}

          {!loading && error && (
            <ErrorMessage message={error} />
          )}

          {!loading &&
            !error &&
            prediction !== null && (
              <PredictionGauge
                rating={prediction}
              />
            )}
        </div>
      </div>
    </div>
  );
};

export default MovieRatingPredictor;