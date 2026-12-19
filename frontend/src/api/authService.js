
import axiosInstance from "./axiosConfig";

const authService = {

    async login(credentials) {
        const response = await axiosInstance.post(
            "/auth/login",
            credentials
        );

        const data = response.data;

        sessionStorage.setItem("accessToken", data.token);

        sessionStorage.setItem(
            "authUser",
            JSON.stringify({
                email: data.email,
                role: data.role
            })
        );

        return data;
    },

    async register(credentials) {
        const response = await axiosInstance.post(
            "/auth/register",
            credentials
        );

        const data = response.data;

        sessionStorage.setItem("accessToken", data.token);

        sessionStorage.setItem(
            "authUser",
            JSON.stringify({
                email: data.email,
                role: data.role
            })
        );

        return data;
    },

    logout() {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("authUser");
    },

    getCurrentUser() {
        const user = sessionStorage.getItem("authUser");

        try {
            return user ? JSON.parse(user) : null;
        } catch {
            return null;
        }
    },

    isAuthenticated() {
        return Boolean(sessionStorage.getItem("accessToken"));
    }
};

export default authService;
