import pandas as pd
import joblib

from config import MODEL_PATH
from config import PREPROCESSOR_PATH


model = joblib.load(MODEL_PATH)
preprocessor = joblib.load(PREPROCESSOR_PATH)


def prepare_input(data):
    df = pd.DataFrame(
        [
            {
                "Genre": data["Genre"],
                "Director": data["Director"],
                "Actor 1": data["Actor 1"],
                "Duration": float(data["Duration"]),
                "Votes": float(data["Votes"]),
                "Year": int(data["Year"])
            }
        ]
    )

    return df


def predict_rating(data):
    input_df = prepare_input(data)

    processed_data = preprocessor.transform(input_df)

    prediction = model.predict(processed_data)[0]

    prediction = max(0.0, min(10.0, float(prediction)))

    return round(prediction, 2)