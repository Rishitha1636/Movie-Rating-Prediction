import React, {
  createContext,
  useContext,
  useState
} from "react";

const PredictionContext = createContext();

export const PredictionProvider = ({
  children
}) => {
  const [prediction, setPrediction] =
    useState(null);

  const [movieData, setMovieData] =
    useState(null);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const resetPrediction = () => {
    setPrediction(null);
    setMovieData(null);
    setLoading(false);
    setError("");
  };

  const value = {
    prediction,
    setPrediction,

    movieData,
    setMovieData,

    loading,
    setLoading,

    error,
    setError,

    resetPrediction
  };

  return (
    <PredictionContext.Provider
      value={value}
    >
      {children}
    </PredictionContext.Provider>
  );
};

export const usePrediction = () => {
  const context = useContext(
    PredictionContext
  );

  if (!context) {
    throw new Error(
      "usePrediction must be used within PredictionProvider"
    );
  }

  return context;
};

export default PredictionContext;