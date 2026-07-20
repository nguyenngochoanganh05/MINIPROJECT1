import { useState } from "react";
import { FiAlertTriangle, FiTrash2, FiX } from "react-icons/fi";
import { OrganizationCourseApi } from "../../api/organizationApi"; 
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function DeleteCourseModal({
    open,
    course,
    onClose,
    onSuccess 
}) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa hệ thống
    const [loading, setLoading] = useState(false);

    if (!open || !course) return null;

    const handleConfirmDelete = async () => {
        try {
            setLoading(true);
            await OrganizationCourseApi.deleteCourse(course.id);
            
            alert(t("deleteCourseSuccess") || "Xóa khóa học khỏi tổ chức thành công.");
            
            if (onSuccess) {
                onSuccess();
            }
            onClose();
        } catch (error) {
            console.error("Lỗi khi xóa khóa học khỏi tổ chức:", error);
            alert(
                error.response?.data?.message || 
                (t("deleteCourseError") || "Không thể xóa khóa học này. Vui lòng thử lại sau.")
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        /* 🌟 Phủ màu nền mờ mịn ở lớp nền ngoài cùng */
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-5 backdrop-blur-sm animate-fade-in">
            {/* Modal Container */}
            <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-150 transition-colors duration-200">
                
                {/* Header */}
                <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between transition-colors duration-200">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-500/10 flex items-center justify-center shrink-0">
                            <FiAlertTriangle
                                size={24}
                                className="text-red-600 dark:text-red-400"
                            />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                {t("deleteCourseTitle") || "Xóa khóa học"}
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">
                                {t("actionCannotUndo") || "Hành động này không thể hoàn tác"}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="p-2 rounded-xl text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-700 dark:hover:text-slate-200 transition cursor-pointer"
                    >
                        <FiX size={20}/>
                    </button>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4">
                    <p className="text-gray-700 dark:text-slate-300 text-sm font-medium">
                        {t("deleteConfirmMessage") || "Bạn có chắc chắn muốn gỡ bỏ khóa học này khỏi tổ chức?"}
                    </p>

                    {/* Hộp thông tin khóa học */}
                    <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-4 bg-gray-50/50 dark:bg-[#0f172a]/50">
                        <div className="font-bold text-base text-gray-900 dark:text-white truncate">
                            {course.title}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-slate-400 mt-2 flex flex-col gap-1">
                            <span>{t("thInstructor") || "Giảng viên"}: <strong className="text-gray-700 dark:text-slate-200 font-semibold">{course.teacherName || "—"}</strong></span>
                            <span>{t("courseIdLabel") || "Mã ID khóa học"}: <strong className="text-gray-700 dark:text-slate-200 font-semibold">{course.id}</strong></span>
                        </div>
                    </div>
                    
                    {/* Hộp cảnh báo đỏ */}
                    <div className="text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50/60 dark:bg-red-500/10 border border-red-100 dark:border-red-950/50 p-3 rounded-xl leading-relaxed">
                        ⚠️ {t("deleteWarningText") || "Cảnh báo: Dữ liệu liên kết giữa khóa học này và tổ chức hiện tại sẽ bị xóa vĩnh viễn trên hệ thống."}
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="border-t border-gray-100 dark:border-slate-800 p-5 bg-gray-50/70 dark:bg-[#0f172a]/20 flex justify-end gap-2.5 transition-colors duration-200">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#151f32] font-semibold text-sm text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-900 dark:hover:text-white transition active:scale-[0.98] disabled:opacity-50 cursor-pointer"
                    >
                        {t("cancel") || "Hủy"}
                    </button>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={handleConfirmDelete}
                        className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500 text-white font-semibold text-sm transition shadow-sm shadow-red-500/10 active:scale-[0.98] flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                        <FiTrash2 size={16} />
                        {loading ? (t("removing") || "Đang gỡ bỏ...") : (t("deleteCourseTitle") || "Xóa khóa học")}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteCourseModal;