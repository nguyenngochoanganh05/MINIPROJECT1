import axiosClient from "../services/axiosClient";

export const CourseApi = {
    // 1. LẤY DANH SÁCH KHÓA HỌC PUBLIC
    getPublic: (params = {}) => {
        const {
            title = "",
            status = null,
            organizationId = null,
            teacherId = null,
            createdFrom = null,
            createdTo = null,
            sort = [], // Nhận mảng từ Component (ví dụ: ["id,desc"])
            page = 1,
            size = 10
        } = params;

        return axiosClient.get("/courses", {
            params: {
                title: title || null,
                status: status || null,
                organizationId: organizationId || null,
                teacherId: teacherId || null,
                createdFrom: createdFrom || null,
                createdTo: createdTo || null,
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null, // Backend cần String
                page,
                size,
            },
        });
    },

    // 2. LẤY TẤT CẢ KHÓA HỌC (DÀNH CHO SUPER_ADMIN)
    getAll: (params = {}) => {
        const {
            title = "",
            status = null,
            organizationId = null,
            teacherId = null,
            createdFrom = null,
            createdTo = null,
            sort = [], // Nhận mảng từ Component (ví dụ: ["id,desc"])
            page = 1,
            size = 10
        } = params;

        return axiosClient.get("/courses/all", {
            params: {
                title: title || null,
                status: status || null,
                organizationId: organizationId || null,
                teacherId: teacherId || null,
                createdFrom: createdFrom || null,
                createdTo: createdTo || null,
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null, // Chuyển mảng thành chuỗi đơn khớp String backend
                page,
                size,
            },
        });
    },

    // 3. LẤY KHÓA HỌC THEO TEACHER ID (Cập nhật nhận Full Filters & Sort tương tự getAll)
    getByTeacherId: (params = {}) => {
        const {
            teacherId = null, // Lấy ID giáo viên truyền lên URL Path
            title = "",       // Backend nhận field 'title' thay vì 'search'
            status = null,
            organizationId = null,
            createdFrom = null,
            createdTo = null,
            sort = [],
            page = 1,
            size = 10
        } = params;

        if (!teacherId) {
            console.error("Missing teacherId parameter.");
        }

        return axiosClient.get(`/courses/teacher/${teacherId}`, {
            params: {
                title: title || null,
                status: status || null,
                organizationId: organizationId || null,
                createdFrom: createdFrom || null,
                createdTo: createdTo || null,
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null, // Gộp mảng thành String
                page,
                size,
            },
        });
    },

    // 4. CHI TIẾT KHÓA HỌC
    getById: (id) => axiosClient.get(`/courses/${id}`),

    // 5. TẠO KHÓA HỌC
    create: (courseData) => axiosClient.post("/courses", courseData, {
        headers: {
            "Content-Type": "multipart/form-data" 
        }
    }),

    // 6. CẬP NHẬT KHÓA HỌC
    update: (id, courseData) => axiosClient.put(`/courses/${id}`, courseData),

    // 7. XÓA KHÓA HỌC
    delete: (id) => axiosClient.delete(`/courses/${id}`),

    // 8. PHÊ DUYỆT / THAY ĐỔI TRẠNG THÁI KHÓA HỌC
    updateStatus: (id, statusData) => axiosClient.patch(`/courses/${id}`, statusData)
};