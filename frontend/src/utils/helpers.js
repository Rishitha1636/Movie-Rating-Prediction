import {
  MAX_RATING,
  MIN_RATING,
  RATING_CATEGORIES
} from "./constants";

export const formatRating = (rating) => {
  const value = Number(rating);

  if (Number.isNaN(value)) {
    return "0.0";
  }

  return value.toFixed(1);
};

export const clampRating = (rating) => {
  const value = Number(rating);

  if (Number.isNaN(value)) {
    return MIN_RATING;
  }

  return Math.max(
    MIN_RATING,
    Math.min(MAX_RATING, value)
  );
};

export const getRatingPercentage = (
  rating
) => {
  return (
    (clampRating(rating) / MAX_RATING) * 100
  );
};

export const getRatingCategory = (
  rating
) => {
  const value = clampRating(rating);

  if (
    value >=
    RATING_CATEGORIES.MASTERPIECE.min
  ) {
    return RATING_CATEGORIES.MASTERPIECE;
  }

  if (
    value >=
    RATING_CATEGORIES.HIGHLY_RECOMMENDED
      .min
  ) {
    return RATING_CATEGORIES.HIGHLY_RECOMMENDED;
  }

  if (
    value >=
    RATING_CATEGORIES.AVERAGE.min
  ) {
    return RATING_CATEGORIES.AVERAGE;
  }

  return RATING_CATEGORIES.NEEDS_IMPROVEMENT;
};

export const getStarCount = (
  rating
) => {
  return Math.round(
    clampRating(rating) / 2
  );
};

export const validateMovieData = (
  data
) => {
  const errors = {};

  if (!data.Genre?.trim()) {
    errors.Genre =
      "Genre is required";
  }

  if (!data.Director?.trim()) {
    errors.Director =
      "Director is required";
  }

  if (!data["Actor 1"]?.trim()) {
    errors["Actor 1"] =
      "Lead actor is required";
  }

  if (
    !data.Duration ||
    Number(data.Duration) <= 0
  ) {
    errors.Duration =
      "Duration must be greater than 0";
  }

  if (
    !data.Votes ||
    Number(data.Votes) < 0
  ) {
    errors.Votes =
      "Votes cannot be negative";
  }

  const currentYear =
    new Date().getFullYear();

  if (
    !data.Year ||
    Number(data.Year) < 1900 ||
    Number(data.Year) > currentYear + 5
  ) {
    errors.Year =
      "Enter a valid year";
  }

  return {
    isValid:
      Object.keys(errors).length === 0,
    errors
  };
};

export const generateVerdict = (
  rating
) => {
  const value = clampRating(rating);

  if (value >= 8.5) {
    return "Masterpiece";
  }

  if (value >= 7) {
    return "Highly Recommended";
  }

  if (value >= 5) {
    return "Average";
  }

  return "Needs Improvement";
};

export const formatNumber = (
  value
) => {
  if (
    value === null ||
    value === undefined
  ) {
    return "0";
  }

  return Number(value).toLocaleString();
};

export const getCurrentYear = () => {
  return new Date().getFullYear();
};

export const capitalizeWords = (
  text = ""
) => {
  return text
    .split(" ")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1).toLowerCase()
    )
    .join(" ");
};

export const resetMovieForm = () => {
  return {
    Genre: "",
    Director: "",
    "Actor 1": "",
    Duration: "",
    Votes: "",
    Year: ""
  };
};

export default {
  formatRating,
  clampRating,
  getRatingPercentage,
  getRatingCategory,
  getStarCount,
  validateMovieData,
  generateVerdict,
  formatNumber,
  getCurrentYear,
  capitalizeWords,
  resetMovieForm
};