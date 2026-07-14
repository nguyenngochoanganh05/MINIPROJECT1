import axiosClient from "../services/axiosClient";

export const UserCourseApi = {
    // Đăng ký khóa học
    // @PostMapping
    create(data) {
        return axiosClient.post("/user-courses", data);
    },

    // Lấy danh sách tất cả (dành cho Admin/Instructor)
    // @GetMapping
    findAll(search = "") {
        return axiosClient.get("/user-courses", { params: { search } });
    },

    // Xem chi tiết một lượt đăng ký
    // @GetMapping("/{id}")
    findById(id) {
        return axiosClient.get(`/user-courses/${id}`);
    },

    // Xem danh sách khóa học của 1 User
    // @GetMapping("/users/{userId}")
    findByUserId(userId) {
        return axiosClient.get(`/user-courses/users/${userId}`);
    },

    // Xem danh sách User đăng ký 1 khóa học
    // @GetMapping("/courses/{courseId}")
    findByCourseId(courseId) {
        return axiosClient.get(`/user-courses/courses/${courseId}`);
    },

    // Cập nhật lượt đăng ký
    // @PutMapping("/users/{userId}/courses/{courseId}")
    update(userId, courseId, data) {
        return axiosClient.put(`/user-courses/users/${userId}/courses/${courseId}`, data);
    },

    // Hủy đăng ký (Xóa)
    // @DeleteMapping("/users/{userId}/courses/{courseId}")
    delete(userId, courseId) {
        return axiosClient.delete(`/user-courses/users/${userId}/courses/${courseId}`);
    }
};