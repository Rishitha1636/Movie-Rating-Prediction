from flask import Flask
from flask_cors import CORS

from routes import prediction_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(prediction_bp)

@app.route("/", methods=["GET"])
def home():
    return {
        "status": "success",
        "message": "Movie Rating Prediction API",
        "endpoints": {
            "health": "/health",
            "predict": "/predict"
        }
    }

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )