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


def build_chart_config(chart_type, x_column, y_column, rows):
    data = []

    for row in rows:
        item = {
            "x": row.get(x_column, ""),
        }

        if y_column:
            item["y"] = to_number(row.get(y_column))

        data.append(item)

    return {
        "chart_type": chart_type,
        "x_column": x_column,
        "y_column": y_column,
        "data": data,
    }