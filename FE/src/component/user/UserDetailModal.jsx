import { useEffect, useState } from "react";
import { UserApi } from "../../api/userApi";
import RoleBadge from "../common/RoleBadge";
import AvatarCell from "../common/AvatarCell";
import Loading from "../common/Loading"; 
import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật hệ thống

function UserDetailModal({ open, userId, onClose }) {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [changing, setChanging] = useState(false);
    
    const [resetForm, setResetForm] = useState({
        actorId: "", 
        targetId: userId,
        newPassword: ""
    });

    useEffect(() => {
        if (!open || !userId) return;
        
        const storedUser = localStorage.getItem("user");
        let adminId = "";
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                adminId = parsed.id || "";
            } catch (e) { 
                console.error("Lỗi parse user:", e); 
            }
        }

        setResetForm({
            actorId: adminId,
            targetId: userId,
            newPassword: ""
        });

        fetchUser();
    }, [open, userId]);

    const fetchUser = async () => {
        try {
            setLoading(true);
            const response = await UserApi.getUserById(userId);
            setUser(response.data || response); 
        } catch (error) {
            console.error(error);
            alert(t("loadUserDetailError") || "Không tải được thông tin người dùng.");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!resetForm.newPassword || resetForm.newPassword.length < 6) {
            return alert(t("passwordLengthError") || "Mật khẩu mới phải tối thiểu 6 ký tự.");
        }
        if (!resetForm.actorId) {
            return alert(t("adminIdNotFoundError") || "Không tìm thấy ID Admin. Vui lòng đăng nhập lại.");
        }

        try {
            setChanging(true);
            await UserApi.forgotPass(resetForm);
            alert(t("resetPasswordSuccess") || "Reset mật khẩu thành công!");
            setResetForm(prev => ({ ...prev, newPassword: "" }));
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || t("resetPasswordFailed") || "Không thể reset mật khẩu.");
        } finally {
            setChanging(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex justify-center items-center z-50 p-4 transition-opacity duration-200">
            <div className="bg-white dark:bg-[#151f32] rounded-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto p-6 border border-slate-100 dark:border-slate-800/60 shadow-2xl transition-colors duration-200 animate-in fade-in zoom-in-95 duration-150">
                
                {/* Modal Header */}
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-4 bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                        {t("accountDetail") || "Chi tiết người dùng"}
                    </h2>
                    <button 
                        onClick={onClose} 
                        className="p-1.5 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>

                {loading ? (
                    <div className="py-12 flex items-center justify-center">
                        <Loading />
                    </div>
                ) : user && (
                    <>
                        {/* Hồ sơ tóm tắt */}
                        <div className="flex flex-col items-center">
                            <AvatarCell fileName={user.avatar} username={user.username} size="w-20 h-20" />
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mt-3 tracking-wide">{user.fullname}</h3>
                            <p className="text-slate-400 dark:text-slate-500 text-xs font-medium">@{user.username}</p>
                            <div className="mt-2"><RoleBadge role={user.roleName} /></div>
                        </div>

                        {/* Danh sách thông tin chi tiết */}
                        <div className="mt-6 space-y-3 text-sm bg-slate-50 dark:bg-[#0f172a]/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/40 transition-colors duration-200">
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">ID:</span> 
                                <span className="col-span-2 text-slate-800 dark:text-slate-200 font-medium">{user.id}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">Email:</span> 
                                <span className="col-span-2 text-slate-800 dark:text-slate-200 break-all">{user.email}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">{t("phoneNumber") || "SĐT"}:</span> 
                                <span className="col-span-2 text-slate-800 dark:text-slate-200">{user.phoneNumber || t("notUpdated") || "Chưa cập nhật"}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">{t("organization") || "Tổ chức"}:</span> 
                                <span className="col-span-2 text-slate-800 dark:text-slate-200">{user.organizationName || t("noOrganization") || "Không thuộc tổ chức"}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-slate-500 dark:text-slate-400">{t("status") || "Trạng thái"}:</span> 
                                <span className="col-span-2 text-slate-800 dark:text-slate-200 font-medium">{user.status}</span>
                            </div>
                        </div>

                        {/* Khu vực Đổi mật khẩu Admin quyền quản trị */}
                        <div className="mt-6 border-t border-slate-100 dark:border-slate-800/80 pt-5">
                            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 mb-3 tracking-tight">
                                {t("resetPassword") || "Reset mật khẩu"}
                            </h3>
                            <input
                                type="password"
                                placeholder={t("enterNewPasswordPlaceholder") || "Nhập mật khẩu mới"}
                                value={resetForm.newPassword}
                                onChange={(e) => setResetForm(prev => ({ ...prev, newPassword: e.target.value }))}
                                className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                            />
                            <button
                                onClick={handleResetPassword}
                                disabled={changing}
                                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-xl py-2.5 font-semibold text-sm shadow-sm transition active:scale-98 cursor-pointer disabled:opacity-50"
                            >
                                {changing ? (t("updating") || "Đang cập nhật...") : (t("resetPassword") || "Reset mật khẩu")}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default UserDetailModal;