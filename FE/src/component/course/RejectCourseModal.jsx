import { useState, useEffect } from "react";
import { FiX, FiAlertTriangle } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function RejectCourseModal({ open, onClose, onConfirm, course }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa hệ thống
    const [reason, setReason] = useState("");

    // Reset lại lý do mỗi khi mở modal mới
    useEffect(() => {
        if (open) {
            setReason("");
        }
    }, [open]);

    if (!open || !course) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!reason.trim()) {
            alert(t("rejectReasonRequired") || "Vui lòng nhập lý do từ chối khóa học.");
            return;
        }
        onConfirm(course, reason);
    };

    return (
        /* 🌟 Nền mờ phủ ngoài modal đồng bộ hệ thống */
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-[100] p-4 backdrop-blur-sm animate-fade-in transition-all">
            {/* Modal Container */}
            <div className="bg-white dark:bg-[#151f32] rounded-xl w-full max-w-[500px] p-6 relative shadow-2xl border border-gray-100 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-150 transition-colors duration-200">
                
                {/* Close Button */}
                <button 
                    type="button"
                    onClick={onClose} 
                    className="absolute top-4 right-4 p-1.5 rounded-xl text-gray-400 dark:text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800 hover:text-gray-700 dark:hover:text-slate-200 transition cursor-pointer"
                >
                    <FiX size={20}/>
                </button>

                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                    <div className="p-3 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl shrink-0">
                        <FiAlertTriangle size={24} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                            {t("rejectCourseTitle") || "Từ chối khóa học"}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {(t("rejectCourseDesc") || "Bạn đang thực hiện từ chối phê duyệt khóa học")} <span className="font-semibold text-gray-800 dark:text-slate-200">"{course.title}"</span>.
                        </p>
                    </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-slate-300 mb-2">
                            {t("rejectReasonLabel") || "Lý do từ chối"} <span className="text-red-500">*</span>
                        </label>
                        <textarea
                            required
                            rows={4}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder={t("rejectReasonPlaceholder") || "Nhập lý do chi tiết để giảng viên có thể sửa đổi và nộp lại..."}
                            className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 dark:focus:border-red-500/50 transition resize-none placeholder-gray-400 dark:placeholder-slate-600"
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="flex justify-end gap-3 pt-2 bg-transparent">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#151f32] text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 font-semibold text-sm transition active:scale-[0.98] cursor-pointer"
                        >
                            {t("cancel") || "Hủy bỏ"}
                        </button>
                        <button
                            type="submit"
                            className="bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm active:scale-[0.98] cursor-pointer"
                        >
                            {t("confirmReject") || "Xác nhận từ chối"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default RejectCourseModal;