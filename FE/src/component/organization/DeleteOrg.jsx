import { useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import { AlertTriangle } from "lucide-react"; // Thay thế emoji bằng icon SVG mượt mà hơn

function DeleteOrganizationDialog({
    open,
    organization,
    onClose,
    onSuccess,
}) {
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống
    const [loading, setLoading] = useState(false);

    if (!open || !organization) return null;

    const handleDelete = async () => {
        try {
            setLoading(true);
            await OrganizationApi.delete(organization.id);
            alert(t("deleteOrgSuccess") || "Xóa tổ chức thành công.");
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                t("deleteOrgError") ||
                "Không thể xóa tổ chức."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4 animate-fade-in">
            {/* Vùng bấm ra ngoài để đóng modal an toàn */}
            <div className="absolute inset-0" onClick={!loading ? onClose : undefined} />

            {/* Container chính của Dialog */}
            <div className="bg-white dark:bg-[#151f32] border dark:border-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative transform scale-100 transition-all duration-300 animate-zoom-in">
                <div className="p-6">
                    {/* Vùng hiển thị Icon Cảnh báo */}
                    <div className="flex justify-center">
                        <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">
                            <AlertTriangle size={32} />
                        </div>
                    </div>

                    {/* Tiêu đề thông báo */}
                    <h2 className="text-xl font-bold text-center text-slate-900 dark:text-white mt-5">
                        {t("deleteOrgTitle") || "Xóa tổ chức"}
                    </h2>

                    {/* Nội dung cảnh báo */}
                    <p className="text-center text-slate-500 dark:text-slate-400 mt-3 text-sm">
                        {t("deleteOrgConfirm") || "Bạn có chắc chắn muốn xóa tổ chức"}
                    </p>

                    {/* Tên tổ chức cần xóa */}
                    <p className="text-center text-rose-600 dark:text-rose-400 font-bold text-base mt-1.5 break-words px-4">
                        {organization.name}
                    </p>

                    {/* Hộp nhắc nhở nguy hiểm */}
                    <div className="bg-rose-50/70 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 rounded-xl p-3.5 mt-5">
                        <p className="text-rose-700 dark:text-rose-400 text-xs text-center font-medium">
                            {t("irreversibleAction") || "Hành động này không thể hoàn tác."}
                        </p>
                    </div>

                    {/* Các nút tương tác điều khiển */}
                    <div className="flex justify-end gap-3 mt-6 pt-2">
                        <button
                            onClick={onClose}
                            disabled={loading}
                            className="px-4 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {t("cancel") || "Hủy"}
                        </button>

                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-rose-600 hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500 text-white transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm shadow-rose-500/10 active:scale-98 min-w-[90px] flex items-center justify-center"
                        >
                            {loading ? (t("deleting") || "Đang xóa...") : (t("delete") || "Xóa")}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DeleteOrganizationDialog;