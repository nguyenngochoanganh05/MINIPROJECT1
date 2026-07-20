import React from "react";
import { Bell, Eye, Trash2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ

export function NotificationItem({ notification, onDismiss, onViewDetail }) {
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống

    // Nếu senderName rỗng, null hoặc là "Unknown" thì tính là thông báo từ Hệ thống
    const isSystem = notification.senderName === null || notification.senderName === undefined || notification.senderName === "Unknown";

    return (
        <li 
            className={`group relative flex items-start gap-4 p-5 rounded-xl border transition-all duration-200 shadow-xs backdrop-blur-xs
                ${notification.read 
                    ? "bg-white/80 dark:bg-[#151f32]/60 border-slate-200 dark:border-slate-800/80 opacity-70" 
                    : "bg-white dark:bg-[#151f32] border-blue-100 dark:border-blue-900/40 shadow-sm from-blue-50/10 to-transparent dark:from-blue-950/5 dark:to-transparent"
                }`}
        >
            {/* Left Icon */}
            <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl border text-sm transition-colors
                ${notification.read 
                    ? "bg-slate-50 dark:bg-[#0f172a]/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500" 
                    : "bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/30 text-blue-600 dark:text-blue-400"
                }`}
            >
                <Bell size={18} />
            </div>

            {/* Content Area */}
            <div className="flex-1 space-y-1.5 pr-16">
                <div className="flex items-center gap-2">
                    {/* Badge Phân loại Nguồn gửi */}
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold border uppercase tracking-wider
                        ${isSystem 
                            ? "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200/60 dark:border-amber-900/30" 
                            : "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-400 border-indigo-200/60 dark:border-indigo-900/30"
                        }`}
                    >
                        {isSystem ? (t("systemLabel") || "Hệ thống") : (t("instructorLabel") || "Giảng viên")}
                    </span>
                    
                    {/* Thời gian hiển thị */}
                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                        {notification.createdAt 
                            ? new Date(notification.createdAt).toLocaleDateString("vi-VN") 
                            : (t("justNow") || "Vừa xong")
                        }
                    </span>
                </div>

                {/* Tiêu đề thông báo */}
                <h3 className={`text-sm font-semibold text-slate-900 dark:text-slate-200 leading-snug break-words ${notification.read ? "text-slate-500 dark:text-slate-400 font-medium" : ""}`}>
                    {notification.title}
                </h3>

                {/* Đoạn trích nội dung chi tiết ngắn */}
                {notification.content && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 break-words">
                        {notification.content}
                    </p>
                )}
            </div>

            {/* Right Action Buttons */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 hidden sm:flex">
                <button
                    onClick={() => onViewDetail(notification)} 
                    className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
                    title={t("viewDetailTooltip") || "Xem chi tiết & Đọc thông báo"}
                >
                    <Eye size={16} />
                </button>
                
                <button
                    onClick={() => onDismiss(notification.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
                    title={t("deleteNotificationTooltip") || "Xóa thông báo"}
                >
                    <Trash2 size={16} />
                </button>
            </div>

            {/* Chỉ báo trạng thái Chưa đọc */}
            {!notification.read && (
                <span className="absolute right-5 top-5 size-2 rounded-full bg-blue-600 dark:bg-blue-500 animate-pulse group-hover:opacity-0 transition-opacity duration-200" />
            )}
        </li>
    );
}