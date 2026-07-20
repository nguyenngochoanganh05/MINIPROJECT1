import axiosClient from "../services/axiosClient";

export const UserCourseApi = {
    // Đăng ký khóa học
    create(data) {
        return axiosClient.post("/user-courses", data);
    },

    // Lấy danh sách tất cả (dành cho Admin/Instructor)
    // Hỗ trợ search, page, size
    findAll(search = "", page = 1, size = 10) {
        return axiosClient.get("/user-courses", { 
            params: { search, page, size } 
        });
    },

    // Xem chi tiết một lượt đăng ký
    findById(id) {
        return axiosClient.get(`/user-courses/${id}`);
    },

    // Xem danh sách khóa học của 1 User
    findByUserId(userId, page = 1, size = 10) {
        return axiosClient.get(`/user-courses/users/${userId}`, {
            params: { page, size }
        });
    },

    // Xem danh sách User đăng ký 1 khóa học
    findByCourseId(courseId, page = 1, size = 10) {
        return axiosClient.get(`/user-courses/courses/${courseId}`, {
            params: { page, size }
        });
    },

    // Cập nhật lượt đăng ký
    update(userId, courseId, data) {
        return axiosClient.put(`/user-courses/users/${userId}/courses/${courseId}`, data);
    },

    // Thay đổi trạng thái đăng ký (Dùng PATCH)
    changeEnrollStatus(courseId, data) {
        return axiosClient.patch(`/user-courses/courses/${courseId}`, data);
    },

    // Hủy đăng ký
    delete(userId, courseId) {
        return axiosClient.delete(`/user-courses/users/${userId}/courses/${courseId}`);
    }
};