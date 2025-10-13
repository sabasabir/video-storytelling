import axios from "axios";

axios.defaults.baseURL = "http://127.0.0.1:8000";
axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
axios.defaults.withCredentials = true;
export async function csrf() {
    await axios.get("/sanctum/csrf-cookie");
}

export default axios;
