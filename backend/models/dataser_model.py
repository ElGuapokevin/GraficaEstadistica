from typing import Any, Dict, List, Optional

from pydantic import BaseModel


class DatasetPayload(BaseModel):
    columns: List[str]
    rows: List[Dict[str, Any]]


class ChartRequest(BaseModel):
    chart_type: str
    x_column: str
    y_column: Optional[str] = None
    rows: List[Dict[str, Any]]


class StatsRequest(BaseModel):
    column: str
    rows: List[Dict[str, Any]]