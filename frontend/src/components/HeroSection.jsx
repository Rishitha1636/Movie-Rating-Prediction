import React from "react";
import { Link } from "react-router-dom";

import heroBanner from "../assets/hero_banner.png";

import movieIcon from "../assets/icons/movie.svg";
import ratingIcon from "../assets/icons/rating.svg";
import starIcon from "../assets/icons/star.svg";

import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-left">
          <span className="hero-badge">
            ⭐ AI Powered Movie Analytics
          </span>

          <h1 className="hero-title">
            Movie Rating
            <span> Prediction </span>
          </h1>

          <p className="hero-description">
            Predict movie ratings using Machine Learning and
            Data Science techniques. Enter movie details
            such as genre, director, actor, duration, votes,
            and release year to get an instant predicted
            rating.
          </p>

          <div className="hero-features">
            <div className="feature-item">
              <img
                src={movieIcon}
                alt="Movie"
                className="feature-icon"
              />
              <span>Movie Insights</span>
            </div>

            <div className="feature-item">
              <img
                src={ratingIcon}
                alt="Rating"
                className="feature-icon"
              />
              <span>AI Prediction</span>
            </div>

            <div className="feature-item">
              <img
                src={starIcon}
                alt="Star"
                className="feature-icon"
              />
              <span>Accurate Results</span>
            </div>
          </div>

          <div className="hero-buttons">
            <Link
              to="/predict"
              className="primary-btn"
            >
              Predict Now
            </Link>

            <Link
              to="/about"
              className="secondary-btn"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="hero-right">
          <img
            src={heroBanner}
            alt="Movie Rating Prediction"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;