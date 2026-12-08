# Install first before running:
# pip install fastapi uvicorn
# Then run: uvicorn main:app --reload
# Then open: http://127.0.0.1:8000/docs
# Ignore this line

from fastapi import FastAPI

app = FastAPI(title="PawSalon")

@app.get("/")
def home():
    return {"message": "PawSalon is running"}

@app.get("/pets")
def get_pets():
    return [{"name": "Bella", "breed": "Labrador"}]

@app.post("/appointments")
def create_appointment():
    return {"message": "Appointment booked"}