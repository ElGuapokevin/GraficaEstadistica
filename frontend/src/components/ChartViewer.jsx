import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f97316",
  "#dc2626",
  "#7c3aed",
  "#0891b2",
  "#ca8a04",
  "#db2777",
  "#9333ea",
  "#0f766e",
];

function ChartViewer({ rows, chartType, xColumn, yColumn }) {
  if (!yColumn) {
    return (
      <div className="chart-empty">
        Seleccioná una columna numérica para generar la gráfica.
      </div>
    );
  }

  if (chartType !== "histogram" && !xColumn) {
    return (
      <div className="chart-empty">
        Seleccioná una columna X para generar la gráfica.
      </div>
    );
  }

  const groupedData = buildGroupedData(rows, xColumn, yColumn);
  const numericData = buildNumericData(rows, yColumn);

  if (chartType === "histogram") {
    if (numericData.length === 0) {
      return (
        <div className="chart-empty">
          La columna seleccionada no tiene datos numéricos válidos.
        </div>
      );
    }

    const histogramData = buildHistogram(numericData);

    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={histogramData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="frequency" name="Frecuencia" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (groupedData.length === 0) {
    return (
      <div className="chart-empty">
        La columna seleccionada no tiene datos numéricos válidos.
      </div>
    );
  }

  if (chartType === "bar") {
    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={groupedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" name={yColumn} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "pie") {
    const total = groupedData.reduce((sum, item) => sum + item.value, 0);

    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <PieChart>
            <Tooltip
              formatter={(value, name) => {
                const percent = total > 0 ? ((value / total) * 100).toFixed(2) : 0;
                return [`${percent}% (${value})`, name];
              }}
            />

            <Legend />

            <Pie
              data={groupedData}
              dataKey="value"
              nameKey="name"
              outerRadius={115}
              label={({ name, value }) => {
                const percent = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                return `${name}: ${percent}%`;
              }}
            >
              {groupedData.map((entry, index) => (
                <Cell
                  key={`${entry.name}-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "line") {
    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={groupedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" name={yColumn} strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "area") {
    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <AreaChart data={groupedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="value" name={yColumn} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (chartType === "scatter") {
    const scatterData = buildScatterData(rows, xColumn, yColumn);

    if (scatterData.length === 0) {
      return (
        <div className="chart-empty">
          Para dispersión, X y Y deben tener datos numéricos.
        </div>
      );
    }

    return (
      <div className="chart-box">
        <ResponsiveContainer width="100%" height={340}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="x" name={xColumn} />
            <YAxis dataKey="y" name={yColumn} />
            <Tooltip cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={scatterData} name="Datos" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}

function toNumber(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim().replace(",", ".");

  if (text === "") {
    return null;
  }

  const number = Number(text);

  if (Number.isNaN(number)) {
    return null;
  }

  return number;
}

function buildGroupedData(rows, xColumn, yColumn) {
  const grouped = {};

  rows.forEach((row) => {
    const name = String(row[xColumn] ?? "").trim();
    const value = toNumber(row[yColumn]);

    if (!name || value === null) {
      return;
    }

    if (!grouped[name]) {
      grouped[name] = 0;
    }

    grouped[name] += value;
  });

  return Object.entries(grouped).map(([name, value]) => ({
    name,
    value: Number(value.toFixed(2)),
  }));
}

function buildNumericData(rows, yColumn) {
  return rows
    .map((row) => toNumber(row[yColumn]))
    .filter((value) => value !== null);
}

function buildScatterData(rows, xColumn, yColumn) {
  return rows
    .map((row) => {
      const x = toNumber(row[xColumn]);
      const y = toNumber(row[yColumn]);

      if (x === null || y === null) {
        return null;
      }

      return { x, y };
    })
    .filter(Boolean);
}

function buildHistogram(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);

  if (min === max) {
    return [
      {
        range: String(min),
        frequency: values.length,
      },
    ];
  }

  const binCount = Math.min(8, Math.ceil(Math.sqrt(values.length)));
  const binSize = (max - min) / binCount;

  const bins = Array.from({ length: binCount }, (_, index) => {
    const start = min + index * binSize;
    const end = index === binCount - 1 ? max : start + binSize;

    return {
      range: `${start.toFixed(1)} - ${end.toFixed(1)}`,
      frequency: 0,
    };
  });

  values.forEach((value) => {
    const index = Math.min(
      Math.floor((value - min) / binSize),
      binCount - 1
    );

    bins[index].frequency += 1;
  });

  return bins;
}

export default ChartViewer;