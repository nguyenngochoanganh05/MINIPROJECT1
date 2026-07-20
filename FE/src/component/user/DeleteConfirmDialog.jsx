import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật đa ngôn ngữ

function DeleteConfirmDialog({
    open,
    user,
    onClose,
    onConfirm
}) {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook dịch thuật
    const [loading, setLoading] = useState(false);

    if (!open || !user) return null;
    
    // Hỗ trợ kiểm tra roleName dạng chuỗi hoặc mảng dữ liệu từ backend
    const roles = Array.isArray(user.roleName) ? user.roleName : [user.roleName || user.role];
    const isSuperAdmin = roles.includes("ROLE_SUPER_ADMIN") || roles.includes("SUPER_ADMIN");

    const handleDelete = async () => {
        if (isSuperAdmin) return;
        try {
            setLoading(true);
            await onConfirm(user.id);
            onClose();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex justify-center items-center z-50 p-4 transition-opacity duration-200">
            <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-xl w-full max-w-md p-6 border border-slate-100 dark:border-slate-800/60 transition-colors duration-200 animate-in fade-in zoom-in-95 duration-150">
                
                {/* Icon Cảnh báo */}
                <div className="flex justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center text-red-600 dark:text-red-400">
                        <Trash2 size={28} />
                    </div>
                </div>

                {/* Tiêu đề */}
                <h2 className="text-xl font-bold text-slate-950 dark:text-white text-center mt-4 tracking-tight">
                    {t("deleteUserTitle") || "Xóa người dùng"}
                </h2>

                {/* Nội dung xác nhận */}
                <p className="text-slate-500 dark:text-slate-400 text-center text-sm mt-3">
                    {t("deleteUserConfirmDesc") || "Bạn có chắc chắn muốn xóa người dùng"}
                </p>

                <p className="text-center font-bold mt-2 text-base text-slate-900 dark:text-slate-100">
                    {user.fullname}
                </p>

                <p className="text-center text-xs text-slate-400 dark:text-slate-500 font-medium">
                    @{user.username}
                </p>

                {/* Hộp thoại cảnh báo nghiệp vụ */}
                {isSuperAdmin ? (
                    <div className="bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl p-3 mt-5 text-xs text-amber-700 dark:text-amber-400 text-center font-medium leading-relaxed">
                        {t("cannotDeleteSuperAdmin") || "Không thể xóa tài khoản hệ thống (SUPER_ADMIN)."}
                    </div>
                ) : (
                    <div className="bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl p-3 mt-5 text-xs text-red-600 dark:text-red-400 text-center font-medium leading-relaxed">
                        {t("actionCannotUndo") || "Hành động này không thể hoàn tác."}
                    </div>
                )}

                {/* Khu vực nút thao tác */}
                <div className="flex gap-3 mt-6">
                    <button 
                        onClick={onClose} 
                        disabled={loading} 
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-[#0f172a]/60 active:scale-98 transition disabled:opacity-50 cursor-pointer text-center"
                    >
                        {t("cancel") || "Hủy"}
                    </button>
                    
                    <button
                        onClick={handleDelete}
                        disabled={loading || isSuperAdmin} 
                        className={`flex-1 py-2.5 rounded-xl text-white font-semibold text-sm active:scale-98 transition shadow-sm cursor-pointer ${
                            isSuperAdmin 
                                ? 'bg-slate-300 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed shadow-none' 
                                : 'bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500'
                        }`}
                    >
                        {loading ? (t("removing") || "Đang gỡ bỏ...") : (t("delete") || "Xóa")}
                    </button>
                </div>

            </div>
        </div>
    );
}

export default DeleteConfirmDialog;