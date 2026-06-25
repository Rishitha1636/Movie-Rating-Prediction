import json
import unittest

from app import app


class APITestCase(unittest.TestCase):

    def setUp(self):
        self.client = app.test_client()
        self.client.testing = True

    def test_health_endpoint(self):
        response = self.client.get("/health")

        self.assertEqual(response.status_code, 200)

        data = json.loads(response.data)

        self.assertEqual(data["status"], "success")

    def test_predict_endpoint(self):
        payload = {
            "Genre": "Drama",
            "Director": "Rajkumar Hirani",
            "Actor 1": "Aamir Khan",
            "Duration": 170,
            "Votes": 400000,
            "Year": 2009
        }

        response = self.client.post(
            "/predict",
            json=payload
        )

        self.assertEqual(response.status_code, 200)

        data = json.loads(response.data)

        self.assertEqual(data["status"], "success")

        self.assertIn(
            "predicted_rating",
            data
        )

    def test_predict_missing_fields(self):
        payload = {
            "Genre": "Drama"
        }

        response = self.client.post(
            "/predict",
            json=payload
        )

        self.assertEqual(response.status_code, 400)

        data = json.loads(response.data)

        self.assertEqual(data["status"], "error")


if __name__ == "__main__":
    unittest.main()