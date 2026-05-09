from fastapi import APIRouter, HTTPException

from backend.models.dataser_model import ChartRequest, StatsRequest
from backend.services.chart_service import build_chart_config
from backend.services.stats_service import calculate_stats

router = APIRouter(prefix="/api", tags=["charts"])


@router.post("/charts/config")
def get_chart_config(payload: ChartRequest):
    try:
        return build_chart_config(
            payload.chart_type,
            payload.x_column,
            payload.y_column,
            payload.rows,
        )
    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.post("/stats")
def get_stats(payload: StatsRequest):
    try:
        return calculate_stats(payload.column, payload.rows)
    except Exception as error:
        raise HTTPException(status_code=400, detail=str(error))