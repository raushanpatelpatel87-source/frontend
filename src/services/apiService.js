const BACKEND_URL = "http://localhost:5000";

export const apiService = {
  // Auth APIs
  login: async (email, password) => {
    const res = await fetch(`${BACKEND_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }
    return data;
  },

  signup: async (name, email, password) => {
    const res = await fetch(`${BACKEND_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || "Signup failed");
    }
    return data;
  },

  // Product APIs
  getProducts: async () => {
    const res = await fetch(`${BACKEND_URL}/products`);
    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }
    return await res.json();
  },

  getProductById: async (id) => {
    const res = await fetch(`${BACKEND_URL}/products/${id}`);
    if (!res.ok) {
      throw new Error("Failed to fetch product");
    }
    return await res.json();
  }
};
