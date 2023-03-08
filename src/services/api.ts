import axios from "axios";
import { parseCookies } from "nookies";

// process.env.NEXT_PUBLIC_API_URL
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/cash',
    // baseURL: 'http://localhost:3333/cash',
});

api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error?.response?.status) {
            return error.response;
        }
    }
);

const { "@cashplin:auth": cookies } = parseCookies();

if (cookies) {
    const { token } = JSON.parse(cookies);
    api.defaults.headers["Authorization"] = `Bearer ${token}`;
}

export default api;
