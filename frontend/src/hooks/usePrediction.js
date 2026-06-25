import { usePrediction as usePredictionContext } from "../context/PredictionContext";

const usePrediction = () => {
  const {
    prediction,
    setPrediction,
    movieData,
    setMovieData,
    loading,
    setLoading,
    error,
    setError,
    resetPrediction
  } = usePredictionContext();

  return {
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
};

export default usePrediction;