import statistics


def to_number(value):
    if value is None:
        return None

    text = str(value).strip()

    if text == "":
        return None

    text = text.replace(",", ".")

    try:
        return float(text)
    except Exception:
        return None


def calculate_stats(column, rows):
    values = []

    for row in rows:
        value = to_number(row.get(column))

        if value is not None:
            values.append(value)

    if not values:
        return {
            "column": column,
            "count": 0,
            "sum": 0,
            "min": 0,
            "max": 0,
            "mean": 0,
            "median": 0,
            "mode": None,
            "range": 0,
            "sample_std": 0,
            "population_std": 0,
            "interpretation": "La columna seleccionada no tiene datos numéricos suficientes.",
        }

    count = len(values)
    total = sum(values)
    minimum = min(values)
    maximum = max(values)
    mean = statistics.mean(values)
    median = statistics.median(values)

    try:
        mode = statistics.mode(values)
    except statistics.StatisticsError:
        mode = None

    sample_std = statistics.stdev(values) if count > 1 else 0
    population_std = statistics.pstdev(values) if count > 1 else 0

    return {
        "column": column,
        "count": count,
        "sum": round(total, 2),
        "min": round(minimum, 2),
        "max": round(maximum, 2),
        "mean": round(mean, 2),
        "median": round(median, 2),
        "mode": mode,
        "range": round(maximum - minimum, 2),
        "sample_std": round(sample_std, 2),
        "population_std": round(population_std, 2),
        "interpretation": (
            f"Se analizaron {count} valores numéricos de la columna '{column}'. "
            f"La media es {round(mean, 2)}, la mediana es {round(median, 2)} "
            f"y la desviación estándar muestral es {round(sample_std, 2)}."
        ),
    }