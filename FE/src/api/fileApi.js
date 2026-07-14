import axiosClient from "../services/axiosClient";
export const FileApi = {
    upload: (fileName, file) => {
        const formData = new FormData();
        formData.append("fileName", fileName);
        formData.append("file", file);

        return axiosClient.post("/file/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    },
    uploadPrivate: (fileName, file) => {
        const formData = new FormData();
        formData.append("fileName", fileName);
        formData.append("file", file);

        return axiosClient.post("/file/upload-avatar", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    },
    /**
     * Lấy URL của file
     * @param {string} fileName - Tên file
     * @param {string} bucket - Tên bucket (folder chứa file trên cloud/server)
     */
    getPublicFileUrl: (fileName) => {
        return axiosClient.get("/file/url/public", {
            params: {
                name: fileName
            },
        });
    },
    getPrivateFileUrl: (fileName) => {
        return axiosClient.get("/file/url/private", {
            params: {
                name: fileName
            },
        });
    }
};