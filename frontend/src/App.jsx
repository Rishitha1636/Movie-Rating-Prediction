import React from "react";
import {
  Routes,
  Route
} from "react-router-dom";

import { PredictionProvider } from "./context/PredictionContext";

import Home from "./pages/Home";
import PredictionPage from "./pages/PredictionPage";
import ResultPage from "./pages/ResultPage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import "./styles/App.css";

function App() {
  return (
    <PredictionProvider>
      <div className="app">
        <Navbar />

        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/predict"
              element={<PredictionPage />}
            />

            <Route
              path="/result"
              element={<ResultPage />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="*"
              element={<NotFound />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </PredictionProvider>
  );
}

export default App;