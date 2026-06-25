import os
import joblib
import pandas as pd

MODEL_DIR = "model"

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


def load_model():
    return joblib.load(MODEL_PATH)


def load_preprocessor():
    return joblib.load(PREPROCESSOR_PATH)


def load_feature_columns():
    return joblib.load(FEATURE_COLUMNS_PATH)


def preprocess_input(data, preprocessor):
    if not isinstance(data, pd.DataFrame):
        data = pd.DataFrame([data])

    return preprocessor.transform(data)


def predict(model, processed_data):
    prediction = model.predict(processed_data)
    return float(prediction[0])


def predict_rating(data):
    model = load_model()
    preprocessor = load_preprocessor()

    processed_data = preprocess_input(
        data,
        preprocessor
    )

    prediction = predict(
        model,
        processed_data
    )

    prediction = max(
        0.0,
        min(
            10.0,
            prediction
        )
    )

    return round(prediction, 2)