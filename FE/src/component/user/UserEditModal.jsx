import { useEffect, useState } from "react";
import { UserApi } from "../../api/userApi";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật hệ thống
import { X } from "lucide-react"; // Icon đóng modal đồng bộ hệ thống

function UserEditModal({ open, user, onClose, onSuccess }) {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    const { hasRole } = useAuth(); // Lấy hàm kiểm tra quyền
    const isSuperAdmin = hasRole(["SUPER_ADMIN"]);
    
    const [formData, setFormData] = useState({
        username: "",
        fullname: "",
        email: "",
        phoneNumber: "",
        roleName: "USER",
        avatar: ""
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            const data = {
                username: user.username || "",
                fullname: user.fullname || "",
                email: user.email || "",
                phoneNumber: user.phoneNumber || "",
                roleName: user.roleName || "USER"
            };
            setFormData(data);
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append("username", formData.username);
            data.append("fullname", formData.fullname);
            data.append("email", formData.email);
            data.append("phoneNumber", formData.phoneNumber);
            
            await UserApi.updateUser(user.id, data); 

            // Cập nhật phân quyền nếu có thay đổi và không phải tài khoản gốc SUPER_ADMIN
            if (formData.roleName !== user.roleName || user.roleName !== "ROLE_SUPER_ADMIN") {
                await UserApi.updateRole(user.id, { roleName: formData.roleName });
            }

            alert(t("updateUserSuccess") || "Cập nhật thành công!");
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(t("updateUserFailed") || "Cập nhật thất bại!");
        } finally {
            setLoading(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex items-center justify-center p-4 z-50 transition-opacity duration-200">
            <form 
                onSubmit={handleSubmit} 
                className="bg-white dark:bg-[#151f32] rounded-xl shadow-xl w-full max-w-md border border-slate-100 dark:border-slate-800/60 overflow-hidden transition-colors duration-200 animate-in fade-in zoom-in-95 duration-150 flex flex-col"
            >
                {/* Modal Header */}
                <div className="p-5 border-b border-gray-100 dark:border-slate-800/80 flex justify-between items-center bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                        {t("editUser") || "Chỉnh sửa người dùng"}
                    </h3>
                    <button 
                        type="button"
                        onClick={onClose} 
                        className="p-1.5 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>
                
                {/* Modal Body */}
                <div className="p-6 space-y-4 bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <div>
                        <input 
                            className="w-full border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0f172a]/30 text-slate-400 dark:text-slate-500 rounded-xl p-3 text-sm font-medium cursor-not-allowed outline-none" 
                            value={formData.username} 
                            disabled 
                            placeholder={t("username") || "Tên đăng nhập"} 
                        />
                    </div>
                    <div>
                        <input 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                            value={formData.fullname} 
                            onChange={e => setFormData({...formData, fullname: e.target.value})} 
                            placeholder={t("fullName") || "Họ tên"} 
                            required
                        />
                    </div>
                    <div>
                        <input 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                            value={formData.email} 
                            onChange={e => setFormData({...formData, email: e.target.value})} 
                            placeholder="Email" 
                            type="email"
                            required
                        />
                    </div>
                    <div>
                        <input 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                            value={formData.phoneNumber} 
                            onChange={e => setFormData({...formData, phoneNumber: e.target.value})} 
                            placeholder={t("phoneNumber") || "Số điện thoại"} 
                        />
                    </div>
                    <div>
                        <select 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl p-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition" 
                            value={formData.roleName} 
                            onChange={e => setFormData({...formData, roleName: e.target.value})}
                        >
                            <option value="USER">USER</option>
                            <option value="INSTRUCTOR">INSTRUCTOR</option>
                            
                            {/* Chỉ hiển thị tùy chọn ADMIN nếu người đang đăng nhập là SUPER_ADMIN */}
                            {isSuperAdmin && (
                                <option value="ADMIN">ADMIN</option>
                            )}
                        </select>
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 border-t border-gray-100 dark:border-slate-800/80 bg-gray-50 dark:bg-[#0f172a]/30 flex gap-3 justify-end transition-colors duration-200">
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-[#0f172a]/60 active:scale-98 transition disabled:opacity-50 cursor-pointer text-center"
                    >
                        {t("cancel") || "Hủy"}
                    </button>
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-xl font-semibold text-sm shadow-sm transition active:scale-98 cursor-pointer disabled:bg-slate-300 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-600 disabled:shadow-none"
                    >
                        {loading ? (t("saving") || "Đang lưu...") : (t("saveChanges") || "Lưu thay đổi")}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserEditModal;