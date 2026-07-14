import { useState, useEffect } from "react";
import { FiBookOpen, FiImage, FiVideo, FiX } from "react-icons/fi";
import { CourseApi } from "../../api/courseApi";
import { UserApi } from "../../api/userApi"; // Đảm bảo đã import UserApi
import { OrganizationUserApi } from "../../api/organizationApi";
import {useAuth} from "../../context/AuthContext";
function CreateCourseModal({ open, onClose, onSuccess, userId }) {
const { user } = useAuth(); // Lấy thông tin user đăng nhập
    const [loading, setLoading] = useState(false);
    const [instructors, setInstructors] = useState([]);
    const [form, setForm] = useState({
        title: "",
        teacherId: "",
        description: "",
        price: ""
    });
    const [thumbnail, setThumbnail] = useState(null);
    const [video, setVideo] = useState(null);

    useEffect(() => {
        if (open && user) {
            const roles = Array.isArray(user?.roleName) ? user.roleName : [user?.roleName];
            const isSuperAdmin = roles.includes("ROLE_SUPER_ADMIN") || roles.includes("SUPER_ADMIN");
            const isAdmin = roles.includes("ROLE_ADMIN") || roles.includes("ADMIN");
            const isInstructor = roles.includes("ROLE_INSTRUCTOR") || roles.includes("INSTRUCTOR");

            const fetchInstructors = async () => {
    try {
        let res;
        if (isInstructor) {
            setInstructors([{ id: user.id, fullName: user.fullName || user.username }]);
            setForm(prev => ({ ...prev, teacherId: user.id }));
            return;
        } else if (isAdmin) {
            const profileRes = await UserApi.getMyProfile(); 
            const orgId = profileRes?.data?.organizationId || profileRes?.organizationId;
            res = await OrganizationUserApi.getOrgUsers(orgId);
        } else {
            res = await UserApi.getAllUsers("", 1, 100);
        }
        const data = res?.items ? res : (res?.data || {});  
        const allUsers = data.items || [];
        const filtered = allUsers.filter(u => u.roleName === "ROLE_INSTRUCTOR");
        setInstructors(filtered);
    } catch (err) {
        console.error("Lỗi lấy danh sách giáo viên:", err);
    }
};
            fetchInstructors();
        }
    }, [open, user]);

    if (!open) return null;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append("userId", userId);
            data.append("title", form.title);
            data.append("teacherId", form.teacherId); // Gửi ID giảng viên
            data.append("description", form.description);
            data.append("price", Number(form.price));

            if (thumbnail) data.append("thumbnail", thumbnail);
            if (video) data.append("video", video);
            await CourseApi.create(data);
            alert("Khóa học đã được tạo thành công!");
            
            // Reset form
            setForm({ title: "", teacherId: "", description: "", price: "" });
            setThumbnail(null);
            setVideo(null);
            
            if (onSuccess) onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Có lỗi xảy ra khi tạo khóa học.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
                {/* Header */}
                <div className="flex justify-between items-center border-b px-6 py-5">
                    <div className="flex items-center gap-3">
                        <FiBookOpen className="text-blue-600" size={22} />
                        <h2 className="text-2xl font-bold">Tạo khóa học</h2>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100">
                        <FiX size={22}/>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block font-medium mb-2">Tên khóa học</label>
                        <input required name="title" value={form.title} onChange={handleChange} className="w-full border rounded-lg p-3" />
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block font-medium mb-2">Giảng viên</label>
                            <select 
                                required 
                                name="teacherId" 
                                value={form.teacherId} 
                                onChange={handleChange} 
                                disabled={user?.roleName?.includes("INSTRUCTOR")} // Khóa nếu là Instructor
                                className="w-full border rounded-lg p-3 bg-gray-50"
                            >
                                <option value="">-- Chọn giảng viên --</option>
                                {instructors.map(inst => (
                                    <option key={inst.id} value={inst.id}>
                                        {inst.fullName || inst.username}
                                    </option>
                                ))}
                            </select>
                                        </div>
                        <div>
                            <label className="block font-medium mb-2">Giá (VNĐ)</label>
                            <input type="number" required name="price" value={form.price} onChange={handleChange} className="w-full border rounded-lg p-3" />
                        </div>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">Mô tả</label>
                        <textarea rows={5} required name="description" value={form.description} onChange={handleChange} className="w-full border rounded-lg p-3" />
                    </div>

                    {/* Thumbnail & Video input giữ nguyên như cũ */}
                    <div>
                        <label className="font-medium flex items-center gap-2 mb-2"><FiImage/> Thumbnail</label>
                        <input type="file" accept="image/*" required onChange={(e) => setThumbnail(e.target.files[0])} />
                        {thumbnail && <img src={URL.createObjectURL(thumbnail)} className="mt-4 h-44 rounded-xl border object-cover" alt="preview" />}
                    </div>

                    <div>
                        <label className="font-medium flex items-center gap-2 mb-2"><FiVideo/> Video giới thiệu</label>
                        <input type="file" accept="video/*" required onChange={(e) => setVideo(e.target.files[0])} />
                        {video && <div className="mt-2 text-gray-600">{video.name}</div>}
                    </div>

                    {/* Footer */}
                    <div className="border-t pt-5 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-5 py-2 rounded-lg border hover:bg-gray-100">Hủy</button>
                        <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
                            {loading ? "Đang tạo..." : "Tạo khóa học"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateCourseModal;