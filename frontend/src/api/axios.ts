import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

api.interceptors.request.use((config) => {
  if (config.method === "delete") {
    config.headers["x-delete-secret"] = "TEAM_SECRET_123";
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    return response.data;
  },

  (error) => {
    alert(error.response ? error.response.data?.message : "Network error");
  },
);

export default api;
