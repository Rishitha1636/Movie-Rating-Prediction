import React from "react";
import { Link } from "react-router-dom";

const ResultPage = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "700px", margin: "0 auto" }}>
      <h1>Prediction Result</h1>
      <p>Your prediction result will appear here after you submit the form.</p>
      <Link to="/predict">Try the predictor</Link>
    </div>
  );
};

export default ResultPage;
