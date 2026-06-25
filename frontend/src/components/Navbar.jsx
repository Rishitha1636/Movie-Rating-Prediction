import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ padding: "1rem 2rem", background: "#0f172a", color: "white" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", maxWidth: "1100px", margin: "0 auto" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none", fontWeight: 700 }}>
          Movie Rating Prediction
        </Link>
        <div style={{ display: "flex", gap: "1rem" }}>
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <Link to="/predict" style={{ color: "white", textDecoration: "none" }}>Predict</Link>
          <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
