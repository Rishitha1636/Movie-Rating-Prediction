import React from "react";

const About = () => {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1>About the Project</h1>
      <p>
        This application predicts movie ratings using a machine learning model
        trained on movie metadata such as genre, director, actor, duration,
        votes, and release year.
      </p>
    </div>
  );
};

export default About;
