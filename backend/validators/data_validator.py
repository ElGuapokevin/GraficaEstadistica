import math


def normalize_rows(rows):
    clean_rows = []

    for index, row in enumerate(rows, start=1):
        row_data = row.model_dump() if hasattr(row, "model_dump") else dict(row)

        categoria = str(row_data.get("categoria", "")).strip()
        valor = row_data.get("valor", 0)

        if not categoria:
            raise ValueError("La categoría no puede estar vacía")

        try:
            valor = float(valor)
        except Exception:
            raise ValueError(f"El valor de '{categoria}' debe ser numérico")

        if not math.isfinite(valor):
            raise ValueError(f"El valor de '{categoria}' no es válido")

        row_id = row_data.get("id") or index

        clean_rows.append({
            "id": int(row_id),
            "categoria": categoria,
            "valor": valor,
        })

    return clean_rows