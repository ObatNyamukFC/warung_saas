const API_BASE = '/api';

async function parseJsonResponse(response) {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch (_error) {
    return {
      success: false,
      error: 'Respons server bukan JSON valid.'
    };
  }
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await parseJsonResponse(response);

  if (!response.ok || data.success === false) {
    throw new Error(data.error || data.message || 'Gagal menghubungi modul API.');
  }

  return data.data ?? data;
}

window.ApiService = {
  get(endpoint) {
    return request(endpoint);
  },

  post(endpoint, body = {}) {
    return request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body)
    });
  }
};
