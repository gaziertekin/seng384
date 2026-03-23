const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5001/api").replace(/\/api\/?$/, "");

export async function checkHealth() {
  const response = await fetch(`${API_ORIGIN}/health`);
  return response.json();
}
