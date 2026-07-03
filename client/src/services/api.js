import axios from "axios";

const API = axios.create({
    baseURL: "https://tasks-tracker-backend.onrender.com/api",
});

export default API;