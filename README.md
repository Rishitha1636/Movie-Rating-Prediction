# Movie Rating Prediction

A full-stack machine learning application that predicts movie ratings based on various features such as genre, duration, directors, and actors. This project encompasses an end-to-end machine learning pipeline, a backend REST API, a modern frontend user interface, and deployment configurations.

## 🚀 Key Features

- **Machine Learning Pipeline**: Complete workflow from data exploration, preprocessing, and feature engineering to model training and evaluation using a Random Forest Regressor.
- **Backend API**: A robust Flask-based RESTful API serving the trained machine learning model.
- **Frontend Dashboard**: An interactive, responsive UI built with React and Vite, featuring dynamic charts and animations using Framer Motion and Recharts.
- **Containerized Deployment**: Pre-configured Docker and docker-compose setups, alongside configurations for Vercel and Render deployment.

## 🛠️ Technology Stack

- **Machine Learning**: Python, pandas, numpy, scikit-learn, joblib
- **Backend**: Flask, Flask-CORS, gunicorn
- **Frontend**: React 19 (Vite), React Router, Axios, Framer Motion, Recharts
- **Deployment**: Docker, Nginx, Vercel, Render

## 📁 Project Structure

- `backend/`: Flask API source code, data processing utilities, and trained models.
- `frontend/`: React single-page application built with Vite.
- `notebooks/`: Jupyter Notebooks detailing the ML development process:
  - `01_Data_Exploration.ipynb`: Data inspection and visualizations.
  - `02_Data_Preprocessing.ipynb`: Handling missing values, duplicates, and type conversion.
  - `03_Feature_Engineering.ipynb`: Extracting and encoding features.
  - `04_Model_Training.ipynb`: Training the Random Forest Regressor.
  - `05_Model_Evaluation.ipynb`: Model metrics (MAE, RMSE, R²) and results plotting.
- `deployment/`: Dockerfile, docker-compose, Nginx, Vercel, and Render configurations.
- `docs/`: Additional project documentation.

## ⚙️ Local Setup Instructions

### 1. Backend Setup (Flask API)

Navigate to the `backend` directory and set up a virtual environment:
```bash
cd backend
python -m venv .venv
# On Windows use:
.venv\Scripts\activate
# On macOS/Linux use:
# source .venv/bin/activate

pip install -r requirements.txt
```

Start the Flask development server:
```bash
python app.py
```
*The API will run locally, typically on `http://127.0.0.1:5000`.*

### 2. Frontend Setup (React/Vite)

Open a new terminal, navigate to the `frontend` directory, and install the required NPM packages:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*The frontend will run on the port specified by Vite (usually `http://localhost:5173`).*

## 🐳 Docker Setup

You can run the entire application using Docker Compose. Make sure Docker and docker-compose are installed on your machine.

```bash
cd deployment
docker-compose up --build
```
This will build and spin up the containers defined in the `docker-compose.yml` file.

## 📝 License

This project is available under the standard MIT License. Please refer to the `LICENSE` file for more details.