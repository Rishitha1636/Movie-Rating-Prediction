import unittest
import pandas as pd
import joblib


class ModelTestCase(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        cls.model = joblib.load(
            "model/movie_rating_model.pkl"
        )

        cls.preprocessor = joblib.load(
            "model/preprocessor.pkl"
        )

    def test_model_loaded(self):
        self.assertIsNotNone(self.model)

    def test_preprocessor_loaded(self):
        self.assertIsNotNone(self.preprocessor)

    def test_prediction_output(self):
        sample = pd.DataFrame(
            [
                {
                    "Genre": "Drama",
                    "Director": "Rajkumar Hirani",
                    "Actor 1": "Aamir Khan",
                    "Duration": 170,
                    "Votes": 400000,
                    "Year": 2009
                }
            ]
        )

        processed = self.preprocessor.transform(sample)

        prediction = self.model.predict(processed)

        self.assertEqual(len(prediction), 1)

        self.assertIsInstance(
            float(prediction[0]),
            float
        )

    def test_prediction_range(self):
        sample = pd.DataFrame(
            [
                {
                    "Genre": "Comedy",
                    "Director": "Rajkumar Hirani",
                    "Actor 1": "Aamir Khan",
                    "Duration": 155,
                    "Votes": 250000,
                    "Year": 2014
                }
            ]
        )

        processed = self.preprocessor.transform(sample)

        prediction = self.model.predict(processed)

        rating = float(prediction[0])

        self.assertGreaterEqual(rating, 0.0)
        self.assertLessEqual(rating, 10.0)


if __name__ == "__main__":
    unittest.main()