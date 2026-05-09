from fastapi import APIRouter, UploadFile, File, HTTPException

from backend.models.dataser_model import DatasetPayload
from backend.services.file_service import load_dataset, save_dataset, read_uploaded_file

router = APIRouter(prefix="/api/dataset", tags=["dataset"])


@router.get("")
def get_dataset():
    try:
        return load_dataset()
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


@router.post("/save")
def save_dataset_endpoint(payload: DatasetPayload):
    try:
        data = save_dataset(payload.columns, payload.rows)

        return {
            "message": "Datos guardados correctamente",
            "columns": data["columns"],
            "rows": data["rows"],
        }
    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.post("/upload-file")
async def upload_file(file: UploadFile = File(...)):
    try:
        data = await read_uploaded_file(file)

        return {
            "message": "Archivo cargado correctamente",
            "columns": data["columns"],
            "rows": data["rows"],
        }
    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))