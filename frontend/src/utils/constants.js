export const APP_NAME =
  "Movie Rating Prediction";

export const APP_DESCRIPTION =
  "AI-powered movie rating prediction using Machine Learning and Data Science.";

export const MAX_RATING = 10;

export const MIN_RATING = 0;

export const DEFAULT_RATING = 0;

export const API_TIMEOUT = 10000;

export const ROUTES = {
  HOME: "/",
  PREDICT: "/predict",
  RESULT: "/result",
  ABOUT: "/about"
};

export const RATING_CATEGORIES = {
  MASTERPIECE: {
    min: 8.5,
    label: "Masterpiece",
    color: "#22c55e"
  },

  HIGHLY_RECOMMENDED: {
    min: 7.0,
    label: "Highly Recommended",
    color: "#facc15"
  },

  AVERAGE: {
    min: 5.0,
    label: "Average",
    color: "#f97316"
  },

  NEEDS_IMPROVEMENT: {
    min: 0,
    label: "Needs Improvement",
    color: "#ef4444"
  }
};

export const SAMPLE_MOVIES = [
  {
    Genre: "Drama",
    Director: "Rajkumar Hirani",
    "Actor 1": "Aamir Khan",
    Duration: 170,
    Votes: 400000,
    Year: 2009
  },
  {
    Genre: "Biography",
    Director: "Nitesh Tiwari",
    "Actor 1": "Aamir Khan",
    Duration: 161,
    Votes: 210000,
    Year: 2016
  },
  {
    Genre: "Crime",
    Director: "Sriram Raghavan",
    "Actor 1": "Ayushmann Khurrana",
    Duration: 139,
    Votes: 110000,
    Year: 2018
  }
];

export const FORM_INITIAL_STATE = {
  Genre: "",
  Director: "",
  "Actor 1": "",
  Duration: "",
  Votes: "",
  Year: ""
};

export const GENRE_OPTIONS = [
  "Action",
  "Adventure",
  "Animation",
  "Biography",
  "Comedy",
  "Crime",
  "Drama",
  "Family",
  "Fantasy",
  "History",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Sport",
  "Thriller",
  "War"
];

export const THEME = {
  PRIMARY: "#7c3aed",
  SECONDARY: "#facc15",
  SUCCESS: "#22c55e",
  WARNING: "#f97316",
  DANGER: "#ef4444",
  DARK: "#0f172a",
  CARD: "#1e293b"
};

export const PREDICTION_MESSAGES = {
  LOADING:
    "Analyzing movie details and predicting rating...",
  SUCCESS:
    "Prediction generated successfully.",
  ERROR:
    "Unable to generate prediction. Please try again."
};

export default {
  APP_NAME,
  APP_DESCRIPTION,
  MAX_RATING,
  MIN_RATING,
  DEFAULT_RATING,
  API_TIMEOUT,
  ROUTES,
  RATING_CATEGORIES,
  SAMPLE_MOVIES,
  FORM_INITIAL_STATE,
  GENRE_OPTIONS,
  THEME,
  PREDICTION_MESSAGES
};