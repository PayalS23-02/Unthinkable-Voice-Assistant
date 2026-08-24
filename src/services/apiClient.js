// API Client connecting to Render Backend (with automatic fallback to local processing)

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export async function checkBackendHealth() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/health`);
    if (!res.ok) throw new Error("Health check failed");
    return await res.json();
  } catch (err) {
    console.warn("Backend unavailable, running in client-side mode:", err.message);
    return null;
  }
}

export async function parseCommandViaBackend(text, lang = "en-US") {
  try {
    const res = await fetch(`${BACKEND_URL}/api/nlp/parse`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, lang })
    });
    if (!res.ok) throw new Error("NLP Backend Error");
    return await res.json();
  } catch (err) {
    console.warn("Fallback to client NLP:", err.message);
    return null;
  }
}

export async function fetchCatalogFromBackend(params = {}) {
  try {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BACKEND_URL}/api/catalog?${query}`);
    if (!res.ok) throw new Error("Catalog fetch failed");
    return await res.json();
  } catch (err) {
    console.warn("Fallback to local catalog:", err.message);
    return null;
  }
}

export async function fetchRecommendationsFromBackend() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/recommendations`);
    if (!res.ok) throw new Error("Recommendations fetch failed");
    return await res.json();
  } catch (err) {
    console.warn("Fallback to local recommendations:", err.message);
    return null;
  }
}
