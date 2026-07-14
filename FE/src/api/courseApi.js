import axiosClient from "../services/axiosClient";

export const CourseApi = {
    getPublish: (search = "", page = 1, size = 10) =>
        axiosClient.get("/courses", {
            params: {
                search,
                page,
                size,
            },
        }),
    getAll: (search = "", page = 1, size = 10) =>
        axiosClient.get("/courses/all", {
            params: {
                search,
                page,
                size,
            },
        }),  
    getByTeacherId: (id,search = "", page = 1, size = 10) => axiosClient.get(`/courses/teacher/${id}`,{
        params: {
            search,
            page,
            size,
        },
    }),  
    getById: (id) => axiosClient.get(`/courses/${id}`),
    create: (courseData) => axiosClient.post("/courses", courseData,{
    headers: {
        "Content-Type": "multipart/form-data" // Chỉ ghi đè ở đây
    }
}),
    update: (id, courseData) => axiosClient.put(`/courses/${id}`, courseData),
    delete: (id) => axiosClient.delete(`/courses/${id}`)
};
