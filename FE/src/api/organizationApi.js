import axiosClient from "../services/axiosClient";
import { FileApi } from "./fileApi";
// 1. Quản lý Organization
export const OrganizationApi = {
    create: (data) => axiosClient.post("/org", data),
    findAll: (search = "", page = 1, size = 10) => 
        axiosClient.get(`/org?search=${search}&page=${page}&size=${size}`),
    findById: (id) => axiosClient.get(`/org/${id}`),
    update: (id, data) => axiosClient.patch(`/org/${id}`, data),
    delete: (id) => axiosClient.delete(`/org/${id}`),
};

// 2. Quản lý Khóa học của Organization
export const OrganizationCourseApi = {
    getOrgCourse: (params = {}) => {
        const {
            organizationId = null, // ID của tổ chức truyền lên Path Variable /{id}
            title = "",            // Thay thế cho 'search' cũ để khớp @RequestParam title
            status = null,
            teacherId = null,
            createdFrom = null,
            createdTo = null,
            sort = [],             // Nhận mảng sortCriteria (ví dụ: ["id,desc"])
            page = 1,
            size = 10
        } = params;

        if (!organizationId) {
            console.error("Missing organizationId parameter for Path Variable.");
        }

        return axiosClient.get(`/org-course/${organizationId}`, {
            params: {
                title: title || null,
                status: status || null,
                teacherId: teacherId || null,
                createdFrom: createdFrom || null,
                createdTo: createdTo || null,
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null, // Backend nhận String
                page,
                size,
            },
        });
    },
    
    deleteCourse: (id) => axiosClient.delete(`/org-course/${id}`),
};

// 3. Quản lý User của Organization
export const OrganizationUserApi = {
    getOrgUsers: (id, params = {}) => {
        const {
            username = null,
            email = null,
            fullname = null,
            status = null,
            roleId = null,
            sort = [],
            page = 1,
            size = 10
        } = params;

        return axiosClient.get(`/org-user/${id}`, {
            params: {
                username: username || null,
                email: email || null,
                fullname: fullname || null,
                status: status || null,
                roleId: roleId || null,
                sort: Array.isArray(sort) && sort.length > 0 ? sort.join(",") : null,
                page,
                size
            }
        });
    },
    deleteUser: (id) => axiosClient.delete(`/org-user/user/${id}`),
};

export const OrganizationFileApi = {

    uploadLogo(id, file) {
        const formData = new FormData();

        formData.append("logo", file);

        return axiosClient.patch(`/org/${id}/logo`, formData, {
            headers: {
                // Không nên set 'Content-Type' thủ công ở đây 
                // vì trình duyệt cần tự set boundary cho multipart/form-data
                'Content-Type': 'multipart/form-data'
            },
        });
    },

    getLogo(file) {
        return FileApi.getPublicFileUrl(
            file
        );
    }

}