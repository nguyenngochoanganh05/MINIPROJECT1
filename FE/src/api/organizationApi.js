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
    getOrgCourse: (id, search = "", page = 1, size = 10) => 
        axiosClient.get(`/org-course/${id}?search=${search}&page=${page}&size=${size}`),
    deleteCourse: (id) => axiosClient.delete(`/org-course/${id}`),
};

// 3. Quản lý User của Organization
export const OrganizationUserApi = {
    getOrgUsers: (id, search = "", page = 1, size = 10) => 
        axiosClient.get(`/org-user/${id}?search=${search}&page=${page}&size=${size}`),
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