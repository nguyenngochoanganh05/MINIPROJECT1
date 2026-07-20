import { X, User, DollarSign, Building2, CheckCircle, Users, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function StatusBadge({ status }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa

    // Cấu hình nhãn dịch và màu sắc tương thích cả Light & Dark mode
    const config = {
        PUBLISHED: { 
            text: t("statusPublished") || "Đã xuất bản", 
            className: "bg-green-50 text-green-700 border-green-200 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20" 
        },
        REJECTED: { 
            text: t("statusRejected") || "Đã bị từ chối", 
            className: "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20" // 🌟 Sửa màu từ xanh dương (blue) sang màu đỏ (red) cho đúng ngữ nghĩa "bị từ chối"
        },
        DRAFT: { 
            text: t("statusDraft") || "Bản nháp", 
            className: "bg-gray-50 text-gray-600 border-gray-200 dark:bg-slate-700/40 dark:text-slate-400 dark:border-slate-700" 
        }
    };

    // Fallback nếu trạng thái truyền vào không khớp với các key trên
    const current = config[status] || { 
        text: status, 
        className: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20" 
    };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-colors duration-200 ${current.className}`}>
            {status === "PUBLISHED" && <CheckCircle size={12} />}
            {current.text}
        </span>
    );
}

export default StatusBadge;