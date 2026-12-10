import os
from pathlib import Path

import joblib
from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel,Field
import pandas as pd
from typing import Literal
from dotenv import load_dotenv


# Load backend/.env if it exists (silently ignored when absent).
load_dotenv(Path(__file__).with_name(".env"))

model = joblib.load("Menatl_Health_Model.pkl")

app = FastAPI()


# --- CORS -------------------------------------------------------------------
# Allowed origins come from the ALLOWED_ORIGINS environment variable as a
# comma-separated list. The defaults cover local Vite development.
DEFAULT_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://mental-health-predictor-754s32xbu-jakeer4.vercel.app"
]

allowed_origins = [
    origin.strip().rstrip("/")
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        ",".join(DEFAULT_ALLOWED_ORIGINS)
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=os.getenv("CORS_ALLOW_CREDENTIALS", "false").strip().lower()
    in ("1", "true", "yes", "on"),
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=[
        "Authorization",
        "Content-Type",
        "Accept",
        "Origin",
        "X-Requested-With",
    ],
)

class PredictionResponse(BaseModel):
    predicted_mental_health_score:float = Field(...,ge=0,le=10)

class StudentData(BaseModel):
    Age                     :int = Field(...,ge=10,le=100)
    Gender                  :Literal["Male","Female"]
    Country                 :str
    Academic_Level          :Literal['Undergraduate', 'Graduate', 'High School']
    Most_Used_Platform      :Literal['Facebook', 'LinkedIn', 'Instagram', 'Snapchat', 'Twitter',
       'YouTube', 'TikTok', 'LINE', 'KakaoTalk', 'VKontakte', 'WhatsApp','WeChat']
    Purpose_Of_Use          :Literal['Networking', 'Education', 'Entertainment', 'News']
    Avg_Daily_Usage_Hours   :float = Field(...,ge=0,le=24)
    Daily_Unlocks           :int = Field(...,ge=0)
    Study_Hours             :float = Field(...,ge=0,le=24)
    Physical_Activity_Hours :float = Field(...,ge=0,le=24)
    Sleep_Hours_Per_Night   :float = Field(...,ge=0,le=24)
    Stress_Level            :Literal['Medium', 'Low', 'Very High', 'High']

@app.get("/")
def greet():
    return {"hello":"world"}

@app.post("/predict",response_model=PredictionResponse)
def predict(data:StudentData):
    total = data.Avg_Daily_Usage_Hours+data.Study_Hours+data.Physical_Activity_Hours+data.Sleep_Hours_Per_Night
    if(total>24):
        raise HTTPException(
        status_code=422,
        detail="Invalid data: Total daily hours cannot exceed 24."
    )
    if data.Avg_Daily_Usage_Hours>0 and data.Daily_Unlocks==0:
        raise HTTPException(
            status_code=422,
            detail="INVALID data: daily unlocks should be greater than 0"
        )
    top_countries = ['Other','India','USA','Canada','Australia',
    'UK','Germany','Mexico','Turkey','France']
    country_code = data.Country if data.Country in top_countries else "Other"
    input_row = pd.DataFrame([{
        'Age':data.Age,
        'Gender':data.Gender,
        'Country':country_code,
        'Academic_Level':data.Academic_Level,
        'Most_Used_Platform':data.Most_Used_Platform,
        'Purpose_Of_Use':data.Purpose_Of_Use,
        'Avg_Daily_Usage_Hours':data.Avg_Daily_Usage_Hours,
        'Daily_Unlocks':data.Daily_Unlocks,
        'Study_Hours':data.Study_Hours,
        'Physical_Activity_Hours':data.Physical_Activity_Hours,
        'Sleep_Hours_Per_Night':data.Sleep_Hours_Per_Night,
        'Stress_Level':data.Stress_Level
    }])
    prediction = model.predict(input_row)[0]
    return PredictionResponse(predicted_mental_health_score=prediction)