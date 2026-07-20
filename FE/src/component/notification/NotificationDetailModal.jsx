import React from "react";
import { useNavigate } from "react-router-dom";
import { FiX, FiInfo, FiCalendar, FiUser, FiArrowRight } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ

function NotificationDetailModal({ open, onClose, notification }) {
    const navigate = useNavigate();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống

    if (!open || !notification) return null;

    // Xác định xem có người gửi thực tế không
    const hasSender = notification.senderName && notification.senderName !== "Unknown";
    const currentType = notification.type?.toUpperCase();
    const showActionButton = ["COURSE_CREATED", "COURSE_APPROVED", "COURSE_REJECTED"].includes(currentType);

    // Xử lý điều hướng trang dựa trên Type thông báo của Backend
    const handleActionClick = () => {
        if (currentType === "COURSE_CREATED") {
            navigate("/approval-center"); 
        } else if (currentType === "COURSE_APPROVED" || currentType === "COURSE_REJECTED") {
            navigate("/course-dashboard");
        }
        onClose();
    };

    // Trả về text hiển thị tương ứng cho nút hành động
    const getActionButtonText = () => {
        if (currentType === "COURSE_CREATED") {
            return t("goToApproval") || "Đi tới phê duyệt";
        }
        return t("viewCourse") || "Xem khóa học";
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-[100] p-4 animate-fade-in">
            {/* Vùng bóng tối phía sau để click đóng modal */}
            <div className="absolute inset-0" onClick={onClose} />

            {/* Container chính */}
            <div className="bg-white dark:bg-[#151f32] border dark:border-slate-800 rounded-2xl w-full max-w-[520px] p-6 relative shadow-2xl transform scale-100 transition-all duration-300 animate-zoom-in">
                
                {/* Nút đóng */}
                <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200 transition cursor-pointer"
                >
                    <FiX size={20}/>
                </button>

                {/* Header */}
                <div className="flex items-start gap-3.5 mb-5 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="p-3 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 rounded-xl mt-0.5">
                        <FiInfo size={22} />
                    </div>
                    <div className="pr-6">
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-md border border-blue-100/30 dark:border-blue-900/30">
                            {notification.type || t("notificationDefaultType") || "THÔNG BÁO"}
                        </span>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2 leading-snug break-words">
                            {notification.title}
                        </h3>
                    </div>
                </div>

                {/* Nội dung thông báo */}
                <div className="space-y-4 mb-6">
                    <div className="bg-slate-50/70 dark:bg-[#0f172a]/40 rounded-xl p-4 border border-slate-100 dark:border-slate-800/60">
                        <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap break-words">
                            {notification.content || t("noNotificationContent") || "Không có nội dung chi tiết."}
                        </p>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col gap-2.5 text-xs text-slate-400 dark:text-slate-500 pt-1 px-1 font-medium">
                        {hasSender ? (
                            <div className="flex items-center gap-2">
                                <FiUser className="text-slate-400/80" size={14} />
                                <span>
                                    {t("notificationSender") || "Người gửi:"}{" "}
                                    <strong className="text-slate-700 dark:text-slate-300 font-semibold">{notification.senderName}</strong>
                                </span>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <FiUser className="text-slate-400/80" size={14} />
                                <span>
                                    {t("notificationSource") || "Nguồn gửi:"}{" "}
                                    <strong className="text-slate-700 dark:text-slate-300 font-semibold">{t("systemLabel") || "Hệ thống"}</strong>
                                </span>
                            </div>
                        )}
                        {notification.createdAt && (
                            <div className="flex items-center gap-2">
                                <FiCalendar className="text-slate-400/80" size={14} />
                                <span>
                                    {t("notificationTime") || "Thời gian:"}{" "}
                                    <span className="text-slate-600 dark:text-slate-400">
                                        {new Date(notification.createdAt).toLocaleString("vi-VN")}
                                    </span>
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer Buttons Area */}
                <div className="flex justify-end items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                        type="button"
                        onClick={onClose}
                        className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 px-5 py-2.5 rounded-xl font-semibold text-sm transition cursor-pointer"
                    >
                        {t("closeWindow") || "Đóng"}
                    </button>
                    
                    {/* Thêm nút dẫn liên kết động nếu khớp điều kiện Loại thông báo */}
                    {showActionButton && (
                        <button
                            type="button"
                            onClick={handleActionClick}
                            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition shadow-sm shadow-blue-500/10 cursor-pointer active:scale-98 flex items-center gap-1.5"
                        >
                            {getActionButtonText()} <FiArrowRight size={15} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default NotificationDetailModal;