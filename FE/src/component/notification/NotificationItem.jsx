import React from "react";
import { Bell, Eye, Trash2 } from "lucide-react";

export function NotificationItem({ notification, onToggleRead, onDismiss }) {
    // Backend trả về `senderId`, nếu null/undefined thì là thông báo từ Hệ thống
    const isSystem = notification.senderId === null || notification.senderId === undefined;

    return (
        <li 
            className={`group relative flex items-start gap-4 p-5 rounded-xl border transition-all duration-200 bg-white shadow-sm
                ${notification.read ? "border-gray-150/80 opacity-75" : "border-blue-100/70 bg-gradient-to-r from-blue-50/20 to-transparent"}`}
        >
            {/* Left Icon: Đổi sang Lucide tương thích */}
            <div className={`flex size-10 shrink-0 items-center justify-center rounded-lg border text-sm transition-colors
                ${notification.read 
                    ? "bg-gray-50 border-gray-200 text-gray-400" 
                    : "bg-blue-50 border-blue-100 text-blue-600"}`}
            >
                <Bell size={18} />
            </div>

            {/* Content Area */}
            <div className="flex-1 space-y-1 pr-16">
                <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold border
                        ${isSystem 
                            ? "bg-amber-50 text-amber-700 border-amber-200" 
                            : "bg-indigo-50 text-indigo-700 border-indigo-200"}`}
                    >
                        {isSystem ? "Hệ thống" : "Giảng viên"}
                    </span>
                    
                    {/* Hiển thị thời gian nếu backend trả về, mặc định nếu trống */}
                    <span className="text-xs text-gray-400 font-medium">
                        {notification.time || "Vừa xong"}
                    </span>
                </div>

                <h3 className={`text-sm font-semibold text-gray-900 leading-snug ${notification.read ? "text-gray-600 font-medium" : ""}`}>
                    {notification.title}
                </h3>

                {/* Chỉ hiển thị description nếu trường này có dữ liệu thật từ API, loại bỏ dấu chấm (.) thừa */}
                {notification.description && (
                    <p className="text-xs text-gray-500 leading-relaxed pt-0.5">
                        {notification.description}
                    </p>
                )}
            </div>

            {/* Right Action Buttons: Hiện mượt khi hover qua item */}
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <button
                    onClick={() => onToggleRead(notification.id)}
                    className={`p-2 rounded-lg transition-colors title=${notification.read ? "Đánh dấu chưa đọc" : "Đánh dấu đã đọc"}`}
                >
                    <Eye size={16} className={notification.read ? "text-gray-400 hover:text-gray-600" : "text-blue-600 hover:text-blue-800"} />
                </button>
                <button
                    onClick={() => onDismiss(notification.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Xóa thông báo"
                >
                    <Trash2 size={16} />
                </button>
            </div>

            {/* Chấm tròn báo trạng thái chưa đọc ở góc phải */}
            {!notification.read && (
                <span className="absolute right-5 top-5 size-2 rounded-full bg-blue-600 animate-pulse" />
            )}
        </li>
    );
}