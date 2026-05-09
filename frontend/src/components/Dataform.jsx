import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

function Dataform({ columns, onAdd }) {
  const [values, setValues] = useState({});

  useEffect(() => {
    const initialValues = {};

    columns.forEach((column) => {
      initialValues[column] = "";
    });

    setValues(initialValues);
  }, [columns]);

  function handleChange(column, value) {
    setValues((prevValues) => ({
      ...prevValues,
      [column]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (columns.length === 0) {
      return;
    }

    onAdd(values);

    const cleanValues = {};

    columns.forEach((column) => {
      cleanValues[column] = "";
    });

    setValues(cleanValues);
  }

  if (columns.length === 0) {
    return (
      <div className="card">
        <h3>Ingreso manual</h3>
        <p>Agregá columnas en la tabla o subí un archivo para poder ingresar datos.</p>
      </div>
    );
  }

  return (
    <form className="dynamic-form" onSubmit={handleSubmit}>
      <h3>Agregar fila</h3>

      <div className="dynamic-form-grid">
        {columns.map((column) => (
          <input
            key={column}
            type="text"
            placeholder={column}
            value={values[column] ?? ""}
            onChange={(event) => handleChange(column, event.target.value)}
          />
        ))}
      </div>

      <button type="submit">
        <Plus size={16} />
        Agregar fila
      </button>
    </form>
  );
}

export default Dataform;