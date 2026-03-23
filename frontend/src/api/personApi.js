const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

async function request(url, options = {}) {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.error || "REQUEST_FAILED");
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export function createPerson(payload) {
  return request("/people", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export function getPeople() {
  return request("/people");
}

export function updatePerson(id, payload) {
  return request(`/people/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export function deletePerson(id) {
  return request(`/people/${id}`, {
    method: "DELETE"
  });
}
