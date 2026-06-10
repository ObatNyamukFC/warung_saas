const API_BASE = '/api';

window.ApiService = {
  async post(endpoint, body) {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || data.message || 'Gagal menghubungi modul API.');
    }

    return data.data ?? data;
  },

  async get(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);
    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Gagal membaca modul API.');
    }

    return data;
  }
};
