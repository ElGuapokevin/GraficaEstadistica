import os
import pandas as pd


CSV_PATH = os.getenv("CSV_PATH", "/app/storage/dataset.csv")


def ensure_storage_folder():
    folder = os.path.dirname(CSV_PATH)
    os.makedirs(folder, exist_ok=True)


def normalize_dataframe(df):
    df = df.copy()

    df.columns = [str(column).strip() for column in df.columns]

    df = df.dropna(how="all")

    df = df.fillna("")

    rows = df.to_dict(orient="records")

    clean_rows = []

    for index, row in enumerate(rows, start=1):
        clean_row = {}

        for key, value in row.items():
            if hasattr(value, "item"):
                value = value.item()

            clean_row[str(key)] = value

        clean_row["_id"] = index
        clean_rows.append(clean_row)

    columns = [str(column) for column in df.columns]

    if "_id" not in columns:
        columns.insert(0, "_id")

    return {
        "columns": columns,
        "rows": clean_rows,
    }


def load_dataset():
    ensure_storage_folder()

    if not os.path.exists(CSV_PATH):
        return {
            "columns": [],
            "rows": [],
        }

    df = pd.read_csv(CSV_PATH)

    return normalize_dataframe(df)


def save_dataset(columns, rows):
    ensure_storage_folder()

    clean_columns = [column for column in columns if column != "_id"]

    clean_rows = []

    for row in rows:
        clean_row = {}

        for column in clean_columns:
            clean_row[column] = row.get(column, "")

        clean_rows.append(clean_row)

    df = pd.DataFrame(clean_rows, columns=clean_columns)

    df.to_csv(CSV_PATH, index=False, encoding="utf-8-sig")

    return load_dataset()


async def read_uploaded_file(file):
    ensure_storage_folder()

    filename = file.filename.lower()
    content = await file.read()

    temp_path = "/app/storage/upload_temp"

    if filename.endswith(".csv"):
        temp_path = temp_path + ".csv"

        with open(temp_path, "wb") as temp_file:
            temp_file.write(content)

        df = pd.read_csv(temp_path)

    elif filename.endswith(".xlsx"):
        temp_path = temp_path + ".xlsx"

        with open(temp_path, "wb") as temp_file:
            temp_file.write(content)

        df = pd.read_excel(temp_path)

    elif filename.endswith(".xls"):
        raise ValueError("Usa archivo .xlsx o .csv. El formato .xls antiguo no se recomienda.")

    else:
        raise ValueError("El archivo debe ser CSV o XLSX")

    result = normalize_dataframe(df)

    save_dataset(result["columns"], result["rows"])

    return load_dataset()