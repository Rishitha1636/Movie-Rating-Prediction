from flask import Blueprint, request, jsonify
from predict import predict_rating

prediction_bp = Blueprint("prediction", __name__)


@prediction_bp.route("/health", methods=["GET"])
def health():
    return jsonify(
        {
            "status": "success",
            "message": "Movie Rating Prediction API is running"
        }
    )


@prediction_bp.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.get_json()

        required_fields = [
            "Genre",
            "Director",
            "Actor 1",
            "Duration",
            "Votes",
            "Year"
        ]

        missing_fields = [
            field
            for field in required_fields
            if field not in data
        ]

        if missing_fields:
            return jsonify(
                {
                    "status": "error",
                    "message": f"Missing fields: {', '.join(missing_fields)}"
                }
            ), 400

        prediction = predict_rating(data)

        return jsonify(
            {
                "status": "success",
                "predicted_rating": round(float(prediction), 2)
            }
        )

    except Exception as e:
        return jsonify(
            {
                "status": "error",
                "message": str(e)
            }
        ), 500