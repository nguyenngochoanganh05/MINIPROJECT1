import axiosClient from "../services/axiosClient";

export const UserApi = {

    createUser(data) {
        return axiosClient.post("/user/register", data);
    },
    getAllUsers: (params = {}) => {
        const {
            username = null,
            email = null,
            fullname = null,
            status = null,
            roleId = null,
            sort = [], // Nhận mảng [ "field,direction" ]
            page = 1,
            size = 10
        } = params;

        return axiosClient.get("/user", {
            params: {
                username: username || null,
                email: email || null,
                fullname: fullname || null,
                status: status || null,
                roleId: roleId || null,
                // Chuyển mảng sort (ví dụ ["username,desc"]) thành chuỗi "username,desc" cho backend
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null,
                page,
                size,
            },
        });
    },
    getUserById(id) {
        return axiosClient.get(`/user/${id}`);
    },

    updateUser(id, data) {
        return axiosClient.put(`/user/${id}`, data);
    },

    deleteUser(id) {
        return axiosClient.delete(`/user/${id}`);
    },

    getMyProfile() {
        return axiosClient.get("/user/me");
    },

    changePassword(id, data) {
        return axiosClient.patch(`/user/${id}`, data);
    },
    changeAvatar(id, file) {
        const formData = new FormData();
    // "avatar" phải khớp với @RequestPart("avatar") trong backend
        formData.append("avatar", file); 

        return axiosClient.patch(`/user/avatar/${id}`, formData, {
            headers: {
                // Không nên set 'Content-Type' thủ công ở đây 
                // vì trình duyệt cần tự set boundary cho multipart/form-data
                'Content-Type': 'multipart/form-data'
            },
        });
    },
    updateRole: (userId, roleData) => {
        return axiosClient.patch(`/user-role/user/${userId}`, roleData); // Kiểm tra lại URL khớp với @PutMapping("/user/{userId}"),
    },
    forgotPass(data){
        return axiosClient.post("/user/forgot-pass", data);
    },
    changeUserStatus(userId, status) {
        return axiosClient.patch(`/user/${userId}/status`, { status });
    }
};