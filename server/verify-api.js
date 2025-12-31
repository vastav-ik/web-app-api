const axios = require("axios");

const API_URL = "http://localhost:5000/api/auth";

const testAuth = async () => {
  try {
    console.log("1. Registering User...");
    const registerRes = await axios.post(`${API_URL}/register`, {
      name: "Test User",
      email: `test${Date.now()}@test.com`,
      password: "password123",
    });
    console.log("Register Success:", registerRes.data);
    const token = registerRes.data.token;

    console.log("\n2. Logging in...");
    const loginRes = await axios.post(`${API_URL}/login`, {
      email: registerRes.data.email,
      password: "password123",
    });
    console.log("Login Success:", loginRes.data);

    console.log("\n3. Getting Profile...");
    const meRes = await axios.get(`${API_URL}/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("Profile Success:", meRes.data);
  } catch (error) {
    console.error(
      "Test Failed:",
      error.response ? error.response.data : error.message
    );
  }
};

testAuth();
