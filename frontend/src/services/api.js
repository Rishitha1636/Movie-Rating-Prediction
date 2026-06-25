const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

export const predictMovieRating = async (
  movieData
) => {
  try {
    const response = await fetch(
      `${API_URL}/predict`,
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify({
          Genre: movieData.Genre,
          Director: movieData.Director,
          "Actor 1":
            movieData["Actor 1"],
          Duration: Number(
            movieData.Duration
          ),
          Votes: Number(
            movieData.Votes
          ),
          Year: Number(
            movieData.Year
          )
        })
      }
    );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Prediction failed"
      );
    }

    return data;
  } catch (error) {
    throw new Error(
      error.message ||
        "Unable to connect to server"
    );
  }
};

export const checkHealth =
  async () => {
    try {
      const response =
        await fetch(
          `${API_URL}/health`
        );

      const data =
        await response.json();

      return data;
    } catch (error) {
      throw new Error(
        "Backend server unavailable"
      );
    }
  };

export default {
  predictMovieRating,
  checkHealth
};