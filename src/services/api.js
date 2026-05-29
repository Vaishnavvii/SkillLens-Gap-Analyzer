import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

export const fetchSkillGap = async (role) => {

  const formattedRole = role.toLowerCase().split(" ")[0];

  const response = await api.get(`/skills/${formattedRole}`);

  return response.data;
};

export default api;