import axios from "axios";

const AxiosInstance = axios.create({
    baseURL: "https://api.team-sync.space",
    withCredentials: true,
})