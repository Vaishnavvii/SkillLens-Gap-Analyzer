import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Fetch Skill Gap
export const fetchSkillGap = async (role) => {
  const formattedRole = role.toLowerCase().split(" ")[0];

  const response = await api.get(`/skills/${formattedRole}`);

  return response.data;
};

// Upload Resume
export const uploadResume = async (file, role) => {

  const formData = new FormData();

  formData.append("file", file);
  formData.append("role", role.toLowerCase().split(" ")[0]);

  const response = await api.post(
    "/resume/upload",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};
export default api;