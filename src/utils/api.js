class Api {
  constructor(baseUrl) {
    this._baseURL = baseUrl;
  }

  async createUser(userData) {
    try {
      const response = await fetch(`${this._baseURL}auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data;
    } catch (error) {
      console.error("API ERROR:", error.message);
      throw error;
    }
  }

  async login(userData) {
    try {
      const response = await fetch(`${this._baseURL}auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      return data;
    } catch (error) {
      console.error("API ERROR:", error.message);
      throw error;
    }
  }
}

const api = new Api("http://localhost:3000/api/");

export default api;
