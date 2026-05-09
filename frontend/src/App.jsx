import { useEffect, useMemo, useState } from "react";
import { Save } from "lucide-react";

import { getDataset, getStats, saveDataset, uploadFile } from "./api/datasetApi";

import CsvUploader from "./components/CsvUploader";
import Dataform from "./components/Dataform";
import DataTable from "./components/DataTable";
import ChartSelector from "./components/ChartSelector";
import ChartViewer from "./components/ChartViewer";

function App() {
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);

  const [chartType, setChartType] = useState("bar");
  const [xColumn, setXColumn] = useState("");
  const [yColumn, setYColumn] = useState("");

  const [search, setSearch] = useState("");
  const [stats, setStats] = useState(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const dataColumns = useMemo(() => {
    return columns.filter((column) => column !== "_id");
  }, [columns]);

  const filteredRows = useMemo(() => {
    const text = search.toLowerCase().trim();

    if (!text) {
      return rows;
    }

    return rows.filter((row) =>
      columns.some((column) =>
        String(row[column] ?? "").toLowerCase().includes(text)
      )
    );
  }, [rows, columns, search]);

  useEffect(() => {
    loadInitialDataset();
  }, []);

  useEffect(() => {
    if (!xColumn && dataColumns.length > 0) {
      setXColumn(dataColumns[0]);
    }

    if (!yColumn && dataColumns.length > 0) {
      setYColumn(dataColumns[1] || dataColumns[0]);
    }
  }, [dataColumns, xColumn, yColumn]);

  useEffect(() => {
    loadStats();
  }, [rows, yColumn]);

  async function loadInitialDataset() {
    try {
      setError("");
      setMessage("");

      const data = await getDataset();

      const loadedColumns = data.columns || [];
      const loadedRows = data.rows || [];
      const dataOnlyColumns = loadedColumns.filter((column) => column !== "_id");

      setColumns(loadedColumns);
      setRows(loadedRows);
      setXColumn(dataOnlyColumns[0] || "");
      setYColumn(dataOnlyColumns[1] || dataOnlyColumns[0] || "");
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadStats() {
    try {
      if (!yColumn || rows.length === 0) {
        setStats(null);
        return;
      }

      const data = await getStats(yColumn, rows);
      setStats(data);
    } catch {
      setStats(null);
    }
  }

  function handleAddColumn(columnName) {
    const cleanName = String(columnName || "").trim();

    if (!cleanName) {
      return;
    }

    if (columns.includes(cleanName)) {
      setError("Esa columna ya existe");
      return;
    }

    setError("");

    const nextColumns =
      columns.length === 0 ? ["_id", cleanName] : [...columns, cleanName];

    const nextRows = rows.map((row) => ({
      ...row,
      [cleanName]: "",
    }));

    setColumns(nextColumns);
    setRows(nextRows);

    if (!xColumn) {
      setXColumn(cleanName);
    }

    if (!yColumn) {
      setYColumn(cleanName);
    }
  }

  function handleDeleteColumn(columnName) {
    if (columnName === "_id") {
      return;
    }

    const nextColumns = columns.filter((column) => column !== columnName);

    const nextRows = rows.map((row) => {
      const newRow = { ...row };
      delete newRow[columnName];
      return newRow;
    });

    setColumns(nextColumns);
    setRows(nextRows);

    const firstDataColumn = nextColumns.find((column) => column !== "_id") || "";

    if (xColumn === columnName) {
      setXColumn(firstDataColumn);
    }

    if (yColumn === columnName) {
      setYColumn(firstDataColumn);
    }
  }

  function handleAddRow(values) {
    const nextId =
      rows.length > 0
        ? Math.max(...rows.map((row) => Number(row._id) || 0)) + 1
        : 1;

    const newRow = {
      _id: nextId,
    };

    dataColumns.forEach((column) => {
      newRow[column] = values[column] ?? "";
    });

    setRows((prevRows) => [...prevRows, newRow]);
  }

  function handleUpdateCell(rowId, column, value) {
    setRows((prevRows) =>
      prevRows.map((row) =>
        row._id === rowId ? { ...row, [column]: value } : row
      )
    );
  }

  function handleDeleteRow(rowId) {
    setRows((prevRows) => prevRows.filter((row) => row._id !== rowId));
  }

  async function handleSave() {
    try {
      setError("");
      setMessage("");

      const data = await saveDataset(columns, rows);

      setColumns(data.columns || []);
      setRows(data.rows || []);
      setMessage(data.message || "Datos guardados correctamente");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpload(file) {
    try {
      setError("");
      setMessage("");

      const data = await uploadFile(file);

      const loadedColumns = data.columns || [];
      const loadedRows = data.rows || [];
      const dataOnlyColumns = loadedColumns.filter((column) => column !== "_id");

      setColumns(loadedColumns);
      setRows(loadedRows);
      setXColumn(dataOnlyColumns[0] || "");
      setYColumn(dataOnlyColumns[1] || dataOnlyColumns[0] || "");

      setMessage(data.message || "Archivo cargado correctamente");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>Proyecto Final de Estadística</h1>
          <p>React + FastAPI + Docker + CSV/Excel con columnas dinámicas.</p>
        </div>

        <button className="save-button" onClick={handleSave}>
          <Save size={18} />
          Guardar cambios
        </button>
      </header>

      {message && <div className="message success">{message}</div>}
      {error && <div className="message error">{error}</div>}

      <section className="grid">
        <div className="panel">
          <h2>Datos</h2>

          <CsvUploader onUpload={handleUpload} />

          <Dataform columns={dataColumns} onAdd={handleAddRow} />

          <DataTable
            columns={columns}
            rows={filteredRows}
            search={search}
            onSearchChange={setSearch}
            onUpdateCell={handleUpdateCell}
            onDeleteRow={handleDeleteRow}
            onAddColumn={handleAddColumn}
            onDeleteColumn={handleDeleteColumn}
          />
        </div>

        <div className="panel">
          <h2>Gráfica estadística</h2>

          <ChartSelector
            columns={dataColumns}
            chartType={chartType}
            xColumn={xColumn}
            yColumn={yColumn}
            onChartTypeChange={setChartType}
            onXColumnChange={setXColumn}
            onYColumnChange={setYColumn}
          />

          <ChartViewer
            rows={rows}
            chartType={chartType}
            xColumn={xColumn}
            yColumn={yColumn}
          />

          {stats && (
            <div className="stats-box">
              <h3>Resumen estadístico</h3>

              <div className="stats-grid">
                <span>Columna: <strong>{stats.column}</strong></span>
                <span>Datos: <strong>{stats.count}</strong></span>
                <span>Suma: <strong>{stats.sum}</strong></span>
                <span>Media: <strong>{stats.mean}</strong></span>
                <span>Mediana: <strong>{stats.median}</strong></span>
                <span>Mínimo: <strong>{stats.min}</strong></span>
                <span>Máximo: <strong>{stats.max}</strong></span>
                <span>Rango: <strong>{stats.range}</strong></span>
                <span>Desv. estándar: <strong>{stats.sample_std}</strong></span>
              </div>

              <p className="interpretation">{stats.interpretation}</p>
            </div>
          )}
        </div>
      </section>


      <div className="watermark">
        KEVIN ALEXANDER MAZARIEGOS PINEDA - PROYECTO ESTADÍSTICA
      </div>
    </main>
  );
}

export default App;