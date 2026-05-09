function CsvUploader({ onUpload }) {
  function handleChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    onUpload(file);
    event.target.value = "";
  }

  return (
    <div className="card">
      <h3>Subir archivo</h3>
      <p>Acepta CSV o Excel XLSX con cualquier columna.</p>

      <input
        type="file"
        accept=".csv,.xlsx"
        onChange={handleChange}
      />
    </div>
  );
}

export default CsvUploader;