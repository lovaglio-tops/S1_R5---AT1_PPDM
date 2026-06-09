import axios from "axios";

const api = axios.create({
    baseURL: 'http://10.87.169.123:8000'
});

export default api;