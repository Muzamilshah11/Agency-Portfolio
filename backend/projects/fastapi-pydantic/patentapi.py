from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel, computed_field 
from typing import Annotated, Literal
import json
import traceback
import logging
logging.basicConfig(level=logging.INFO)



app = FastAPI()

class Patient(BaseModel):
    id: Annotated[str, Query(..., description="The ID of the patient")]
    name: Annotated[str, Query(..., description="The name of the patient")]
    age: Annotated[int, Query(..., description="The age of the patient")]
    gender: Annotated[Literal["Male", "Female", "Other"], Query(..., description="The gender of the patient")]
    height: Annotated[float, Query(..., description="The height of the patient")]
    weight: Annotated[float, Query(..., description="The weight of the patient")]


@computed_field
@property
def bmi(self) -> float:
    bmi = round(self.weight / (self.height ** 2),2)
    return bmi

@computed_field
@property
def verdict(self) -> str:
        """
        Returns the BMI category:
          - Underweight: < 18.5
          - Normal weight: 18.5 – 24.9
          - Overweight: 25.0 – 29.9
          - Obesity: ≥ 30.0
        """
        if self.bmi < 18.5:
            return 'Underweight'
        elif self.bmi < 25.0:
            return 'Normal weight'
        elif self.bmi < 30.0:
            return 'Overweight'
        else:
            return 'Obesity'


# Retive all patient data
def load_data():
    with open("patients.json", "r") as f:
        data = json.load(f)
        return data
    
# Save patient data
def data_save(data):
    with open("patients.json", "w") as f:
        json.dump(data, f)

 
#=============================
# Home Page
#=============================       
@app.get("/")
async def root():
    return {"message": "Welcome to Patient API Mangement"}

#=============================
#about
#=============================
@app.get("/about")
async def about():
    return {"message":"A fully function managment Patient Record"}


#=============================
# Show all Patient Data
#=============================
@app.get("/show")
async def view():
    data = load_data()
    return data


#=============================
# Show Patient base of ID
#=============================

@app.get("/patient/{patient_id}")
async def show_patient(patient_id:str):
    data = load_data()
    for patient in data:
        if patient["id"] == patient_id:
            return patient
    raise HTTPException(status_code=404, detail="Patient not found")



#=============================
# Show Sorted Patient Data
#=============================
@app.get("/sort")
async def sort_patient(sort_by : str = Query(..., description= 'sort basis on Height, Weight, BMI'), order:str = Query('asc', description= 'Ascending or Descending')):
    valid_fields = ['height', 'weight', 'bmi','age']

    if sort_by not in valid_fields:
        raise HTTPException(status_code=400, detail= {"error": "Invalid sort_by {valid_field}"})
    
    if order not in ['asc', 'desc']:
        raise HTTPException(status_code=400, detail= {"error": "Invalid order {order}"})

    data = load_data()
    sorted_data = sorted(data, key=lambda x: x[sort_by], reverse=order == 'desc')
    return sorted_data
    
#===================
# Add Patient Data
# #===================

@app.post("/add")
async def add_patient(patient: Patient):
    """
    Adds a new patient. If patient.id already exists, returns 400.
    """
    data = load_data()  # data is now a dict, not a list
    if patient.id in data:
        raise HTTPException(status_code=400, detail="Patient already exists")
    # Convert Pydantic model to dict and store under patient.id
    # data[patient.id] = patient.model_dump()
    print(patient.model_dump())
    data.append(patient.model_dump())
    # data_save(data)
    # data[patient.id] = patient.model_dump()
    # logging.info(f"Created patient with ID: {patient.id}")

    return {"message": f"Patient {patient.id} added successfully."}



    # # Data Load
    # data = load_data()
    # # Check if patient already exists
    # if patient.id in data:
    #     return {"error": "Patient already exists"}
    # # Add new patient 
    # data[patient.id] = patient.model_dump()
    # # Save data
    # data_save(data)
    # return {"message": "Patient added successfully!"}
    # # return JSONResponse(status_code=404, detail={"error": "Patient not found"})


@app.post("/create")
async def create_patient(patient: Patient):
    logging.info(f"Creating patient with ID: {patient.id}")
    try:
        data = load_data()
        logging.info(f"Loaded data: {data}")
        if patient.id in data:
            raise HTTPException(
                status_code=400,
                detail={"error": "Patient already exists"}
            )
        patient_record = patient.dict()
        data[patient.id] = patient_record
        data_save(data)
        logging.info(f"Saved data: {data}")
        return {"message": "Patient created successfully!"}
    except Exception as e:
        logging.error(f"Error creating patient: {e}")
        raise HTTPException(status_code=500, detail={"error": str(e)})
