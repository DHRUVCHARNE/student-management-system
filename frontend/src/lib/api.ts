import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api/students",
  headers: {
    "Content-Type": "application/json",
  },
});
