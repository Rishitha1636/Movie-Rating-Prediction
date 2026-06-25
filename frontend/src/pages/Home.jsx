import React from "react";
import { Link } from "react-router-dom";

import HeroSection from "../components/HeroSection";

import logo from "../assets/logo.png";
import movieBackground from "../assets/movie_background.jpg";

import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      <HeroSection />

      <section className="overview-section">
        <div className="overview-content">
          <div className="overview-left">
            <img
              src={logo}
              alt="Movie Rating Prediction"
              className="overview-logo"
            />
          </div>

          <div className="overview-right">
            <h2>
              Predict Movie Success Using
              <span> Machine Learning</span>
            </h2>

            <p>
              Movie Rating Prediction is a Data Science
              project that predicts IMDb-style ratings
              based on movie characteristics such as
              genre, director, lead actor, duration,
              votes, and release year.
            </p>

            <p>
              The system uses a trained Machine Learning
              model built using Scikit-Learn and Random
              Forest Regression to estimate ratings
              instantly.
            </p>

            <Link
              to="/predict"
              className="start-btn"
            >
              Start Prediction
            </Link>
          </div>
        </div>
      </section>

      <section
        className="features-section"
        style={{
          backgroundImage: `url(${movieBackground})`
        }}
      >
        <div className="features-overlay">
          <h2>Project Features</h2>

          <div className="features-grid">
            <div className="feature-card">
              <h3>AI Prediction</h3>

              <p>
                Predict movie ratings using a
                trained Machine Learning model.
              </p>
            </div>

            <div className="feature-card">
              <h3>Real-Time Results</h3>

              <p>
                Get instant predictions through
                the Flask API.
              </p>
            </div>

            <div className="feature-card">
              <h3>Interactive Dashboard</h3>

              <p>
                Modern cinema-themed user
                interface built with React.
              </p>
            </div>

            <div className="feature-card">
              <h3>Data Science Powered</h3>

              <p>
                Uses preprocessing, feature
                engineering and regression
                techniques.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="workflow-section">
        <h2>How It Works</h2>

        <div className="workflow-grid">
          <div className="workflow-card">
            <span>1</span>
            <h3>Enter Movie Details</h3>
          </div>

          <div className="workflow-card">
            <span>2</span>
            <h3>Send Data To API</h3>
          </div>

          <div className="workflow-card">
            <span>3</span>
            <h3>ML Model Predicts Rating</h3>
          </div>

          <div className="workflow-card">
            <span>4</span>
            <h3>View Final Result</h3>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;