import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATASET_DIR = os.path.join(BASE_DIR, "dataset")
MODEL_DIR = os.path.join(BASE_DIR, "model")
LOG_DIR = os.path.join(BASE_DIR, "logs")

MOVIES_DATASET = os.path.join(
    DATASET_DIR,
    "movies.csv"
)

CLEANED_DATASET = os.path.join(
    DATASET_DIR,
    "cleaned_movies.csv"
)

SAMPLE_DATASET = os.path.join(
    DATASET_DIR,
    "sample_data.csv"
)

MODEL_PATH = os.path.join(
    MODEL_DIR,
    "movie_rating_model.pkl"
)

PREPROCESSOR_PATH = os.path.join(
    MODEL_DIR,
    "preprocessor.pkl"
)

FEATURE_COLUMNS_PATH = os.path.join(
    MODEL_DIR,
    "feature_columns.pkl"
)

PREDICTION_LOG_PATH = os.path.join(
    LOG_DIR,
    "prediction_logs.csv"
)

HOST = "0.0.0.0"
PORT = 5000
DEBUG = True

RANDOM_STATE = 42
TEST_SIZE = 0.20

REQUIRED_COLUMNS = [
    "Genre",
    "Director",
    "Actor 1",
    "Duration",
    "Votes",
    "Year",
    "Rating"
]

FEATURE_COLUMNS = [
    "Genre",
    "Director",
    "Actor 1",
    "Duration",
    "Votes",
    "Year"
]

TARGET_COLUMN = "Rating"

os.makedirs(DATASET_DIR, exist_ok=True)
os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(LOG_DIR, exist_ok=True)