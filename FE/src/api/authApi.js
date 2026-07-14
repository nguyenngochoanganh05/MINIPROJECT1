import axiosClient from "../services/axiosClient";

export const AuthApi = {
    /**
     * @PostMapping("/login")
     * Body: { username, password }
     */
    login(data) {
        return axiosClient.post("/auth/login", data);
    },
    register(data) {
        return axiosClient.post("/user/register", data);
    },
        /**
     * @PostMapping("/logout")
     * Header: "Authorization": "Bearer <token>"
     * Interceptor của bạn đã tự chèn token, không cần truyền thủ công.
     */
    logout() {
        return axiosClient.post("/auth/logout");
    },

    /**
     * @PostMapping("/refresh-token")
     * Body: { refreshToken }
     */
    refreshToken(data) {
        return axiosClient.post("/auth/refresh-token", data);
    }
};