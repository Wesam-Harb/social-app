const BASE_URL = "https://tarmeezacademy.com/api/v1";

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem("token");
    const headers = new Headers(options.headers);
    headers.append("Accept", "application/json");
    if (token) headers.append("Authorization", `Bearer ${token}`);

    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    return response;
    // else return null;
  },
};
