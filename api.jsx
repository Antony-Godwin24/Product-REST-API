import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3500",
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("accessToken");
  if (token) config.headers["Authorization"] = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  async err => {
    const originalRequest = err.config;
    if (err.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem("refreshToken");
      if (!refreshToken) return Promise.reject(err);

      const { data } = await axios.post("/refresh", { refreshToken });
      localStorage.setItem("accessToken", data.accessToken);

      originalRequest.headers["Authorization"] = `Bearer ${data.accessToken}`;
      return axios(originalRequest);
    }
    return Promise.reject(err);
  }
);

export default api;
