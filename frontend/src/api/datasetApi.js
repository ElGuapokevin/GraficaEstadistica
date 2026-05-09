const API_URL = import.meta.env.VITE_API_URL || "";

async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error en la petición");
  }

  return data;
}

export async function getDataset() {
  const response = await fetch(`${API_URL}/api/dataset`);
  return handleResponse(response);
}

export async function saveDataset(columns, rows) {
  const response = await fetch(`${API_URL}/api/dataset/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      columns,
      rows,
    }),
  });

  return handleResponse(response);
}

export async function uploadFile(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/dataset/upload-file`, {
    method: "POST",
    body: formData,
  });

  return handleResponse(response);
}

export async function getStats(column, rows) {
  const response = await fetch(`${API_URL}/api/stats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      column,
      rows,
    }),
  });

  return handleResponse(response);
}