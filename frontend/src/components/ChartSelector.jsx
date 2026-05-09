function ChartSelector({
  columns,
  chartType,
  xColumn,
  yColumn,
  onChartTypeChange,
  onXColumnChange,
  onYColumnChange,
}) {
  return (
    <div className="chart-selector">
      <div>
        <label>Tipo de gráfica</label>
        <select
          value={chartType}
          onChange={(event) => onChartTypeChange(event.target.value)}
        >
          <option value="bar">Barras</option>
          <option value="pie">Pastel</option>
          <option value="line">Lineal</option>
          <option value="scatter">Dispersión</option>
          <option value="histogram">Histograma</option>
          <option value="area">Área</option>
        </select>
      </div>

      <div>
        <label>Columna X</label>
        <select
          value={xColumn}
          onChange={(event) => onXColumnChange(event.target.value)}
        >
          <option value="">Seleccionar</option>
          {columns.map((column) => (
            <option key={column} value={column}>
              {column}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Columna Y / numérica</label>
        <select
          value={yColumn}
          onChange={(event) => onYColumnChange(event.target.value)}
        >
          <option value="">Seleccionar</option>
          {columns.map((column) => (
            <option key={column} value={column}>
              {column}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ChartSelector;