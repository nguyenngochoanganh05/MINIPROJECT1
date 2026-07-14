// src/api/axiosClient.js
import axios from "axios";

// 1. Khắc phục lỗi dư dấu '}' ở cuối chuỗi
//const beBase = import.meta.env.VITE_API_URL || `${window.location.protocol}//${window.location.hostname}:8080`;

const api = axios.create({
  // 
  //  backend chỉ dùng @RequestMapping("/api/user"),  nên đổi thành `${beBase}/api`
  baseURL: `http://localhost:8080/api`, 
  headers: {
    "Content-Type": "application/json",
  },
});

// 3. Interceptor tự động đính kèm Token vào mỗi Request
api.interceptors.request.use(
  (config) => {
    // Chỉ cần lấy đúng key mà bạn dùng khi login trong AuthContext
    const token = localStorage.getItem("token"); 
    if (token) {
       config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Có thể thêm Interceptor cho Response để xử lý lỗi (ví dụ: tự động log out khi token hết hạn - lỗi 401)
api.interceptors.response.use(
  (response) => {
    return response.data; // Thường chỉ cần lấy phần data từ response
  },
  (error) => {
    // Xử lý các mã lỗi HTTP ở đây (401, 403, 500...)
    console.error("API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;