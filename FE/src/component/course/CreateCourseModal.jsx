import { useState, useEffect } from "react";
import { FiBookOpen, FiImage, FiVideo, FiX } from "react-icons/fi";
import { CourseApi } from "../../api/courseApi";
import { UserApi } from "../../api/userApi"; 
import { OrganizationUserApi } from "../../api/organizationApi";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function CreateCourseModal({ open, onClose, onSuccess, userId }) {
    const { user } = useAuth(); 
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa hệ thống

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
            data.append("teacherId", form.teacherId); 
            data.append("description", form.description);
            data.append("price", Number(form.price));

            if (thumbnail) data.append("thumbnail", thumbnail);
            if (video) data.append("video", video);
            
            await CourseApi.create(data);
            alert(t("createCourseSuccess") || "Khóa học đã được tạo thành công!");
            
            // Reset form
            setForm({ title: "", teacherId: "", description: "", price: "" });
            setThumbnail(null);
            setVideo(null);
            
            if (onSuccess) onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || (t("createCourseError") || "Có lỗi xảy ra khi tạo khóa học."));
        } finally {
            setLoading(false);
        }
    };

    return (
        /* 🌟 Nền mờ phủ ngoài modal đồng bộ hệ thống */
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
            {/* Modal Container */}
            <div className="bg-white dark:bg-[#151f32] rounded-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-slate-800 shadow-2xl transition-colors duration-200">
                
                {/* Header (Sticky) */}
                <div className="sticky top-0 bg-white dark:bg-[#151f32] flex justify-between items-center border-b border-gray-100 dark:border-slate-800 px-6 py-5 z-10 transition-colors duration-200">
                    <div className="flex items-center gap-3">
                        <FiBookOpen className="text-blue-600 dark:text-blue-400" size={22} />
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            {t("createCourseTitle") || "Tạo khóa học"}
                        </h2>
                    </div>
                    <button 
                        type="button"
                        onClick={onClose} 
                        className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-600 dark:hover:text-slate-200 transition cursor-pointer"
                    >
                        <FiX size={22}/>
                    </button>
                </div>

                {/* Form Body */}
                <form 
                    onSubmit={handleSubmit} 
                    className="p-6 space-y-6 dark:bg-[#0f172a]/40 transition-colors duration-200"
                >
                    {/* Tên khóa học */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                            {t("courseName") || "Tên khóa học"}
                        </label>
                        <input 
                            required 
                            name="title" 
                            value={form.title} 
                            onChange={handleChange} 
                            className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm" 
                        />
                    </div>
                    
                    {/* Giảng viên & Giá */}
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                                {t("thInstructor") || "Giảng viên"}
                            </label>
                            <select 
                                required 
                                name="teacherId" 
                                value={form.teacherId} 
                                onChange={handleChange} 
                                disabled={user?.roleName?.includes("INSTRUCTOR") || user?.roleName?.includes("ROLE_INSTRUCTOR")} 
                                className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm disabled:bg-gray-50 dark:disabled:bg-slate-800/50 disabled:text-gray-500 dark:disabled:text-slate-400 disabled:cursor-not-allowed"
                            >
                                <option value="" className="dark:bg-[#151f32]">-- {t("selectInstructor") || "Chọn giảng viên"} --</option>
                                {instructors.map(inst => (
                                    <option key={inst.id} value={inst.id} className="dark:bg-[#151f32]">
                                        {inst.fullName || inst.username}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                                {t("thPrice") || "Giá (VNĐ)"}
                            </label>
                            <input 
                                type="number" 
                                required 
                                name="price" 
                                value={form.price} 
                                onChange={handleChange} 
                                className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm" 
                            />
                        </div>
                    </div>

                    {/* Mô tả */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                            {t("descriptionContent") || "Mô tả"}
                        </label>
                        <textarea 
                            rows={5} 
                            required 
                            name="description" 
                            value={form.description} 
                            onChange={handleChange} 
                            className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm resize-none" 
                        />
                    </div>

                    {/* Thumbnail */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                            <FiImage className="text-gray-400 dark:text-slate-400" /> 
                            {t("thumbnailImage") || "Ảnh đại diện"}
                        </label>
                        <input 
                            type="file" 
                            accept="image/*" 
                            required 
                            className="text-sm text-gray-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-500/10 dark:file:text-blue-400 hover:file:bg-blue-100 dark:hover:file:bg-blue-500/20 file:cursor-pointer cursor-pointer"
                            onChange={(e) => setThumbnail(e.target.files[0])} 
                        />
                        {thumbnail && (
                            <div className="mt-4 aspect-video max-w-xs rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-sm bg-gray-50 dark:bg-slate-800">
                                <img src={URL.createObjectURL(thumbnail)} className="w-full h-full object-cover" alt="preview" />
                            </div>
                        )}
                    </div>

                    {/* Video giới thiệu */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                            <FiVideo className="text-gray-400 dark:text-slate-400" /> 
                            {t("introVideo") || "Video giới thiệu"}
                        </label>
                        <input 
                            type="file" 
                            accept="video/*" 
                            required 
                            className="text-sm text-gray-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-500/10 dark:file:text-blue-400 hover:file:bg-blue-100 dark:hover:file:bg-blue-500/20 file:cursor-pointer cursor-pointer"
                            onChange={(e) => setVideo(e.target.files[0])} 
                        />
                        {video && (
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 bg-gray-50 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800 p-2.5 rounded-xl inline-block font-mono">
                                🎥 {video.name}
                            </p>
                        )}
                    </div>

                    {/* Footer Actions */}
                    <div className="border-t border-gray-100 dark:border-slate-800 pt-5 flex justify-end gap-3 bg-transparent">
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 bg-white dark:bg-[#151f32] hover:bg-gray-50 dark:hover:bg-slate-800 font-medium text-sm transition-all active:scale-[0.98] cursor-pointer"
                        >
                            {t("cancel") || "Hủy"}
                        </button>
                        <button 
                            type="submit" 
                            disabled={loading} 
                            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center min-w-[120px]"
                        >
                            {loading ? (t("creating") || "Đang tạo...") : (t("createCourseTitle") || "Tạo khóa học")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateCourseModal;