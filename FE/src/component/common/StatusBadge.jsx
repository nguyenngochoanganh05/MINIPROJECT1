import { X, User, DollarSign, Building2, CheckCircle, Users, Star } from "lucide-react";

function StatusBadge({ status }) {
    const config = {
        PUBLISHED: { text: "Đã xuất bản", className: "bg-green-50 text-green-700 border-green-200" },
        REJECTED: {text: "Đã bị từ chối", className: "bg-blue-50 text-blue-700 border-blue-200"},
        DRAFT: { text: "Bản nháp", className: "bg-gray-50 text-gray-600 border-gray-200" }
    };
    const current = config[status] || { text: status, className: "bg-blue-50 text-blue-700 border-blue-200" };
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${current.className}`}>
            {status === "PUBLISHED" && <CheckCircle size={12} />}
            {current.text}
        </span>
    );
}
export default StatusBadge;