import axios from "axios";

const baseURL = process.env.API_INTERNAL_URL || "http://localhost:8080";

export const apiSpring = axios.create({
  baseURL: baseURL,
  withCredentials: true,
});

export default apiSpring;
