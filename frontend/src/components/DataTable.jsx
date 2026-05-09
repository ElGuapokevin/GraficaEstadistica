import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

function DataTable({
  columns,
  rows,
  search,
  onSearchChange,
  onUpdateCell,
  onDeleteRow,
  onAddColumn,
  onDeleteColumn,
}) {
  const [newColumn, setNewColumn] = useState("");

  function handleAddColumn() {
    if (!newColumn.trim()) {
      return;
    }

    onAddColumn(newColumn);
    setNewColumn("");
  }

  return (
    <div className="table-section">
      <div className="table-actions">
        <div className="add-column-box">
          <input
            type="text"
            placeholder="Nueva columna"
            value={newColumn}
            onChange={(event) => setNewColumn(event.target.value)}
          />

          <button type="button" onClick={handleAddColumn}>
            <Plus size={16} />
            Columna
          </button>
        </div>

        <input
          type="text"
          placeholder="Buscar en la tabla..."
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {columns.length === 0 ? (
                <th>Sin columnas</th>
              ) : (
                columns.map((column) => (
                  <th key={column}>
                    <div className="column-header">
                      <span>{column}</span>

                      {column !== "_id" && (
                        <button
                          type="button"
                          className="small-delete-button"
                          onClick={() => onDeleteColumn(column)}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </th>
                ))
              )}

              {columns.length > 0 && <th>Acción</th>}
            </tr>
          </thead>

          <tbody>
            {columns.length === 0 ? (
              <tr>
                <td className="empty-cell">
                  Subí un archivo o agregá columnas manualmente.
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="empty-cell">
                  No hay datos para mostrar.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row._id}>
                  {columns.map((column) => (
                    <td key={`${row._id}-${column}`}>
                      {column === "_id" ? (
                        <span>{row[column]}</span>
                      ) : (
                        <input
                          type="text"
                          value={row[column] ?? ""}
                          onChange={(event) =>
                            onUpdateCell(row._id, column, event.target.value)
                          }
                        />
                      )}
                    </td>
                  ))}

                  <td>
                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => onDeleteRow(row._id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataTable;