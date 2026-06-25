import pandas as pd
import numpy as np
import joblib
import os

from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import r2_score, mean_absolute_error, mean_squared_error

# =====================================================
# PATHS
# =====================================================

DATA_PATH = "dataset/cleaned_movies.csv"

MODEL_DIR = "model"

MODEL_PATH = os.path.join(MODEL_DIR, "movie_rating_model.pkl")
PREPROCESSOR_PATH = os.path.join(MODEL_DIR, "preprocessor.pkl")
FEATURE_COLUMNS_PATH = os.path.join(MODEL_DIR, "feature_columns.pkl")

os.makedirs(MODEL_DIR, exist_ok=True)

# =====================================================
# LOAD DATA
# =====================================================

print("Loading dataset...")

df = pd.read_csv(DATA_PATH)

print(f"Dataset Shape: {df.shape}")

# =====================================================
# REQUIRED COLUMNS
# =====================================================

required_columns = [
    "Genre",
    "Director",
    "Actor 1",
    "Duration",
    "Votes",
    "Year",
    "Rating"
]

for col in required_columns:
    if col not in df.columns:
        raise ValueError(f"Missing column: {col}")

# =====================================================
# CLEAN NUMERIC COLUMNS
# =====================================================

df["Duration"] = pd.to_numeric(df["Duration"], errors="coerce")
df["Votes"] = pd.to_numeric(df["Votes"], errors="coerce")
df["Year"] = pd.to_numeric(df["Year"], errors="coerce")
df["Rating"] = pd.to_numeric(df["Rating"], errors="coerce")

df = df.dropna(subset=["Rating"])

# =====================================================
# FEATURES / TARGET
# =====================================================

X = df[
    [
        "Genre",
        "Director",
        "Actor 1",
        "Duration",
        "Votes",
        "Year"
    ]
]

y = df["Rating"]

# =====================================================
# FEATURE TYPES
# =====================================================

categorical_features = [
    "Genre",
    "Director",
    "Actor 1"
]

numeric_features = [
    "Duration",
    "Votes",
    "Year"
]

# =====================================================
# PREPROCESSING
# =====================================================

categorical_transformer = Pipeline(
    steps=[
        ("imputer", SimpleImputer(strategy="most_frequent")),
        (
            "encoder",
            OneHotEncoder(
                handle_unknown="ignore"
            )
        )
    ]
)

numeric_transformer = Pipeline(
    steps=[
        ("imputer", SimpleImputer(strategy="median"))
    ]
)

preprocessor = ColumnTransformer(
    transformers=[
        (
            "cat",
            categorical_transformer,
            categorical_features
        ),
        (
            "num",
            numeric_transformer,
            numeric_features
        )
    ]
)

# =====================================================
# SPLIT DATA
# =====================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

# =====================================================
# FIT PREPROCESSOR
# =====================================================

print("Fitting preprocessor...")

X_train_processed = preprocessor.fit_transform(X_train)
X_test_processed = preprocessor.transform(X_test)

# =====================================================
# FEATURE COLUMNS
# =====================================================

feature_columns = preprocessor.get_feature_names_out()

joblib.dump(
    feature_columns,
    FEATURE_COLUMNS_PATH
)

print(
    f"Saved feature columns: {len(feature_columns)}"
)

# =====================================================
# TRAIN MODEL
# =====================================================

print("Training model...")

model = RandomForestRegressor(
    n_estimators=300,
    random_state=42,
    n_jobs=-1
)

model.fit(
    X_train_processed,
    y_train
)

# =====================================================
# EVALUATION
# =====================================================

predictions = model.predict(
    X_test_processed
)

r2 = r2_score(
    y_test,
    predictions
)

mae = mean_absolute_error(
    y_test,
    predictions
)

rmse = np.sqrt(
    mean_squared_error(
        y_test,
        predictions
    )
)

print("\n========== MODEL RESULTS ==========")
print(f"R2 Score : {r2:.4f}")
print(f"MAE      : {mae:.4f}")
print(f"RMSE     : {rmse:.4f}")

# =====================================================
# SAVE FILES
# =====================================================

joblib.dump(
    model,
    MODEL_PATH
)

joblib.dump(
    preprocessor,
    PREPROCESSOR_PATH
)

print("\nFiles Saved Successfully")
print(MODEL_PATH)
print(PREPROCESSOR_PATH)
print(FEATURE_COLUMNS_PATH)