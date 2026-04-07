import axios from "axios";

const axiosServerInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "X-SECURE-API": process.env.NEXT_PUBLIC_SECURE_KEY,
  },
});

axiosServerInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("Server API Error:", error.response?.data || error.message);
    throw error;
  }
);

export default axiosServerInstance;
