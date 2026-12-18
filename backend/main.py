from pathlib import Path
from typing import Literal

import joblib
import numpy as np
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# --------------------------------------------------
# PATHS AND MODEL LOADING
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "models"
DATA_DIR = BASE_DIR / "data"

model = joblib.load(MODEL_DIR / "online_shoppers_model.pkl")
scaler = joblib.load(MODEL_DIR / "online_shoppers_scaler.pkl")
df = pd.read_csv(DATA_DIR / "online_shoppers_cleaned.csv")
comparison_path = BASE_DIR.parent / "model_comparison.csv"

feature_columns = list(scaler.feature_names_in_)

if model.n_features_in_ != len(feature_columns):
    raise RuntimeError("Model and scaler feature counts do not match.")

if len(feature_columns) != 26:
    raise RuntimeError("Unexpected feature count. Expected 26 features.")

if "Revenue" not in df.columns:
    raise RuntimeError("Dataset is missing the Revenue column.")


# --------------------------------------------------
# APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="ShopPredict AI API",
    description="E-commerce analytics and machine-learning purchase prediction API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# INPUT SCHEMA
# --------------------------------------------------

class PredictionInput(BaseModel):
    Administrative: int = Field(ge=0, le=100)
    Administrative_Duration: float = Field(ge=0, le=100000)
    Informational: int = Field(ge=0, le=100)
    Informational_Duration: float = Field(ge=0, le=100000)
    ProductRelated: int = Field(ge=0, le=500)
    ProductRelated_Duration: float = Field(ge=0, le=100000)
    BounceRates: float = Field(ge=0, le=1)
    ExitRates: float = Field(ge=0, le=1)
    PageValues: float = Field(ge=0, le=100000)
    SpecialDay: float = Field(ge=0, le=1)
    Month: str
    OperatingSystems: int = Field(ge=1, le=20)
    Browser: int = Field(ge=1, le=20)
    Region: int = Field(ge=1, le=20)
    TrafficType: int = Field(ge=1, le=30)
    VisitorType: str
    Weekend: bool


# --------------------------------------------------
# HELPERS
# --------------------------------------------------

def get_performance():
    if not comparison_path.exists():
        return []

    results = pd.read_csv(comparison_path)
    results = results.replace([np.inf, -np.inf], np.nan)
    results = results.fillna(0)

    return results.to_dict(orient="records")



def get_feature_frame(data: PredictionInput):
    raw = pd.DataFrame([data.model_dump()])

    months = sorted(df["Month"].astype(str).unique())
    visitors = sorted(df["VisitorType"].astype(str).unique())

    if data.Month not in months:
        raise HTTPException(
            status_code=422,
            detail=f"Invalid Month. Allowed values: {months}"
        )

    if data.VisitorType not in visitors:
        raise HTTPException(
            status_code=422,
            detail=f"Invalid VisitorType. Allowed values: {visitors}"
        )

    # Use the same category definitions as the training dataset.
    raw["Month"] = pd.Categorical(
        raw["Month"],
        categories=months
    )
    raw["VisitorType"] = pd.Categorical(
        raw["VisitorType"],
        categories=visitors
    )

    features = pd.get_dummies(
        raw,
        columns=["Month", "VisitorType"],
        drop_first=True,
        dtype=float
    )

    # Restore the exact training feature order.
    features = features.reindex(
        columns=feature_columns,
        fill_value=0
    ).astype(float)

    return features



# --------------------------------------------------
# HEALTH
# --------------------------------------------------

@app.get("/")
def root():
    return {
        "name": "ShopPredict AI API",
        "status": "running",
        "documentation": "/docs",
    }


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "model": type(model).__name__,
        "model_features": model.n_features_in_,
        "scaler_features": scaler.n_features_in_,
        "dataset_rows": len(df),
    }


# --------------------------------------------------
# OVERVIEW
# --------------------------------------------------

@app.get("/api/overview")
def overview():
    total = int(len(df))
    purchases = int(df["Revenue"].sum())
    non_purchases = total - purchases

    return {
        "total_sessions": total,
        "purchases": purchases,
        "non_purchases": non_purchases,
        "purchase_rate": round(purchases / total * 100, 2) if total else 0,
        "non_purchase_rate": round(non_purchases / total * 100, 2) if total else 0,
        "average_page_value": round(float(df["PageValues"].mean()), 3),
        "average_bounce_rate": round(float(df["BounceRates"].mean()) * 100, 2),
        "average_exit_rate": round(float(df["ExitRates"].mean()) * 100, 2),
        "returning_visitors": int((df["VisitorType"] == "Returning_Visitor").sum()),
        "new_visitors": int((df["VisitorType"] == "New_Visitor").sum()),
        "weekend_sessions": int(df["Weekend"].sum()),
    }


# --------------------------------------------------
# ANALYTICS
# --------------------------------------------------

@app.get("/api/analytics")
def analytics():
    monthly = (
        df.groupby("Month", observed=False)["Revenue"]
        .agg(sessions="count", purchases="sum")
        .reset_index()
    )

    visitor = (
        df.groupby("VisitorType")["Revenue"]
        .agg(sessions="count", purchases="sum")
        .reset_index()
    )

    weekend = (
        df.groupby("Weekend")["Revenue"]
        .agg(sessions="count", purchases="sum")
        .reset_index()
    )

    traffic = (
        df.groupby("TrafficType")["Revenue"]
        .agg(sessions="count", purchases="sum")
        .reset_index()
        .sort_values("sessions", ascending=False)
        .head(10)
    )

    def records(frame):
        output = frame.copy()
        output["conversion_rate"] = (
            output["purchases"] / output["sessions"] * 100
        ).round(2)
        return output.replace([np.inf, -np.inf], 0).fillna(0).to_dict(
            orient="records"
        )

    return {
        "monthly": records(monthly),
        "visitor_types": records(visitor),
        "weekend": records(weekend),
        "traffic_types": records(traffic),
    }


# --------------------------------------------------
# MODEL PERFORMANCE
# --------------------------------------------------

@app.get("/api/performance")
def performance():
    return {
        "models": get_performance(),
        "selected_model": type(model).__name__,
    }


# --------------------------------------------------
# PREDICTION METADATA
# --------------------------------------------------

@app.get("/api/metadata")
def metadata():
    return {
        "months": sorted(df["Month"].astype(str).unique().tolist()),
        "visitor_types": sorted(df["VisitorType"].astype(str).unique().tolist()),
        "features": feature_columns,
        "model": type(model).__name__,
    }


# --------------------------------------------------
# PURCHASE PREDICTION
# --------------------------------------------------

@app.post("/api/predict")
def predict(data: PredictionInput):
    try:
        features = get_feature_frame(data)
        scaled = scaler.transform(features)

        prediction = int(model.predict(scaled)[0])
        probabilities = model.predict_proba(scaled)[0]

        class_index = list(model.classes_).index(1)
        probability = float(probabilities[class_index])

        return {
            "prediction": prediction,
            "result": "Purchase" if prediction == 1 else "No Purchase",
            "purchase_probability": round(probability * 100, 2),
            "non_purchase_probability": round((1 - probability) * 100, 2),
            "model": type(model).__name__,
            "message": (
                "The model predicts a purchase for this session."
                if prediction == 1
                else "The model predicts no purchase for this session."
            ),
        }

    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(exc)}",
        ) from exc
