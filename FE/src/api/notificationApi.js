import axios from "../services/axiosClient";
export const NotifyApi ={
    getById: (id, page = 1, size = 10) => {
        return axios.get(`notifications/${id}`, {
          params: { page, size }
        });
  },
    markAsRead: (id) => {
        return axios.patch(`notifications/${id}/read`);
  }
};