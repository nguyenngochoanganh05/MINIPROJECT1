import {
    FiEye,
    FiEdit2,
    FiTrash2,
    FiUsers 
} from "react-icons/fi";
import StatusBadge from "../common/StatusBadge";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Import đa ngôn ngữ

function CourseRow({ course, onView, onEdit, onDelete }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật

    return (
        // 🌟 Cập nhật màu đường viền dark:border-slate-700 và hiệu ứng hover tối màu dark:hover:bg-slate-800/40
        <tr className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800/40 transition-colors duration-150">
            
            {/* Title & ID */}
            <td className="px-6 py-4">
                <div className="font-semibold text-gray-800 dark:text-slate-100">
                    {course.title}
                </div>
                <div className="text-xs text-gray-500 dark:text-slate-400 mt-1 font-medium">
                    ID: {course.id}
                </div>
            </td>
            
            {/* Teacher */}
            <td className="px-6 py-4">
                <div className="text-gray-700 dark:text-slate-300 font-medium">
                    {course.teacherName}
                </div>
            </td>
            
            {/* Status Badge */}
            <td className="px-6 py-4 text-center">
                <StatusBadge status={course.courseStatus} /> 
            </td>
            
            {/* Price */}
            <td className="px-6 py-4 text-center">
                <span className="font-semibold text-green-600 dark:text-green-400">
                    {
                        course.price
                            ? `${Number(course.price).toLocaleString("vi-VN")} đ`
                            : (t("priceFree") || "Miễn phí") // 🌟 Đa ngôn ngữ từ "Miễn phí"
                    }
                </span>
            </td>
            
            {/* CỘT HỌC VIÊN */}
            <td className="px-6 py-4 text-center">
                <button
                    type="button"
                    className="inline-flex items-center justify-center w-9 h-9 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded-lg transition-colors mx-auto"
                    title={t("titleStudentList") || "Danh sách học viên"}
                >
                    <FiUsers size={18} />
                </button>
            </td>

            {/* Rating */}
            <td className="px-6 py-4 text-center">
                <span className="text-yellow-500 dark:text-amber-500 font-semibold">
                    ⭐ {course.rating ?? "N/A"}
                </span>
            </td>
            
            {/* Actions (Các nút thao tác Xem/Sửa/Xóa) */}
            <td className="px-6 py-4">
                <div className="flex justify-center gap-2.5">
                    {/* Nút Xem Chi Tiết */}
                    <button
                        onClick={() => onView(course)}
                        className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white dark:hover:text-white transition-all duration-150"
                        title={t("titleView") || "Chi tiết"}
                    >
                        <FiEye className="mx-auto" size={16} />
                    </button>
                    
                    {/* Nút Chỉnh Sửa */}
                    <button
                        onClick={() => onEdit(course)}
                        className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-500 hover:bg-amber-500 dark:hover:bg-amber-500 hover:text-white dark:hover:text-white transition-all duration-150"
                        title={t("titleEdit") || "Chỉnh sửa"}
                    >
                        <FiEdit2 className="mx-auto" size={15} />
                    </button>
                    
                    {/* Nút Xóa */}
                    <button
                        onClick={() => onDelete(course)}
                        className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 hover:bg-red-600 dark:hover:bg-rose-600 hover:text-white dark:hover:text-white transition-all duration-150"
                        title={t("titleDelete") || "Xóa"}
                    >
                        <FiTrash2 className="mx-auto" size={15} />
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default CourseRow;